from functools import lru_cache
import pandas as pd
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

from ..data import load_data

FEATURES = [
    "Sales_Revenue",
    "Customer_Retention",
    "Operating_Cost",
    "Marketing_Spend",
]
FEATURE_LABELS = {
    "Sales_Revenue": "Sales revenue",
    "Customer_Retention": "Customer retention",
    "Operating_Cost": "Operating cost",
    "Marketing_Spend": "Marketing spend",
}


@lru_cache(maxsize=1)
def get_model_bundle():
    df = load_data()
    X = df[FEATURES]
    y = df["Business_Risk"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    model = DecisionTreeClassifier(max_depth=5, random_state=42)
    model.fit(X_train, y_train)
    pred = model.predict(X_test)
    labels = ["Low", "Medium", "High"]
    report = classification_report(y_test, pred, labels=labels, output_dict=True, zero_division=0)
    importances = {feature: float(value) for feature, value in zip(FEATURES, model.feature_importances_)}
    return {
        "model": model,
        "accuracy": float(accuracy_score(y_test, pred)),
        "labels": labels,
        "confusion_matrix": confusion_matrix(y_test, pred, labels=labels).tolist(),
        "feature_importances": importances,
        "report": {
            label: {
                "precision": float(report[label]["precision"]),
                "recall": float(report[label]["recall"]),
                "f1": float(report[label]["f1-score"]),
                "support": int(report[label]["support"]),
            }
            for label in labels
        },
    }


def classify(payload: dict) -> dict:
    bundle = get_model_bundle()
    row = pd.DataFrame([[payload[f] for f in FEATURES]], columns=FEATURES)
    model = bundle["model"]
    risk = str(model.predict(row)[0])
    probabilities = model.predict_proba(row)[0]
    classes = list(model.classes_)
    prob_map = {str(label): float(prob) for label, prob in zip(classes, probabilities)}

    decision = []
    node_path = model.decision_path(row).indices
    for node_id in node_path[:-1]:
        feature_idx = model.tree_.feature[node_id]
        threshold = float(model.tree_.threshold[node_id])
        if feature_idx < 0:
            continue
        feature = FEATURES[feature_idx]
        value = float(row.iloc[0][feature])
        relation = "≤" if value <= threshold else ">"
        decision.append(f"{FEATURE_LABELS[feature]} {relation} {threshold:,.1f}")

    ranked = sorted(bundle["feature_importances"].items(), key=lambda item: item[1], reverse=True)
    key_factors = [
        {"feature": FEATURE_LABELS[f], "importance": round(v, 4)}
        for f, v in ranked if v > 0
    ][:3]

    return {
        "risk": risk,
        "model": "Decision Tree",
        "probabilities": prob_map,
        "key_factors": key_factors,
        "decision_path": decision,
    }


def metrics() -> dict:
    b = get_model_bundle()
    return {k: v for k, v in b.items() if k != "model"}
