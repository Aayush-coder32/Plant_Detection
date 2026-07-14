import json
import os
from pathlib import Path

from PIL import Image, ImageStat

from .catalog_service import get_catalog, get_entries_for_crop


class InferenceService:
    def __init__(self):
        self.catalog = get_catalog()
        self.model = None
        self.model_error = None
        self.tf = None
        self.class_names = self._load_class_names()
        self._load_model()

    def _load_class_names(self):
        default_class_names_path = Path(__file__).resolve().parents[3] / "model" / "class_names.json"
        class_names_path = Path(os.getenv("CLASS_NAMES_PATH", str(default_class_names_path)))
        if class_names_path.exists():
            with class_names_path.open("r", encoding="utf-8") as class_file:
                return json.load(class_file)
        return list(self.catalog.keys())

    def _load_model(self):
        default_model_path = Path(__file__).resolve().parents[3] / "model" / "model.keras"
        model_path = Path(os.getenv("MODEL_PATH", str(default_model_path)))
        if not model_path.exists():
            self.model_error = "model.keras not found. Falling back to heuristic scoring."
            return

        try:
            import tensorflow as tf

            self.tf = tf
            self.model = tf.keras.models.load_model(model_path, compile=False)
        except Exception as exc:  # pragma: no cover - defensive path for deployment drift
            self.model_error = str(exc)

    def _preprocess(self, image_path: str):
        try:
            image = Image.open(image_path).convert("RGB")
        except Exception as exc:
            raise ValueError("Unable to read image. Please upload a valid JPG, PNG, or WEBP file.") from exc

        return image, image.resize((224, 224))

    def _predict_with_model(self, image_array: Image.Image):
        import numpy as np

        resized = np.asarray(image_array, dtype="float32")
        batch = np.expand_dims(resized, axis=0)
        predictions = self.model.predict(batch, verbose=0)[0]
        scores = {label: float(predictions[index]) for index, label in enumerate(self.class_names)}
        return scores

    def _predict_with_fallback(self, full_image: Image.Image, crop_hint: str | None):
        candidates = get_entries_for_crop(crop_hint)
        mean_red, mean_green, mean_blue = [float(value) for value in ImageStat.Stat(full_image).mean]
        mean_hue, mean_sat, mean_val = [float(value) for value in ImageStat.Stat(full_image.convert("HSV")).mean]

        green_balance = float(mean_green - (mean_red + mean_blue) / 2)
        disease_bias = max(0.0, (mean_sat - 60.0) / 195.0) + max(0.0, (120.0 - green_balance) / 120.0) * 0.35
        healthy_bias = max(0.0, green_balance / 80.0) + max(0.0, (mean_val - 110.0) / 145.0) * 0.25

        scored = {}
        for label, entry in candidates.items():
            score = 0.18
            healthy = entry["healthy"]
            if healthy:
                score += healthy_bias * 0.55
            else:
                score += disease_bias * 0.4

            description = entry["description"].lower()
            if "yellow" in description:
                score += max(0.0, (40.0 - mean_hue) / 40.0) * 0.15
            if "mold" in description or "powdery" in description:
                score += max(0.0, (160.0 - mean_sat) / 160.0) * 0.1
            if "blight" in entry["display_name"].lower():
                score += max(0.0, (100.0 - mean_val) / 100.0) * 0.14
            if "spot" in entry["display_name"].lower():
                score += disease_bias * 0.08
            if crop_hint and entry["crop"].lower() == crop_hint.strip().lower():
                score += 0.22

            scored[label] = score

        total = sum(scored.values())
        return {key: value / total for key, value in scored.items()}

    def predict(self, image_path: str, crop_hint: str | None = None):
        full_image, image_array = self._preprocess(image_path)
        scores = (
            self._predict_with_model(image_array)
            if self.model is not None
            else self._predict_with_fallback(full_image, crop_hint)
        )

        label, confidence = max(scores.items(), key=lambda item: item[1])
        metadata = self.catalog[label]

        ranked_scores = dict(
            sorted(
                (
                    (self.catalog[class_label]["display_name"], round(probability * 100, 2))
                    for class_label, probability in scores.items()
                ),
                key=lambda item: item[1],
                reverse=True,
            )[:5]
        )

        return {
            "label": label,
            "disease": metadata["display_name"],
            "crop": metadata["crop"],
            "confidence": round(confidence * 100, 2),
            "description": metadata["description"],
            "treatment": metadata["treatment"],
            "prevention": metadata["prevention"],
            "fertilizer": metadata["fertilizer"],
            "similar_diseases": metadata["similar_diseases"],
            "healthy": metadata["healthy"],
            "scores": ranked_scores,
            "engine": "efficientnetb0" if self.model is not None else "heuristic-fallback",
            "engine_notice": self.model_error,
        }


_service = None


def get_inference_service():
    global _service
    if _service is None:
        _service = InferenceService()
    return _service
