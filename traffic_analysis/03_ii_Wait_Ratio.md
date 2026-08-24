## Wait Ratio Calculation

### Overview

Wait ratio normalizes the average waiting time of a road relative to the road experiencing the highest delay.

This allows waiting times from different roads to be compared on a common scale.

---

### Formula

```text
Wait Ratio = Average Waiting Time / Maximum Waiting Time Among All Roads
```

---

### Example

Road waiting times:

| Road | Average Waiting Time |
|--------|---------------------|
| North | 63.33 s |
| South | 80.00 s |
| East | 0 s |
| West | 0 s |

Maximum waiting time:

```text
80 s
```

For North road:

```text
Wait Ratio
=
63.33 / 80

= 0.792
```

---

### Why Wait Ratio Is Important

Normalization ensures that roads with the highest delays receive greater priority during congestion analysis.