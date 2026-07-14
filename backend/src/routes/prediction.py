import json

from flask import Blueprint, current_app, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from ..extensions import db
from ..models.prediction import Prediction
from ..models.user import User
from ..services.inference_service import get_inference_service
from ..utils.files import allowed_file, save_upload

prediction_bp = Blueprint("prediction", __name__)


@prediction_bp.post("/predict")
@jwt_required()
def predict():
    image_file = request.files.get("image")
    crop_hint = request.form.get("crop_hint")

    if image_file is None or not image_file.filename:
        return jsonify({"message": "Please upload a leaf image to continue."}), 400
    if not allowed_file(image_file.filename):
        return jsonify({"message": "Unsupported file type. Use PNG, JPG, JPEG, or WEBP."}), 400

    user = User.query.get_or_404(int(get_jwt_identity()))
    filename, saved_path = save_upload(image_file, current_app.config["UPLOAD_FOLDER"])
    result = get_inference_service().predict(saved_path, crop_hint=crop_hint)

    prediction = Prediction(
        user_id=user.id,
        image_filename=filename,
        crop=result["crop"],
        disease_name=result["disease"],
        confidence=result["confidence"],
        description=result["description"],
        treatment=result["treatment"],
        prevention=result["prevention"],
        fertilizer=result["fertilizer"],
        similar_diseases=json.dumps(result["similar_diseases"]),
        healthy=result["healthy"],
        raw_scores=json.dumps(result["scores"]),
    )
    db.session.add(prediction)
    db.session.commit()

    return jsonify(
        {
            "prediction": prediction.to_dict(),
            "engine": result["engine"],
            "engine_notice": result["engine_notice"],
        }
    )


@prediction_bp.get("/history")
@jwt_required()
def history():
    user_id = int(get_jwt_identity())
    search = (request.args.get("search") or "").strip()
    status = (request.args.get("status") or "").strip().lower()
    limit = min(int(request.args.get("limit", 50)), 100)

    query = Prediction.query.filter_by(user_id=user_id)

    if search:
        query = query.filter(Prediction.disease_name.ilike(f"%{search}%"))
    if status == "healthy":
        query = query.filter_by(healthy=True)
    elif status == "diseased":
        query = query.filter_by(healthy=False)

    predictions = query.order_by(Prediction.created_at.desc()).limit(limit).all()
    total = query.count()

    return jsonify({"items": [prediction.to_dict() for prediction in predictions], "total": total})


@prediction_bp.delete("/history/<int:prediction_id>")
@jwt_required()
def delete_history(prediction_id: int):
    user_id = int(get_jwt_identity())
    prediction = Prediction.query.filter_by(id=prediction_id, user_id=user_id).first_or_404()
    db.session.delete(prediction)
    db.session.commit()
    return jsonify({"message": "Prediction deleted successfully."})

