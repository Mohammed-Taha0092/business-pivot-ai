from fastapi import APIRouter
from pydantic import BaseModel, Field

from ..models.optimization import optimize_budget

router = APIRouter(prefix="/optimization", tags=["Optimization"])


class BudgetRequest(BaseModel):
    total_budget: int = Field(ge=15000, le=2_000_000)


@router.post("/budget")
def budget(payload: BudgetRequest):
    return optimize_budget(payload.total_budget)
