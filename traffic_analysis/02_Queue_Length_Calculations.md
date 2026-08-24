### Queue Length Calculation

The queue length represents the total road space occupied by vehicles that are effectively waiting in traffic.

A vehicle is considered part of the queue if its speed is less than **2 m/s**, indicating that it is either stationary or moving very slowly.

#### Formula

```text
Queue Length = Σ(Vehicle Length)
```

for all vehicles satisfying:

```text
Vehicle Speed < 2 m/s
```

#### Vehicle Lengths Used

| Vehicle Type | Length (m) |
|-------------|------------|
| Bike | 2.0 |
| Auto | 3.0 |
| Car | 4.5 |
| Bus | 10.0 |
| Truck | 12.0 |

#### Example

Suppose the following vehicles are present:

| Vehicle Type | Speed (m/s) |
|-------------|-------------|
| Bike | 1.2 |
| Car | 0.5 |
| Bus | 8.0 |
| Truck | 1.0 |

Only the Bike, Car, and Truck are considered queued because their speeds are below 2 m/s.

```text
Queue Length =
2.0 + 4.5 + 12.0
= 18.5 m
```

#### Purpose

Queue length provides a direct measure of road occupancy caused by waiting vehicles. Unlike vehicle count, it accounts for the physical space occupied by different vehicle types, making congestion estimation more realistic. This metric is later used in congestion scoring, traffic classification, and adaptive signal timing decisions.