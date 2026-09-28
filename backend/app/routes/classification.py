from fastapi import APIRouter
from pydantic import BaseModel, Field

from ..models.classification import classify, metrics

router = APIRouter(prefix="/classification", tags=["Classification"])


class RiskRequest(BaseModel):
    sales_revenue: float = Field(gt=0)
    customer_retention: float = Field(ge=0, le=100)
    operating_cost: float = Field(gt=0)
    marketing_spend: float = Field(gt=0)


@router.get("/metrics")
def model_metrics():
    return metrics()


@router.post("/risk")
def risk_prediction(payload: RiskRequest):
    data = payload.model_dump()
    mapped = {
        "Sales_Revenue": data["sales_revenue"],
        "Customer_Retention": data["customer_retention"],
        "Operating_Cost": data["operating_cost"],
        "Marketing_Spend": data["marketing_spend"],
    }
    return classify(mapped)
