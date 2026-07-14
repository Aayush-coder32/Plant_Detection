import argparse
import json
import sys
from pathlib import Path

import numpy as np
try:
    import tensorflow as tf
except ModuleNotFoundError as exc:
    raise SystemExit(
        "TensorFlow is not installed for this Python interpreter.\n"
        f"Current Python: {sys.version.split()[0]}\n"
        "Use Python 3.11 or 3.12 in a virtual environment, then run:\n"
        "pip install -r training/requirements.txt"
    ) from exc
from PIL import Image

from config import IMAGE_SIZE, MODEL_DIR, PROJECT_ROOT
from utils import load_catalog


def predict(image_path: Path, crop_hint: str | None = None):
    model_path = MODEL_DIR / "model.keras"
    if not model_path.exists():
        raise FileNotFoundError(
            f"Trained model not found: {model_path}\n"
            "Run `python train.py` first."
        )
    if not image_path.exists():
        raise FileNotFoundError(f"Image not found: {image_path}")

    model = tf.keras.models.load_model(model_path, compile=False)

    with (MODEL_DIR / "class_names.json").open("r", encoding="utf-8") as class_file:
        class_names = json.load(class_file)
    catalog = load_catalog(PROJECT_ROOT / "model" / "disease_catalog.json")

    image = Image.open(image_path).convert("RGB").resize(IMAGE_SIZE)
    array = np.asarray(image, dtype=np.float32)
    array = np.expand_dims(array, axis=0)
    predictions = model.predict(array, verbose=0)[0]

    if crop_hint:
        crop_hint_lower = crop_hint.lower()
        predictions = np.array([
            score if catalog[class_name]["crop"].lower() == crop_hint_lower else score * 0.3
            for class_name, score in zip(class_names, predictions)
        ])

    index = int(np.argmax(predictions))
    label = class_names[index]
    metadata = catalog[label]

    result = {
        "label": label,
        "disease": metadata["display_name"],
        "crop": metadata["crop"],
        "confidence": round(float(predictions[index] * 100), 2),
        "description": metadata["description"],
        "treatment": metadata["treatment"],
        "prevention": metadata["prevention"],
        "fertilizer": metadata["fertilizer"],
        "healthy": metadata["healthy"],
    }

    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Run inference on a single plant leaf image.")
    parser.add_argument("image_path", type=Path)
    parser.add_argument("--crop-hint", type=str, default=None)
    args = parser.parse_args()
    predict(args.image_path, crop_hint=args.crop_hint)
