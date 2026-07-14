from pathlib import Path
from uuid import uuid4

from werkzeug.datastructures import FileStorage

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}


def allowed_file(filename: str):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def save_upload(file_storage: FileStorage, upload_dir: str):
    extension = file_storage.filename.rsplit(".", 1)[1].lower()
    filename = f"{uuid4().hex}.{extension}"
    target = Path(upload_dir) / filename
    file_storage.save(target)
    return filename, str(target)

