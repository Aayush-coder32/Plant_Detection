import argparse
import json
import sys
from pathlib import Path

import pandas as pd
try:
    import tensorflow as tf
except ModuleNotFoundError as exc:
    raise SystemExit(
        "TensorFlow is not installed for this Python interpreter.\n"
        f"Current Python: {sys.version.split()[0]}\n"
        "Use Python 3.11 or 3.12 in a virtual environment, then run:\n"
        "pip install -r training/requirements.txt"
    ) from exc
from tensorflow.keras import layers, models
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras.applications.efficientnet import preprocess_input

from config import BATCH_SIZE, FINE_TUNE_EPOCHS, HEAD_EPOCHS, IMAGE_SIZE, MODEL_DIR, OUTPUTS_DIR, PROCESSED_DATASET_DIR, SEED
from utils import F1ScoreMetric, ensure_dir, plot_training_curves, save_json


AUTOTUNE = tf.data.AUTOTUNE


def build_dataset(data_dir: Path, subset: str):
    return tf.keras.utils.image_dataset_from_directory(
        data_dir / subset,
        label_mode="categorical",
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        shuffle=subset == "train",
        seed=SEED,
    )


def augment_dataset(dataset, training=False):
    augmentor = tf.keras.Sequential(
        [
            layers.RandomFlip("horizontal"),
            layers.RandomRotation(0.08),
            layers.RandomZoom(0.12),
            layers.RandomContrast(0.08),
        ],
        name="augmentation",
    )

    return dataset.map(
        lambda x, y: ((augmentor(x, training=training) if training else x), y),
        num_parallel_calls=AUTOTUNE,
    ).prefetch(AUTOTUNE)


def create_model(num_classes: int):
    inputs = layers.Input(shape=(*IMAGE_SIZE, 3))
    x = preprocess_input(inputs)
    base_model = EfficientNetB0(include_top=False, weights="imagenet", input_shape=(*IMAGE_SIZE, 3))
    base_model.trainable = False

    y = base_model(x, training=False)
    y = layers.GlobalAveragePooling2D()(y)
    y = layers.Dropout(0.35)(y)
    outputs = layers.Dense(num_classes, activation="softmax")(y)

    model = models.Model(inputs=inputs, outputs=outputs)
    return model, base_model


def compile_model(model, learning_rate: float):
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=learning_rate),
        loss="categorical_crossentropy",
        metrics=["accuracy", tf.keras.metrics.Precision(name="precision"), tf.keras.metrics.Recall(name="recall"), F1ScoreMetric()],
    )


def merge_histories(*histories):
    merged = {}
    for history in histories:
        for key, values in history.history.items():
            merged.setdefault(key, []).extend(values)
    return merged


def train(dataset_dir: Path):
    ensure_dir(MODEL_DIR)
    ensure_dir(OUTPUTS_DIR)

    for subset in ("train", "val", "test"):
        subset_dir = dataset_dir / subset
        if not subset_dir.exists():
            raise FileNotFoundError(
                f"Missing dataset split: {subset_dir}\n"
                "Run `python prepare_dataset.py` first after placing PlantVillage data in dataset/raw."
            )

    train_ds = build_dataset(dataset_dir, "train")
    val_ds = build_dataset(dataset_dir, "val")
    test_ds = build_dataset(dataset_dir, "test")

    class_names = train_ds.class_names
    save_json(MODEL_DIR / "class_names.json", class_names)

    train_ds = augment_dataset(train_ds, training=True)
    val_ds = augment_dataset(val_ds)
    test_ds = augment_dataset(test_ds)

    model, base_model = create_model(len(class_names))
    compile_model(model, learning_rate=1e-3)

    callbacks = [
        tf.keras.callbacks.ModelCheckpoint(MODEL_DIR / "model.keras", save_best_only=True, monitor="val_accuracy"),
        tf.keras.callbacks.EarlyStopping(monitor="val_loss", patience=6, restore_best_weights=True),
        tf.keras.callbacks.ReduceLROnPlateau(monitor="val_loss", factor=0.4, patience=3),
        tf.keras.callbacks.CSVLogger(OUTPUTS_DIR / "training_log.csv"),
    ]

    head_history = model.fit(train_ds, validation_data=val_ds, epochs=HEAD_EPOCHS, callbacks=callbacks)

    base_model.trainable = True
    for layer in base_model.layers[:-40]:
        layer.trainable = False

    compile_model(model, learning_rate=1e-5)
    fine_tune_history = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=HEAD_EPOCHS + FINE_TUNE_EPOCHS,
        initial_epoch=HEAD_EPOCHS,
        callbacks=callbacks,
    )

    merged_history = merge_histories(head_history, fine_tune_history)
    plot_training_curves(merged_history, OUTPUTS_DIR)

    history_frame = pd.DataFrame(merged_history)
    history_frame.to_csv(OUTPUTS_DIR / "training_history.csv", index=False)

    metrics = model.evaluate(test_ds, verbose=0)
    metric_names = model.metrics_names
    evaluation = {name: float(value) for name, value in zip(metric_names, metrics)}
    save_json(OUTPUTS_DIR / "test_metrics.json", evaluation)

    with (OUTPUTS_DIR / "summary.txt").open("w", encoding="utf-8") as summary_file:
        model.summary(print_fn=lambda line: summary_file.write(f"{line}\n"))

    print(json.dumps({"saved_model": str(MODEL_DIR / "model.keras"), "metrics": evaluation}, indent=2))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Train EfficientNetB0 on PlantVillage.")
    parser.add_argument("--dataset-dir", type=Path, default=PROCESSED_DATASET_DIR)
    args = parser.parse_args()
    train(args.dataset_dir)
