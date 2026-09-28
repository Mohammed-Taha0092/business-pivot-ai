from fastapi import APIRouter
from pydantic import BaseModel, Field

from ..models.regression import predict_revenue, metrics

router = APIRouter(prefix="/prediction", tags=["Prediction"])


class PredictionRequest(BaseModel):
    marketing_spend: float = Field(gt=0, le=10_000_000)


@router.get("/metrics")
def model_metrics():
    return metrics()


@router.post("/revenue")
def revenue_prediction(payload: PredictionRequest):
    return predict_revenue(payload.marketing_spend)
