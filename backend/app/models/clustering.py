from functools import lru_cache
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

from ..data import load_data

FEATURES = ["Monthly_Spend", "Purchase_Frequency", "Customer_Lifetime_Value"]


@lru_cache(maxsize=1)
def get_cluster_bundle():
    df = load_data().copy()
    scaler = StandardScaler()
    X = scaler.fit_transform(df[FEATURES])
    model = KMeans(n_clusters=3, random_state=42, n_init=10)
    labels = model.fit_predict(X)
    df["Cluster"] = labels

    means = df.groupby("Cluster")[FEATURES].mean()
    score = means["Monthly_Spend"] / load_data()["Monthly_Spend"].mean()
    score += means["Purchase_Frequency"] / load_data()["Purchase_Frequency"].mean()
    score += means["Customer_Lifetime_Value"] / load_data()["Customer_Lifetime_Value"].mean()
    ordered = list(score.sort_values().index)
    names = {ordered[0]: "Emerging Customers", ordered[1]: "Regular Customers", ordered[2]: "High-Value Customers"}

    return {"model": model, "scaler": scaler, "data": df, "centroids": means, "names": names}


def segment_summary() -> list[dict]:
    b = get_cluster_bundle()
    df = b["data"]
    out = []
    for cluster_id, g in df.groupby("Cluster"):
        avg_spend = float(g["Monthly_Spend"].mean())
        avg_freq = float(g["Purchase_Frequency"].mean())
        avg_clv = float(g["Customer_Lifetime_Value"].mean())
        global_means = df[FEATURES].mean()
        relative = {
            "Monthly_Spend": avg_spend / global_means["Monthly_Spend"],
            "Purchase_Frequency": avg_freq / global_means["Purchase_Frequency"],
            "Customer_Lifetime_Value": avg_clv / global_means["Customer_Lifetime_Value"],
        }
        strongest = max(relative, key=relative.get)
        descriptor = {
            "Monthly_Spend": "spending",
            "Purchase_Frequency": "purchase frequency",
            "Customer_Lifetime_Value": "customer lifetime value",
        }[strongest]
        out.append({
            "cluster": int(cluster_id),
            "name": b["names"][cluster_id],
            "customers": int(len(g)),
            "avg_monthly_spend": avg_spend,
            "avg_purchase_frequency": avg_freq,
            "avg_clv": avg_clv,
            "profile_highlight": f"Cluster is most differentiated by {descriptor} relative to the overall dataset.",
        })
    return sorted(out, key=lambda x: x["cluster"])


def customer_clusters(limit: int = 300) -> list[dict]:
    b = get_cluster_bundle()
    df = b["data"].head(limit)
    return [
        {
            "customer_id": row.Customer_ID,
            "monthly_spend": float(row.Monthly_Spend),
            "purchase_frequency": int(row.Purchase_Frequency),
            "clv": float(row.Customer_Lifetime_Value),
            "cluster": int(row.Cluster),
            "segment": b["names"][int(row.Cluster)],
        }
        for row in df.itertuples()
    ]
