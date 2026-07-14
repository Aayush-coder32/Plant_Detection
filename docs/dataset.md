# Dataset Guide

This project is designed for the PlantVillage dataset.

## Expected Source

Download the PlantVillage image dataset so that each class lives in its own directory:

`dataset/raw/<class_name>/<image>.jpg`

The class names should align with the labels in `model/class_names.json`.

## Preparation Flow

1. Place the raw dataset in `dataset/raw/`.
2. Run:

```bash
cd training
python prepare_dataset.py
```

3. The script creates:
   - `dataset/processed/train`
   - `dataset/processed/val`
   - `dataset/processed/test`

## Why Split Offline

Preparing the splits ahead of training keeps experiments reproducible and avoids accidental leakage between train, validation, and test sets.

## Notes

- Keep class folder names unchanged.
- Remove corrupted images before training if TensorFlow reports decode errors.
- If you extend the dataset with new classes, update `model/disease_catalog.json` with matching metadata.

