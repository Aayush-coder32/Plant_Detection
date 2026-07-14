# Deployment Guide

## Frontend on Vercel

1. Import the `frontend/` directory as a Vercel project.
2. Use:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add environment variable:
   - `VITE_API_BASE_URL=https://<your-render-backend>/api`

## Backend on Render

1. Create a new Web Service pointed at the `backend/` directory.
2. Render can use the included `render.yaml`, or set manually:
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn wsgi:app`
3. Configure environment variables:
   - `SECRET_KEY`
   - `JWT_SECRET_KEY`
   - `DATABASE_URL`
   - `CORS_ORIGINS`
4. Upload `model/model.keras` or generate it during your release process before relying on production predictions.

## Local Sanity Checklist

- Frontend can sign up and sign in.
- Backend returns `200` on `/api/health`.
- `POST /predict` returns a structured disease response.
- History and analytics pages update after each prediction.
- `training/train.py` produces `model/model.keras` and `training/outputs/`.

