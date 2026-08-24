## Waiting Time Calculation

### Overview

Waiting time measures how long vehicles have been present on a road segment.

The implementation calculates the average waiting time of all vehicles currently on the road.

---

### Formula

For each vehicle:

```text
Waiting Time =
Current Time − Arrival Time
```

Average waiting time:

```text
Average Waiting Time =
Σ(Waiting Time of All Vehicles)
/
Total Number of Vehicles
```

---

### Example

Current simulation time:

```text
Current Time = 120 s
```

Vehicles:

| Vehicle | Arrival Time |
|----------|-------------|
| Car | 50 |
| Truck | 40 |
| Bike | 80 |

Waiting times:

```text
Car   = 120 - 50 = 70 s
Truck = 120 - 40 = 80 s
Bike  = 120 - 80 = 40 s
```

Average:

```text
Average Waiting Time
=
(70 + 80 + 40)
/ 3

= 63.33 s
```

---

### Why Waiting Time Is Important

Waiting time directly reflects the delay experienced by road users.

Higher waiting times indicate poorer traffic conditions and therefore require greater attention from the signal controller.