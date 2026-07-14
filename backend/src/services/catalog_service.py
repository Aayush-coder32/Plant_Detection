import json
import os
from functools import lru_cache
from pathlib import Path


def _catalog_path() -> Path:
    default_path = Path(__file__).resolve().parents[3] / "model" / "disease_catalog.json"
    return Path(os.getenv("CATALOG_PATH", str(default_path)))


@lru_cache(maxsize=1)
def get_catalog():
    with _catalog_path().open("r", encoding="utf-8") as catalog_file:
        return json.load(catalog_file)


def get_available_crops():
    catalog = get_catalog()
    return sorted({entry["crop"] for entry in catalog.values()})


def get_entries_for_crop(crop_hint: str | None):
    catalog = get_catalog()
    if not crop_hint:
        return catalog
    crop_hint_normalized = crop_hint.strip().lower()
    filtered = {
        key: value
        for key, value in catalog.items()
        if value["crop"].lower() == crop_hint_normalized
    }
    return filtered or catalog
