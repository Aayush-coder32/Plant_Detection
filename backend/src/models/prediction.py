import json
from datetime import datetime

from ..extensions import db


class Prediction(db.Model):
    __tablename__ = "predictions"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    image_filename = db.Column(db.String(255), nullable=False)
    crop = db.Column(db.String(80), nullable=False)
    disease_name = db.Column(db.String(150), nullable=False, index=True)
    confidence = db.Column(db.Float, nullable=False)
    description = db.Column(db.Text, nullable=False)
    treatment = db.Column(db.Text, nullable=False)
    prevention = db.Column(db.Text, nullable=False)
    fertilizer = db.Column(db.Text, nullable=False)
    similar_diseases = db.Column(db.Text, nullable=False, default="[]")
    healthy = db.Column(db.Boolean, nullable=False, default=False)
    raw_scores = db.Column(db.Text, nullable=False, default="{}")
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False, index=True)

    user = db.relationship("User", back_populates="predictions")

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "image_filename": self.image_filename,
            "crop": self.crop,
            "disease": self.disease_name,
            "confidence": round(self.confidence, 2),
            "description": self.description,
            "treatment": self.treatment,
            "prevention": self.prevention,
            "fertilizer": self.fertilizer,
            "similar_diseases": json.loads(self.similar_diseases or "[]"),
            "healthy": self.healthy,
            "scores": json.loads(self.raw_scores or "{}"),
            "created_at": self.created_at.isoformat(),
        }

