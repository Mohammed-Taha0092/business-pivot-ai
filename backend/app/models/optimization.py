import math
import random

from .regression import predict_revenue
from ..data import load_data


def objective(marketing: int, retention: int, operations: int, baseline_retention: float) -> float:
    predicted_revenue = predict_revenue(marketing)["predicted_revenue"]
    retention_score = min(100.0, baseline_retention + (retention / 10000.0) * 1.5)
    operational_efficiency = max(0.0, 100.0 - (operations / 10000.0) * 0.7)
    return (
        0.55 * (predicted_revenue / 100000.0)
        + 0.30 * (retention_score / 100.0)
        + 0.15 * (operational_efficiency / 100.0)
    )


def optimize_budget(total_budget: int, iterations: int = 2500) -> dict:
    df = load_data()
    baseline_retention = float(df["Customer_Retention"].mean())
    rng = random.Random(42)

    def random_allocation():
        marketing = rng.randrange(5000, total_budget - 9999, 1000)
        remaining = total_budget - marketing
        retention = rng.randrange(5000, remaining - 4999, 1000)
        operations = total_budget - marketing - retention
        return [marketing, retention, operations]

    current = random_allocation()
    current_score = objective(*current, baseline_retention)
    initial = current[:]
    initial_score = current_score
    best = current[:]
    best_score = current_score
    temperature = max(1.0, total_budget / 10000)

    for _ in range(iterations):
        index = rng.randrange(3)
        shift = rng.choice([-5000, -3000, -2000, 2000, 3000, 5000])
        candidate = current[:]
        candidate[index] += shift
        j = (index + 1) % 3
        candidate[j] -= shift
        if min(candidate) < 5000 or sum(candidate) != total_budget:
            temperature *= 0.995
            continue
        score = objective(*candidate, baseline_retention)
        delta = score - current_score
        acceptance = math.exp(delta / max(temperature, 0.001)) if delta < 0 else 1.0
        if delta >= 0 or rng.random() < acceptance:
            current, current_score = candidate, score
            if score > best_score:
                best, best_score = candidate[:], score
        temperature *= 0.995

    return {
        "total_budget": total_budget,
        "allocation": {
            "marketing": best[0],
            "retention": best[1],
            "operations": best[2],
        },
        "objective_score": round(best_score, 4),
        "initial_objective_score": round(initial_score, 4),
        "improvement": round(best_score - initial_score, 4),
        "initial_allocation": {
            "marketing": initial[0],
            "retention": initial[1],
            "operations": initial[2],
        },
        "baseline_retention": round(baseline_retention, 2),
        "method": "Simulated Annealing",
        "note": "Optimization uses a transparent project-level simulation objective combining predicted revenue, retention effect, and operational efficiency.",
    }
