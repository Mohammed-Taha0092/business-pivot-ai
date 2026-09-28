from fastapi import APIRouter
from pydantic import BaseModel, Field

from ..services.reasoning import forward_chain

router = APIRouter(prefix="/reasoning", tags=["Reasoning"])


class ReasoningRequest(BaseModel):
    revenue_growth: float
    customer_retention: float = Field(ge=0, le=100)
    marketing_ratio: float = Field(ge=0, le=100)
    operating_cost_ratio: float = Field(ge=0, le=200)


@router.post("/forward-chain")
def reason(payload: ReasoningRequest):
    return forward_chain(payload.model_dump())
