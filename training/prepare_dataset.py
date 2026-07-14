import argparse
import random
import shutil
from pathlib import Path

from sklearn.model_selection import train_test_split

from config import PROCESSED_DATASET_DIR, RAW_DATASET_DIR, SEED


def copy_split(files, destination: Path):
    destination.mkdir(parents=True, exist_ok=True)
    for file_path in files:
        shutil.copy2(file_path, destination / file_path.name)


def prepare_dataset(raw_dir: Path, output_dir: Path, test_size: float, val_size: float):
    random.seed(SEED)

    if not raw_dir.exists():
        raise FileNotFoundError(
            f"Raw dataset folder not found: {raw_dir}\n"
            "Create this folder and place PlantVillage class folders inside it, for example:\n"
            "dataset/raw/Tomato___Early_blight/\n"
            "dataset/raw/Tomato___healthy/"
        )

    if output_dir.exists():
        shutil.rmtree(output_dir)

    class_dirs = [path for path in raw_dir.iterdir() if path.is_dir()]
    if not class_dirs:
        raise FileNotFoundError(
            f"No class folders were found in: {raw_dir}\n"
            "Expected structure:\n"
            "dataset/raw/<class_name>/<image files>"
        )

    for class_dir in sorted(class_dirs):
        images = [
            path
            for path in class_dir.iterdir()
            if path.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}
        ]
        if len(images) < 10:
            continue

    if not any(
        len(
            [
                path
                for path in class_dir.iterdir()
                if path.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}
            ]
        ) >= 10
        for class_dir in class_dirs
    ):
        raise ValueError(
            f"Class folders were found in {raw_dir}, but none had at least 10 images.\n"
            "Please verify that the dataset was extracted correctly."
        )

    for class_dir in sorted(class_dirs):
        images = [
            path
            for path in class_dir.iterdir()
            if path.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}
        ]
        if len(images) < 10:
            continue

        train_files, test_files = train_test_split(images, test_size=test_size, random_state=SEED, shuffle=True)
        train_files, val_files = train_test_split(train_files, test_size=val_size, random_state=SEED, shuffle=True)

        copy_split(train_files, output_dir / "train" / class_dir.name)
        copy_split(val_files, output_dir / "val" / class_dir.name)
        copy_split(test_files, output_dir / "test" / class_dir.name)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Prepare PlantVillage train/val/test splits.")
    parser.add_argument("--raw-dir", type=Path, default=RAW_DATASET_DIR)
    parser.add_argument("--output-dir", type=Path, default=PROCESSED_DATASET_DIR)
    parser.add_argument("--test-size", type=float, default=0.15)
    parser.add_argument("--val-size", type=float, default=0.15)
    args = parser.parse_args()

    prepare_dataset(args.raw_dir, args.output_dir, args.test_size, args.val_size)
    print(f"Prepared dataset at {args.output_dir}")
