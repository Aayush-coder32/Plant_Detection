# API Documentation

Base URL locally: `http://localhost:5000/api`

## Authentication

### `POST /register`

Request:

```json
{
  "name": "Aarav Singh",
  "email": "aarav@example.com",
  "password": "strongpassword"
}
```

Response:

```json
{
  "token": "jwt-token",
  "user": {
    "id": 1,
    "name": "Aarav Singh",
    "email": "aarav@example.com",
    "preferred_language": "en",
    "dark_mode": true,
    "notifications_enabled": true
  }
}
```

### `POST /login`

Request:

```json
{
  "email": "aarav@example.com",
  "password": "strongpassword"
}
```

### `GET /profile`

Headers:

`Authorization: Bearer <token>`

### `PUT /profile`

Request:

```json
{
  "name": "Aarav Singh",
  "preferred_language": "hi",
  "dark_mode": false,
  "notifications_enabled": true
}
```

## Prediction

### `POST /predict`

Multipart form fields:
- `image`
- `crop_hint`

Sample response:

```json
{
  "prediction": {
    "id": 14,
    "crop": "Tomato",
    "disease": "Tomato Early Blight",
    "confidence": 98.54,
    "description": "Early blight appears as concentric brown lesions on older tomato leaves and can move upward through the canopy.",
    "treatment": "Prune infected foliage, mulch the soil surface, and apply a protective fungicide schedule if pressure persists.",
    "prevention": "Rotate tomatoes, keep leaves dry, and remove crop debris at the end of the season.",
    "fertilizer": "Use tomato fertilizer with steady potassium and calcium while avoiding overfeeding nitrogen.",
    "similar_diseases": [
      "Tomato Late Blight",
      "Tomato Septoria Leaf Spot"
    ],
    "healthy": false
  },
  "engine": "efficientnetb0",
  "engine_notice": null
}
```

## History

### `GET /history`

Query params:
- `search`
- `status` values: `healthy`, `diseased`
- `limit`

### `DELETE /history/<id>`

Deletes a prediction owned by the authenticated user.

## Analytics

### `GET /analytics`

Returns:
- Summary cards
- Healthy vs diseased chart data
- Top disease chart data
- Monthly prediction trend data
- Recent predictions
- Repeated-disease alerts

## Assistant

### `POST /assistant`

Request:

```json
{
  "question": "My tomato leaves are curling and yellowing after whiteflies appeared. What should I do?"
}
```

