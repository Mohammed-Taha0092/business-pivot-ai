from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_prediction():
    r = client.post("/api/prediction/revenue", json={"marketing_spend": 70000})
    assert r.status_code == 200
    assert r.json()["predicted_revenue"] > 0


def test_risk():
    r = client.post("/api/classification/risk", json={
        "sales_revenue": 300000,
        "customer_retention": 70,
        "operating_cost": 150000,
        "marketing_spend": 60000,
    })
    assert r.status_code == 200
    assert r.json()["risk"] in {"Low", "Medium", "High"}
