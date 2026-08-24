## Queue Length Calculation

### Overview

Queue length represents the total road space occupied by vehicles that are waiting or moving very slowly due to traffic congestion.

Unlike vehicle count, queue length considers the actual physical size of vehicles, providing a more realistic estimate of road occupancy.

---

### Vehicle Length Assumptions

The following average vehicle lengths are used:

| Vehicle Type | Length (m) |
|--------------|------------|
| Bike | 2.0 |
| Car | 4.5 |
| Auto | 3.0 |
| Bus | 10.0 |
| Truck | 12.0 |

### Why These Values?

These values represent typical real-world vehicle dimensions:

- Bike = 2 m
- Auto = 3 m
- Car = 4.5 m
- Bus = 10 m
- Truck = 12 m

The objective is to estimate how much road space is occupied by queued vehicles.

---

### Queue Detection Rule

A vehicle is considered part of the queue if:

```text
Speed < 2 m/s
```

### Why 2 m/s?

```text
2 m/s = 7.2 km/h
```

Vehicles below this speed are generally:

- Waiting at a signal
- Crawling through congestion
- Experiencing significant delay

Therefore, they are treated as queued vehicles.

---

### Formula

```text
Queue Length =
Σ(Vehicle Length)
```

for all vehicles satisfying:

```text
Vehicle Speed < 2 m/s
```

---

### Example

Vehicles on road:

| Vehicle | Speed (m/s) |
|----------|------------|
| Car | 0 |
| Truck | 1 |
| Bike | 8 |

Only the Car and Truck are queued.

```text
Queue Length
= 4.5 + 12
= 16.5 m
```

---

### Why Queue Length Is Important

Queue length measures the physical buildup of traffic and helps identify roads where vehicles are accumulating near intersections.