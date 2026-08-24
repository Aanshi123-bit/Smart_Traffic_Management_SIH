### Congestion Score Calculation

The congestion score combines multiple traffic indicators into a single value representing the overall congestion level of a road.

The score is computed using a weighted combination of:

- **Traffic Density** (40%)
- **Queue Length Ratio** (30%)
- **Waiting Time Ratio** (30%)

#### Formula

```text
Congestion Score =
(0.4 × Density)
+ (0.3 × Queue Ratio)
+ (0.3 × Waiting Time Ratio)
```

#### Parameters

- **Density**: Represents how occupied the road is relative to its theoretical capacity.
- **Queue Ratio**: Normalized queue length calculated as:

```text
Queue Ratio = Queue Length / Maximum Queue Length
```

- **Waiting Time Ratio**: Normalized average waiting time calculated as:

```text
Waiting Time Ratio = Average Waiting Time / Maximum Waiting Time
```

All input values are normalized between **0 and 1**.

#### Weight Distribution

| Metric | Weight |
|----------|----------|
| Density | 0.4 |
| Queue Ratio | 0.3 |
| Waiting Time Ratio | 0.3 |

Density is given the highest weight because it directly reflects road occupancy, while queue length and waiting time provide additional information about traffic buildup and delays.

#### Example

Suppose:

```text
Density = 0.80
Queue Ratio = 0.60
Waiting Time Ratio = 0.50
```

Then:

```text
Congestion Score =
(0.4 × 0.80)
+ (0.3 × 0.60)
+ (0.3 × 0.50)

= 0.32 + 0.18 + 0.15
= 0.65
```

#### Interpretation

| Congestion Score | Traffic Condition |
|------------------|------------------|
| 0.00 – 0.30 | Low Congestion |
| 0.31 – 0.70 | Moderate Congestion |
| 0.71 – 1.00 | Heavy Congestion |

#### Purpose

The congestion score provides a unified measure of traffic conditions by combining road occupancy, queue buildup, and vehicle delays. This metric is used for traffic classification, analytics, and adaptive signal timing decisions within the Smart Traffic Management System.