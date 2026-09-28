from functools import lru_cache
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

from ..data import load_data


@lru_cache(maxsize=1)
def get_model_bundle():
    df = load_data()
    X = df[["Marketing_Spend"]]
    y = df["Sales_Revenue"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42
    )
    model = LinearRegression()
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    return {
        "model": model,
        "mae": float(mean_absolute_error(y_test, predictions)),
        "r2": float(r2_score(y_test, predictions)),
        "train_size": len(X_train),
        "test_size": len(X_test),
        "coefficient": float(model.coef_[0]),
        "intercept": float(model.intercept_),
        "evaluation": [
            {"marketing_spend": float(x), "actual_revenue": float(y_actual), "predicted_revenue": float(y_hat)}
            for x, y_actual, y_hat in zip(X_test["Marketing_Spend"].tolist(), y_test.tolist(), predictions.tolist())
        ],
    }


def predict_revenue(marketing_spend: float) -> dict:
    bundle = get_model_bundle()
    prediction = float(bundle["model"].predict(pd.DataFrame({"Marketing_Spend": [marketing_spend]}))[0])
    coefficient = bundle["coefficient"]
    lift_per_10k = coefficient * 10_000
    return {
        "marketing_spend": float(marketing_spend),
        "predicted_revenue": prediction,
        "model": "Linear Regression",
        "coefficient": coefficient,
        "intercept": bundle["intercept"],
        "explanation": f"For each additional ₹10,000 of marketing spend, the fitted model changes predicted revenue by about ₹{lift_per_10k:,.0f}, holding the model structure constant.",
    }


def metrics() -> dict:
    b = get_model_bundle()
    return {k: v for k, v in b.items() if k != "model"}
