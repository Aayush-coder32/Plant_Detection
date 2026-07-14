import os
from pathlib import Path


class Config:
    backend_root = Path(__file__).resolve().parents[1]
    project_root = backend_root.parent

    SECRET_KEY = os.getenv("SECRET_KEY", "development-secret-key")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", SECRET_KEY)
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        f"sqlite:///{(backend_root / 'app.db').as_posix()}",
    ).replace("postgres://", "postgresql://", 1)
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    MAX_CONTENT_LENGTH = 10 * 1024 * 1024
    MODEL_PATH = os.getenv("MODEL_PATH", str(project_root / "model" / "model.keras"))
    CATALOG_PATH = os.getenv("CATALOG_PATH", str(project_root / "model" / "disease_catalog.json"))
    UPLOAD_FOLDER = os.getenv("UPLOAD_FOLDER", str(backend_root / "uploads"))
    CORS_ORIGINS = [
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
        if origin.strip()
    ]
    OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")

