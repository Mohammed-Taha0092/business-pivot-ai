import io
import pandas as pd
from fastapi import APIRouter, File, HTTPException, UploadFile

from ..data import load_data, replace_data, validate_dataset, REQUIRED_COLUMNS
from ..models.regression import get_model_bundle as regression_bundle
from ..models.classification import get_model_bundle as classification_bundle
from ..models.clustering import get_cluster_bundle

router = APIRouter(prefix="/data", tags=["Data"])
MAX_UPLOAD_BYTES = 10 * 1024 * 1024


@router.get("/summary")
def summary():
    df = load_data()
    return {
        "columns": list(df.columns),
        "rows": len(df),
        "missing_values": int(df.isna().sum().sum()),
        "categories": sorted(df["Business_Category"].astype(str).unique().tolist()),
        "risk_labels": sorted(df["Business_Risk"].astype(str).unique().tolist()),
    }


@router.get("/sample")
def sample(limit: int = 20):
    limit = min(max(limit, 1), 500)
    return {"rows": load_data().head(limit).to_dict(orient="records")}


@router.post("/upload")
async def upload(file: UploadFile = File(...)):
    filename = file.filename or ""
    if not filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Please upload a CSV file.")

    contents = await file.read()
    if not contents:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")
    if len(contents) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="CSV file is too large. Maximum size is 10 MB.")

    try:
        df = pd.read_csv(io.BytesIO(contents))
        validate_dataset(df)
        replace_data(df)
        regression_bundle.cache_clear()
        classification_bundle.cache_clear()
        get_cluster_bundle.cache_clear()
        return {
            "message": "Dataset uploaded successfully.",
            "filename": filename,
            "rows": int(len(df)),
            "columns": list(df.columns),
            "required_columns": REQUIRED_COLUMNS,
        }
    except pd.errors.ParserError as exc:
        raise HTTPException(status_code=400, detail=f"Unable to read CSV: {exc}") from exc
    except UnicodeDecodeError as exc:
        raise HTTPException(status_code=400, detail="CSV must be UTF-8 encoded.") from exc
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
