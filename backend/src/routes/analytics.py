from sqlalchemy import func
from flask import Blueprint, jsonify
from flask_jwt_extended import get_jwt_identity, jwt_required

from ..extensions import db
from ..models.prediction import Prediction

analytics_bp = Blueprint("analytics", __name__)


@analytics_bp.get("/analytics")
@jwt_required()
def analytics():
    user_id = int(get_jwt_identity())
    base_query = Prediction.query.filter_by(user_id=user_id)

    total_predictions = base_query.count()
    healthy_count = base_query.filter_by(healthy=True).count()
    diseased_count = total_predictions - healthy_count
    average_confidence = db.session.query(func.avg(Prediction.confidence)).filter_by(user_id=user_id).scalar() or 0

    top_diseases = (
        db.session.query(Prediction.disease_name, func.count(Prediction.id).label("count"))
        .filter(Prediction.user_id == user_id, Prediction.healthy.is_(False))
        .group_by(Prediction.disease_name)
        .order_by(func.count(Prediction.id).desc())
        .limit(5)
        .all()
    )

    monthly_trends = (
        db.session.query(
            func.strftime("%Y-%m", Prediction.created_at).label("month"),
            func.count(Prediction.id).label("count"),
        )
        .filter(Prediction.user_id == user_id)
        .group_by("month")
        .order_by("month")
        .all()
    )

    recent_predictions = base_query.order_by(Prediction.created_at.desc()).limit(5).all()
    disease_alerts = []
    if top_diseases and top_diseases[0].count >= 3:
        disease_alerts.append(
            {
                "title": "Repeated disease detected",
                "message": f"{top_diseases[0].disease_name} has appeared {top_diseases[0].count} times in recent records.",
            }
        )

    return jsonify(
        {
            "summary": {
                "total_predictions": total_predictions,
                "healthy_plants": healthy_count,
                "diseased_plants": diseased_count,
                "average_confidence": round(float(average_confidence), 2),
            },
            "healthy_vs_diseased": [
                {"name": "Healthy", "value": healthy_count},
                {"name": "Diseased", "value": diseased_count},
            ],
            "top_diseases": [{"name": disease_name, "count": count} for disease_name, count in top_diseases],
            "monthly_predictions": [{"month": month, "count": count} for month, count in monthly_trends],
            "recent_predictions": [prediction.to_dict() for prediction in recent_predictions],
            "alerts": disease_alerts,
        }
    )

