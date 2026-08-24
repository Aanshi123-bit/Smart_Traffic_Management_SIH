# Density Calculation
## Overview

Traffic density represents how occupied a road segment is compared to its theoretical capacity.

Instead of simply counting vehicles, the system uses **weighted vehicle counts** to account for the fact that different vehicle types have different impacts on traffic flow and road occupancy.

The density value is normalized between **0 and 1**, where:

| Density | Interpretation |
|----------|---------------|
| 0.0 | Empty Road |
| 0.5 | Half Occupied |
| 1.0 | Fully Occupied |

---

## Vehicle Weight Assumptions

The following weights are used:

| Vehicle Type | Weight |
|--------------|---------|
| Bike | 0.5 |
| Car | 1.0 |
| Auto | 1.2 |
| Bus | 3.0 |
| Truck | 4.0 |

### Why These Values?

A car is treated as the baseline vehicle with a weight of **1.0**.

Smaller vehicles such as bikes occupy less space and generally affect traffic flow less, so they receive a lower weight.

Larger vehicles such as buses and trucks occupy significantly more road space and influence traffic movement more strongly, so they receive higher weights.

---

## Step 1: Calculate Weighted Vehicle Count

The weighted vehicle count is calculated as:

```text
Weighted Vehicle Count =
Σ(Vehicle Weight)
```

Example:

| Vehicle Type | Weight |
|--------------|---------|
| Car | 1.0 |
| Truck | 4.0 |
| Bike | 0.5 |

```text
Weighted Vehicle Count
= 1.0 + 4.0 + 0.5
= 5.5
```

Although there are only three vehicles, their combined traffic impact is equivalent to **5.5 weighted units**.

---

## Step 2: Estimate Theoretical Road Capacity

The system assumes:

```text
Average Vehicle Spacing = 6 m
```

### Why 6 m?

An average vehicle occupies approximately:

```text
Vehicle Length + Safety Gap
```

Typical urban traffic conditions result in an approximate spacing of 6 meters between vehicles.

Theoretical capacity is calculated using:

```text
Theoretical Capacity =
(Road Length × Lane Count)
/ Average Vehicle Spacing
```

Example:

```text
Road Length = 300 m
Lane Count = 2
Average Vehicle Spacing = 6 m
```

```text
Theoretical Capacity
= (300 × 2) / 6
= 100 vehicles
```

This means approximately 100 average vehicles can theoretically fit on the road segment.

---

## Step 3: Calculate Density

Density is calculated as:

```text
Density =
Weighted Vehicle Count
/
Theoretical Capacity
```

Example:

```text
Weighted Vehicle Count = 55
Theoretical Capacity = 100
```

```text
Density
= 55 / 100
= 0.55
```

---

## Step 4: Normalize Density

The implementation limits density to a maximum value of:

```text
1.0
```

This prevents unrealistic values when the weighted vehicle count exceeds the estimated capacity.

```python
return min(round(density, 3), 1.0)
```

Example:

```text
Calculated Density = 1.23
Final Density = 1.00
```

---

## Final Formula

```text
Density =
Σ(Vehicle Weights)
/
[(Road Length × Lane Count)
/ Average Vehicle Spacing]
```

where:

```text
Average Vehicle Spacing = 6 m
```

---

## Why Density Is Important

Density directly measures road occupancy and is one of the primary indicators used for:

- Congestion estimation
- Traffic condition analysis
- Adaptive signal timing
- Priority score generation

A higher density generally indicates a more congested road segment and therefore a higher need for signal priority.