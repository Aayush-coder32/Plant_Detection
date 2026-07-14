Place the PlantVillage dataset in this directory before running the preparation script.

Recommended structure for the raw download:

`dataset/raw/<class_name>/<image files>`

After running `training/prepare_dataset.py`, the script will create:

`dataset/processed/train/<class_name>/...`

`dataset/processed/val/<class_name>/...`

`dataset/processed/test/<class_name>/...`

