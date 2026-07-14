from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required

from ..services.assistant_service import assistant_service

assistant_bp = Blueprint("assistant", __name__)


@assistant_bp.post("/assistant")
@jwt_required()
def assistant():
    payload = request.get_json(silent=True) or {}
    question = (payload.get("question") or "").strip()

    if len(question) < 4:
        return jsonify({"message": "Please ask a more detailed farming question."}), 400

    return jsonify(assistant_service.answer(question))
