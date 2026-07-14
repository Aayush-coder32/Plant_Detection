# Installation Guide

## Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

Windows PowerShell:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python app.py
```

The fallback backend runs on Python `3.13` as well. For real TensorFlow model serving in the backend, use Python `3.11` or `3.12`:

```powershell
cd backend
pip install -r requirements-ml.txt
```

## Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Windows PowerShell:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

## Training

Prerequisites:
- Use Python `3.11` or `3.12` for TensorFlow.
- Place the PlantVillage dataset in `dataset/raw/<class_name>/<image files>`.

Install training dependencies first:

```bash
cd training
pip install -r requirements.txt
```

```bash
cd training
python prepare_dataset.py
python train.py
python evaluate.py
```
