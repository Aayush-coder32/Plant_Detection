# Architecture Overview

Plant Vision Detection System is organized as a full-stack mono-repo with four main layers:

1. `frontend/`
   Vite + React + Tailwind dashboard with authentication, analytics, prediction upload, bilingual settings, voice output, weather widget, and report download.
2. `backend/`
   Flask REST API with JWT authentication, SQLite persistence, prediction history, analytics aggregation, and an inference service that loads `model/model.keras` when available.
3. `training/`
   EfficientNetB0 transfer-learning pipeline for dataset preparation, training, evaluation, confusion matrix generation, and single-image inference.
4. `model/`
   Shared artifacts including `class_names.json`, `disease_catalog.json`, and the trained `model.keras` file.

## Request Flow

1. A user signs up or signs in through the React frontend.
2. The frontend stores the JWT token and uses it on subsequent API calls.
3. During prediction, the user uploads an image to `POST /predict`.
4. Flask saves the image, runs the inference service, enriches the top prediction with catalog metadata, stores the result, and returns a JSON payload.
5. The dashboard refreshes history and analytics panels using `GET /history` and `GET /analytics`.

## Data Model

`User`
- Account identity and hashed password
- Preferred language
- Theme preference
- Notification preference

`Prediction`
- User ownership
- Uploaded image filename
- Crop
- Disease name
- Confidence score
- Description, treatment, prevention, fertilizer
- Similar diseases
- Healthy/diseased status
- Top score snapshot

## Model Strategy

- Base architecture: `EfficientNetB0`
- Input resolution: `224x224`
- Batch size: `32`
- Transfer learning stages:
  - Frozen backbone head training
  - Partial unfreezing for fine-tuning
- Metrics:
  - Accuracy
  - Precision
  - Recall
  - F1 score

## Deployment Shape

- Frontend deploys independently to Vercel.
- Backend deploys independently to Render.
- SQLite works locally; Render can use its managed PostgreSQL connection string via `DATABASE_URL`.
