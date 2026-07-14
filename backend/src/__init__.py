from pathlib import Path

from flask import Flask, jsonify
from flask_jwt_extended import JWTManager

from .config import Config
from .extensions import cors, db, jwt
from .routes.analytics import analytics_bp
from .routes.assistant import assistant_bp
from .routes.auth import auth_bp
from .routes.prediction import prediction_bp


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    Path(app.config["UPLOAD_FOLDER"]).mkdir(parents=True, exist_ok=True)

    db.init_app(app)
    jwt.init_app(app)
    cors.init_app(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=True,
    )

    register_error_handlers(app)
    register_blueprints(app)

    with app.app_context():
        db.create_all()

    @app.get("/api/health")
    def health_check():
        return jsonify(
            {
                "status": "ok",
                "service": "plant-disease-detection-api",
                "model_path": app.config["MODEL_PATH"],
            }
        )

    return app


def register_blueprints(app: Flask):
    app.register_blueprint(auth_bp, url_prefix="/api")
    app.register_blueprint(prediction_bp, url_prefix="/api")
    app.register_blueprint(analytics_bp, url_prefix="/api")
    app.register_blueprint(assistant_bp, url_prefix="/api")


def register_error_handlers(app: Flask):
    @app.errorhandler(413)
    def payload_too_large(_error):
        return jsonify({"message": "Image is too large. Please upload a file under 10 MB."}), 413

    @app.errorhandler(404)
    def not_found(_error):
        return jsonify({"message": "Requested resource was not found."}), 404

    @app.errorhandler(500)
    def server_error(error):
        return jsonify({"message": "Something went wrong on the server.", "detail": str(error)}), 500

    @jwt.unauthorized_loader
    def unauthorized(_reason):
        return jsonify({"message": "Authentication is required for this action."}), 401

    @jwt.invalid_token_loader
    def invalid_token(_reason):
        return jsonify({"message": "The access token is invalid or has expired."}), 401

