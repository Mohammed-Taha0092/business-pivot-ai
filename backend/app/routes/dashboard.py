from fastapi import APIRouter

from ..data import load_data
from ..models.classification import metrics as classification_metrics
from ..models.clustering import segment_summary
from ..models.regression import metrics as regression_metrics

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/overview")
def overview():
    df = load_data()
    regression = regression_metrics()
    classification = classification_metrics()
    risk = df["Business_Risk"].value_counts().reindex(["Low", "Medium", "High"], fill_value=0)
    categories = df["Business_Category"].value_counts()
    category_revenue = df.groupby("Business_Category")["Sales_Revenue"].sum().sort_values(ascending=False)

    return {
        "customers": int(len(df)),
        "total_revenue": float(df["Sales_Revenue"].sum()),
        "average_monthly_spend": float(df["Monthly_Spend"].mean()),
        "average_retention": float(df["Customer_Retention"].mean()),
        "average_clv": float(df["Customer_Lifetime_Value"].mean()),
        "total_marketing_spend": float(df["Marketing_Spend"].sum()),
        "total_operating_cost": float(df["Operating_Cost"].sum()),
        "average_operating_cost": float(df["Operating_Cost"].mean()),
        "risk_distribution": [{"name": k, "value": int(v)} for k, v in risk.items()],
        "category_distribution": [{"name": k, "value": int(v)} for k, v in categories.items()],
        "revenue_by_category": [{"name": k, "value": float(v)} for k, v in category_revenue.items()],
        "segment_distribution": segment_summary(),
        "regression": regression,
        "classification_accuracy": float(classification["accuracy"]),
        "classification_report": classification["report"],
    }
