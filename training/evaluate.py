import argparse
import sys
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
import seaborn as sns
try:
    import tensorflow as tf
except ModuleNotFoundError as exc:
    raise SystemExit(
        "TensorFlow is not installed for this Python interpreter.\n"
        f"Current Python: {sys.version.split()[0]}\n"
        "Use Python 3.11 or 3.12 in a virtual environment, then run:\n"
        "pip install -r training/requirements.txt"
    ) from exc
from sklearn.metrics import classification_report, confusion_matrix

from config import BATCH_SIZE, IMAGE_SIZE, MODEL_DIR, OUTPUTS_DIR, PROCESSED_DATASET_DIR, SEED
from utils import F1ScoreMetric, ensure_dir, save_json


def evaluate(dataset_dir: Path, model_path: Path):
    ensure_dir(OUTPUTS_DIR)

    if not (dataset_dir / "test").exists():
        raise FileNotFoundError(
            f"Missing test dataset split: {dataset_dir / 'test'}\n"
            "Run `python prepare_dataset.py` first."
        )
    if not model_path.exists():
        raise FileNotFoundError(
            f"Trained model not found: {model_path}\n"
            "Run `python train.py` first."
        )

    test_ds = tf.keras.utils.image_dataset_from_directory(
        dataset_dir / "test",
        label_mode="categorical",
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        shuffle=False,
        seed=SEED,
    ).prefetch(tf.data.AUTOTUNE)

    model = tf.keras.models.load_model(model_path, custom_objects={"F1ScoreMetric": F1ScoreMetric})

    predictions = model.predict(test_ds, verbose=0)
    y_true = np.concatenate([np.argmax(labels.numpy(), axis=1) for _, labels in test_ds], axis=0)
    y_pred = np.argmax(predictions, axis=1)
    labels = test_ds.class_names

    report = classification_report(y_true, y_pred, target_names=labels, output_dict=True)
    save_json(OUTPUTS_DIR / "classification_report.json", report)

    matrix = confusion_matrix(y_true, y_pred)
    plt.figure(figsize=(18, 16))
    sns.heatmap(matrix, cmap="Greens", square=True, xticklabels=labels, yticklabels=labels)
    plt.title("Plant Disease Confusion Matrix")
    plt.xlabel("Predicted")
    plt.ylabel("Actual")
    plt.tight_layout()
    plt.savefig(OUTPUTS_DIR / "confusion_matrix.png", dpi=180)
    plt.close()

    print(f"Saved confusion matrix to {OUTPUTS_DIR / 'confusion_matrix.png'}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Evaluate a trained PlantVision model.")
    parser.add_argument("--dataset-dir", type=Path, default=PROCESSED_DATASET_DIR)
    parser.add_argument("--model-path", type=Path, default=MODEL_DIR / "model.keras")
    args = parser.parse_args()
    evaluate(args.dataset_dir, args.model_path)
