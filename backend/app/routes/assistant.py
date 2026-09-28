from fastapi import APIRouter
from pydantic import BaseModel, Field

from ..services.assistant import answer

router = APIRouter(prefix="/assistant", tags=["Assistant"])


class AssistantRequest(BaseModel):
    question: str = Field(min_length=2, max_length=1000)


@router.post("/ask")
def ask(payload: AssistantRequest):
    return answer(payload.question)
