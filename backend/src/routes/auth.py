from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required

from ..extensions import db
from ..models.user import User

auth_bp = Blueprint("auth", __name__)


def _user_payload(user: User):
    token = create_access_token(identity=str(user.id))
    return {"token": token, "user": user.to_dict()}


@auth_bp.post("/register")
def register():
    payload = request.get_json(silent=True) or {}
    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""

    if len(name) < 2:
        return jsonify({"message": "Name must be at least 2 characters long."}), 400
    if "@" not in email:
        return jsonify({"message": "A valid email address is required."}), 400
    if len(password) < 8:
        return jsonify({"message": "Password must be at least 8 characters long."}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({"message": "An account with this email already exists."}), 409

    user = User(name=name, email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    return jsonify(_user_payload(user)), 201


@auth_bp.post("/login")
def login():
    payload = request.get_json(silent=True) or {}
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""

    user = User.query.filter_by(email=email).first()
    if user is None or not user.check_password(password):
        return jsonify({"message": "Email or password is incorrect."}), 401

    return jsonify(_user_payload(user))


@auth_bp.get("/profile")
@jwt_required()
def get_profile():
    user = User.query.get_or_404(int(get_jwt_identity()))
    return jsonify({"user": user.to_dict()})


@auth_bp.put("/profile")
@jwt_required()
def update_profile():
    user = User.query.get_or_404(int(get_jwt_identity()))
    payload = request.get_json(silent=True) or {}

    name = payload.get("name")
    preferred_language = payload.get("preferred_language")
    dark_mode = payload.get("dark_mode")
    notifications_enabled = payload.get("notifications_enabled")

    if isinstance(name, str) and len(name.strip()) >= 2:
        user.name = name.strip()
    if preferred_language in {"en", "hi"}:
        user.preferred_language = preferred_language
    if isinstance(dark_mode, bool):
        user.dark_mode = dark_mode
    if isinstance(notifications_enabled, bool):
        user.notifications_enabled = notifications_enabled

    db.session.commit()
    return jsonify({"user": user.to_dict(), "message": "Profile updated successfully."})

