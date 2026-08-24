## Traffic Classification

### Overview

Traffic classification converts congestion scores into easy-to-understand traffic categories.

---

### Classification Rules

| Congestion Score | Traffic Class |
|------------------|--------------|
| Score < 0.25 | LOW |
| 0.25 ≤ Score < 0.50 | MEDIUM |
| 0.50 ≤ Score < 0.75 | HIGH |
| Score ≥ 0.75 | SEVERE |

---

### Example

```text
Congestion Score = 0.276
```

```text
Traffic Class = MEDIUM
```

---

### Why Traffic Classification Is Important

Traffic classes are easier for operators and dashboards to interpret than raw numerical values.

They also simplify decision-making for adaptive signal systems.