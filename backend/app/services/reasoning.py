def forward_chain(facts: dict) -> dict:
    derived = []
    rules = []

    revenue_growth = facts.get("revenue_growth", 0)
    retention = facts.get("customer_retention", 0)
    marketing_ratio = facts.get("marketing_ratio", 0)
    cost_ratio = facts.get("operating_cost_ratio", 0)

    if revenue_growth < 0 and retention < 60:
        rules.append("R1")
        derived.append("Customer Retention Problem")
    if marketing_ratio > 20 and revenue_growth < 5:
        rules.append("R2")
        derived.append("Marketing Efficiency Problem")
    if cost_ratio > 60 and revenue_growth < 5:
        rules.append("R3")
        derived.append("Operating Cost Pressure")
    if revenue_growth >= 10 and retention >= 75:
        rules.append("R4")
        derived.append("Healthy Growth Condition")
    if not derived:
        derived.append("No high-priority rule was triggered from the supplied facts.")

    return {"facts": facts, "rules_triggered": rules, "conclusions": derived}
