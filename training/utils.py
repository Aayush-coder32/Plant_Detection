import json
from pathlib import Path

import matplotlib.pyplot as plt
import tensorflow as tf


def ensure_dir(path: Path):
    path.mkdir(parents=True, exist_ok=True)


def save_json(path: Path, payload):
    ensure_dir(path.parent)
    with path.open("w", encoding="utf-8") as target:
        json.dump(payload, target, indent=2)


def load_catalog(catalog_path: Path):
    with catalog_path.open("r", encoding="utf-8") as source:
        return json.load(source)


@tf.keras.utils.register_keras_serializable()
class F1ScoreMetric(tf.keras.metrics.Metric):
    def __init__(self, name="f1_score", **kwargs):
        super().__init__(name=name, **kwargs)
        self.precision = tf.keras.metrics.Precision()
        self.recall = tf.keras.metrics.Recall()

    def update_state(self, y_true, y_pred, sample_weight=None):
        y_true_labels = tf.argmax(y_true, axis=1)
        y_pred_labels = tf.argmax(y_pred, axis=1)
        y_true_one_hot = tf.one_hot(y_true_labels, depth=tf.shape(y_pred)[-1])
        y_pred_one_hot = tf.one_hot(y_pred_labels, depth=tf.shape(y_pred)[-1])
        self.precision.update_state(y_true_one_hot, y_pred_one_hot, sample_weight)
        self.recall.update_state(y_true_one_hot, y_pred_one_hot, sample_weight)

    def result(self):
        precision = self.precision.result()
        recall = self.recall.result()
        return 2 * ((precision * recall) / (precision + recall + tf.keras.backend.epsilon()))

    def reset_state(self):
        self.precision.reset_state()
        self.recall.reset_state()


def plot_training_curves(history, output_dir: Path):
    ensure_dir(output_dir)

    epochs = range(1, len(history["accuracy"]) + 1)
    plt.figure(figsize=(12, 5))
    plt.subplot(1, 2, 1)
    plt.plot(epochs, history["accuracy"], label="Train Accuracy")
    plt.plot(epochs, history["val_accuracy"], label="Val Accuracy")
    plt.title("Accuracy Curve")
    plt.xlabel("Epoch")
    plt.ylabel("Accuracy")
    plt.legend()

    plt.subplot(1, 2, 2)
    plt.plot(epochs, history["loss"], label="Train Loss")
    plt.plot(epochs, history["val_loss"], label="Val Loss")
    plt.title("Loss Curve")
    plt.xlabel("Epoch")
    plt.ylabel("Loss")
    plt.legend()

    plt.tight_layout()
    plt.savefig(output_dir / "training_curves.png", dpi=180)
    plt.close()
