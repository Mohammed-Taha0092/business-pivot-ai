from fastapi import APIRouter

from ..models.clustering import segment_summary, customer_clusters

router = APIRouter(prefix="/clustering", tags=["Clustering"])


@router.get("/summary")
def summary():
    return {"segments": segment_summary()}


@router.get("/customers")
def customers(limit: int = 300):
    return {"customers": customer_clusters(min(max(limit, 1), 300))}
