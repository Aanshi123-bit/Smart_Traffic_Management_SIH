## Congestion Score Calculation

### Overview

Traffic congestion cannot be accurately represented by a single metric.

The congestion score combines density, queue buildup, and vehicle delay into one unified indicator.

---

### Formula

```text
Congestion Score

=
(0.4 × Density)

+ (0.3 × Queue Ratio)

+ (0.3 × Wait Ratio)
```

---

### Weight Distribution

| Metric | Weight |
|----------|---------|
| Density | 0.4 |
| Queue Ratio | 0.3 |
| Wait Ratio | 0.3 |

### Why These Weights?

Density is given the highest weight because it directly measures road occupancy.

Queue ratio and wait ratio provide additional information regarding traffic buildup and delay.

---

### Example

```text
Density = 0.055

Queue Ratio = 0.055

Wait Ratio = 0.792
```

```text
Congestion Score

=
(0.4 × 0.055)

+ (0.3 × 0.055)

+ (0.3 × 0.792)

=
0.276
```

---

### Why Congestion Score Is Important

It provides a single value that summarizes overall traffic conditions and can be directly used for signal optimization.