# Plant Vision Detection System

Plant Vision Detection System is a full-Stack plant disease detection platform built with React, Flask, SQLite, and an EfficientNetB0-based training pipeline. It combines image-based crop diagnosis, actionable agronomy guidance, analytics, history tracking, voice output, and downloadable reports in a polished SaaS-style interface.

## Demo Preview :

### Landing Experience :
![Landing page demo](docs/assets/demo-landing.svg)

### Authentication Flow :
![Authentication demo](docs/assets/demo-auth.svg)

### Dashboard Workspace :
![Dashboard demo](docs/assets/demo-dashboard.svg)

## System Flow :
![System flowchart](docs/assets/system-flow.svg)

## What The Project Includes :

- React + Vite frontend with responsive SaaS-style UI
- Flask backend with JWT authentication and SQLite persistence
- Leaf image upload and disease prediction workflow
- Treatment, prevention, fertilizer, and similar-disease guidance
- History page with filtering and delete support
- Analytics for plant health distribution, top disease categories, and monthly trends
- Weather card, voice output, and PDF report generation
- EfficientNetB0 training, evaluation, and inference scripts
- Deployment-ready structure for Vercel frontend and Render backend

## Tech Stack :

### Frontend :

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Axios
- Recharts
- jsPDF

### Backend :

- Python
- Flask
- Flask-CORS
- Flask-JWT-Extended
- Flask-SQLAlchemy
- SQLite

### Machine Learning :

- TensorFlow / Keras
- EfficientNetB0
- NumPy
- Pillow
- Scikit-learn

## Local Setup :

### 1. Backend :

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python app.py
```

Notes:
- The fallback backend runs on Python `3.13`.
- For real TensorFlow model serving, use Python `3.11` or `3.12`.

Optional ML-serving install:

```powershell
cd backend
pip install -r requirements-ml.txt
```

### 2. Frontend :

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

### 3. Training Pipeline :

Requirements:
- Use Python `3.11` or `3.12` for TensorFlow training.
- Place the PlantVillage dataset under `dataset/raw/<class_name>/<image files>`.

```powershell
cd training
pip install -r requirements.txt
python prepare_dataset.py
python train.py
python evaluate.py
```

## API Surface :

- `POST /register`
- `POST /login`
- `GET /profile`
- `PUT /profile`
- `POST /predict`
- `GET /history`
- `DELETE /history/<id>`
- `GET /analytics`
- `POST /assistant`

Local API base URL:

```text
http://localhost:5000/api
```

## Prediction Behavior :

- If `model/model.keras` exists, the backend loads the trained classifier.
- If no trained model is present, the app falls back to a heuristic predictor so the product still works locally end to end.

## Project Structure :

```text
frontend/   React + Vite + Tailwind application
backend/    Flask API, auth, persistence, inference service
dataset/    Raw and processed dataset folders
model/      Disease catalog, class names, trained model artifact
training/   Dataset prep, training, evaluation, inference scripts
docs/       Architecture, API, installation, deployment, and README assets
```

## Documentation :

- [Architecture](docs/architecture.md)
- [API](docs/api.md)
- [Dataset](docs/dataset.md)
- [Deployment](docs/deployment.md)
- [Installation](docs/installation.md)

## Repository Hygiene :

The repository is set up to avoid committing local-only or heavy generated files. The `.gitignore` excludes:

- virtual environments
- local `.env` files
- `node_modules` and build output
- SQLite databases and uploads
- raw datasets and training outputs
- large model artifacts like `model/model.keras`
- local Codex and editor state

## Push Checklist :



Before pushing to GitHub, make sure:

1. `backend/.env`, `frontend/.env`, and any secrets are not staged.
2. `node_modules`, databases, uploads, and trained model files remain ignored.
3. README screenshots and flowchart render correctly from `docs/assets/`.
4. Frontend builds successfully with `npm run build`.
5. Backend starts successfully with `python app.py`.

## License :

[MIT](LICENSE)

## Collaboration Update :

Minor documentation improvements.
