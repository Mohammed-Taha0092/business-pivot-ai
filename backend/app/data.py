from functools import lru_cache
from pathlib import Path
import math
import pandas as pd

from .config import settings

REQUIRED_COLUMNS = [
    "Customer_ID",
    "Age",
    "Monthly_Spend",
    "Purchase_Frequency",
    "Customer_Lifetime_Value",
    "Marketing_Spend",
    "Sales_Revenue",
    "Customer_Retention",
    "Operating_Cost",
    "Business_Category",
    "Business_Risk",
]

NUMERIC_COLUMNS = [
    "Age",
    "Monthly_Spend",
    "Purchase_Frequency",
    "Customer_Lifetime_Value",
    "Marketing_Spend",
    "Sales_Revenue",
    "Customer_Retention",
    "Operating_Cost",
]
ALLOWED_RISK_LABELS = {"Low", "Medium", "High"}
MIN_ROWS = 30


def resolve_data_path() -> Path:
    project_root = Path(__file__).resolve().parents[1]
    return project_root / settings.data_path


@lru_cache(maxsize=1)
def load_data() -> pd.DataFrame:
    path = resolve_data_path()
    df = pd.read_csv(path)
    validate_dataset(df)
    return df


def validate_columns(df: pd.DataFrame) -> None:
    missing = [c for c in REQUIRED_COLUMNS if c not in df.columns]
    if missing:
        raise ValueError(f"Missing required columns: {', '.join(missing)}")


def validate_dataset(df: pd.DataFrame) -> None:
    validate_columns(df)
    if df.empty:
        raise ValueError("The CSV file contains no data rows.")
    if len(df) < MIN_ROWS:
        raise ValueError(f"The dataset must contain at least {MIN_ROWS} rows.")

    if df["Customer_ID"].isna().any() or df["Customer_ID"].astype(str).str.strip().eq("").any():
        raise ValueError("Customer_ID cannot contain blank values.")
    if df["Customer_ID"].astype(str).duplicated().any():
        raise ValueError("Customer_ID values must be unique.")

    for column in NUMERIC_COLUMNS:
        converted = pd.to_numeric(df[column], errors="coerce")
        if converted.isna().any():
            raise ValueError(f"Column '{column}' must contain valid numeric values without blanks.")
        if not converted.map(math.isfinite).all():
            raise ValueError(f"Column '{column}' contains invalid numeric values.")

    if ((pd.to_numeric(df["Age"]) < 18) | (pd.to_numeric(df["Age"]) > 100)).any():
        raise ValueError("Age must be between 18 and 100.")
    if (pd.to_numeric(df["Purchase_Frequency"]) < 1).any():
        raise ValueError("Purchase_Frequency must be at least 1.")
    if ((pd.to_numeric(df["Customer_Retention"]) < 0) | (pd.to_numeric(df["Customer_Retention"]) > 100)).any():
        raise ValueError("Customer_Retention must be between 0 and 100.")
    for column in ["Monthly_Spend", "Customer_Lifetime_Value", "Marketing_Spend", "Sales_Revenue", "Operating_Cost"]:
        if (pd.to_numeric(df[column]) < 0).any():
            raise ValueError(f"Column '{column}' cannot contain negative values.")

    risks = set(df["Business_Risk"].astype(str).str.strip())
    if not risks.issubset(ALLOWED_RISK_LABELS):
        unexpected = sorted(risks - ALLOWED_RISK_LABELS)
        raise ValueError(f"Business_Risk contains unsupported labels: {', '.join(unexpected)}")
    if not ALLOWED_RISK_LABELS.issubset(risks):
        raise ValueError("Business_Risk must contain all three labels: Low, Medium, and High.")
    if df["Business_Category"].astype(str).str.strip().eq("").any():
        raise ValueError("Business_Category cannot contain blank values.")


def replace_data(df: pd.DataFrame) -> None:
    validate_dataset(df)
    path = resolve_data_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    temp_path = path.with_suffix(".uploading.csv")
    df.to_csv(temp_path, index=False)
    temp_path.replace(path)
    load_data.cache_clear()
