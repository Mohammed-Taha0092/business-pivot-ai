from ..data import load_data
from ..models.regression import predict_revenue
from ..models.clustering import segment_summary
from ..models.classification import get_model_bundle
from .reasoning import forward_chain


def answer(question: str) -> dict:
    q = question.lower().strip()
    df = load_data()
    total_revenue = float(df["Sales_Revenue"].sum())
    avg_revenue = float(df["Sales_Revenue"].mean())
    avg_retention = float(df["Customer_Retention"].mean())
    top_segment = max(segment_summary(), key=lambda x: x["avg_clv"])
    risk_counts = df["Business_Risk"].value_counts().to_dict()

    if "revenue" in q and ("predict" in q or "forecast" in q or "marketing" in q):
        spend = float(df["Marketing_Spend"].median())
        return {"answer": f"Using the current Linear Regression model, a marketing spend of ₹{spend:,.0f} gives an estimated revenue of ₹{predict_revenue(spend):,.0f}. You can enter a different amount in Revenue Prediction for a live result.", "source": "Linear Regression module"}
    if "segment" in q or "customer group" in q:
        return {"answer": f"The dataset is grouped into 3 K-Means segments. The highest-value segment by average customer lifetime value is {top_segment['name']}, with an average CLV of ₹{top_segment['avg_clv']:,.0f}.", "source": "K-Means module"}
    if "risk" in q:
        return {"answer": f"Current dataset risk counts are Low: {risk_counts.get('Low', 0)}, Medium: {risk_counts.get('Medium', 0)}, High: {risk_counts.get('High', 0)}. Use Business Classification to test a specific business profile.", "source": "Decision Tree module"}
    if "retention" in q:
        return {"answer": f"Average customer retention in the current dataset is {avg_retention:.1f}%. Low retention combined with negative growth can trigger a retention problem in the Forward Chaining rules.", "source": "Data analysis + reasoning"}
    if "summary" in q or "overview" in q or "business" in q:
        return {"answer": f"The dataset contains {len(df)} records and ₹{total_revenue:,.0f} total revenue, with average revenue of ₹{avg_revenue:,.0f} per record. Ask about revenue, risk, retention, or customer segments for more focused insights.", "source": "Dashboard data"}
    return {"answer": "I can help with revenue prediction, business risk, customer segments, retention, optimization, and the reasoning rules. Try asking: 'Which customer segment is highest value?'", "source": "Business Pivot AI"}
