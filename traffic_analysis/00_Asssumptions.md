## Assumption 1: Vehicle Weights

### Purpose

Different vehicle types do not contribute equally to traffic congestion. Larger vehicles occupy more road space and have a greater impact on traffic flow than smaller vehicles. To account for this difference, each vehicle type is assigned a weight representing its relative impact on congestion.

### Assumed Vehicle Weights

| Vehicle Type | Weight |
|--------------|---------|
| Bike | 0.5 |
| Car | 1.0 |
| Auto | 1.2 |
| Bus | 3.0 |
| Truck | 4.0 |

### Why These Values?

- **Car (1.0)** is used as the baseline reference vehicle.
- **Bike (0.5)** occupies less road space and is more maneuverable, so its impact is assumed to be approximately half that of a car.
- **Auto (1.2)** is slightly larger than a car and typically moves less efficiently in traffic.
- **Bus (3.0)** occupies significantly more space and influences surrounding traffic flow.
- **Truck (4.0)** is the largest vehicle category considered and therefore has the highest congestion impact.

### Why Is This Assumption Needed?

Without weighting, ten bikes and ten trucks would contribute equally to density calculations despite having very different effects on traffic conditions. Vehicle weights provide a more realistic measure of traffic load.

---

## Assumption 2: Vehicle Lengths

### Purpose

Queue length should represent the actual road space occupied by waiting vehicles rather than simply counting the number of vehicles.

### Assumed Vehicle Lengths

| Vehicle Type | Length (m) |
|--------------|------------|
| Bike | 2.0 |
| Car | 4.5 |
| Auto | 3.0 |
| Bus | 10.0 |
| Truck | 12.0 |

### Why These Values?

These values are based on commonly observed vehicle dimensions:

- **Bike:** Approximately 2 meters
- **Auto:** Approximately 3 meters
- **Car:** Approximately 4.5 meters
- **Bus:** Approximately 10 meters
- **Truck:** Approximately 12 meters

### Why Is This Assumption Needed?

Vehicle count alone cannot accurately estimate queue size.

Example:

```text
10 Bikes  = 20 m queue
10 Trucks = 120 m queue
```

Although both queues contain ten vehicles, the truck queue occupies much more road space. Using vehicle lengths provides a more realistic estimate of congestion.

---

## Assumption 3: Average Vehicle Spacing

### Purpose

Traffic density requires an estimate of how many vehicles can theoretically fit on a road segment.

### Assumed Value

```text
Average Vehicle Spacing = 6 m
```

### Why This Value?

A typical vehicle occupies approximately:

```text
Vehicle Length + Safety Gap
```

For urban traffic:

```text
Average Vehicle Length ≈ 4–5 m
Safety Gap ≈ 1–2 m
```

Therefore:

```text
Average Vehicle Spacing ≈ 6 m
```

### Why Is This Assumption Needed?

Theoretical road capacity is calculated using:

```text
Theoretical Capacity =
(Road Length × Lane Count)
/ Average Vehicle Spacing
```

Without an estimate of average spacing, road capacity and density cannot be calculated.

---

## Assumption 4: Queue Detection Threshold

### Purpose

The queue length calculation requires a rule to determine whether a vehicle is considered part of a traffic queue.

### Assumed Value

```text
Vehicle Speed < 2 m/s
```

### Why This Value?

```text
2 m/s ≈ 7.2 km/h
```

Vehicles moving below this speed are typically:

- Waiting at a signal
- Crawling through congestion
- Experiencing significant delay

### Why Is This Assumption Needed?

Without a threshold, every vehicle on the road would be included in the queue length calculation, including vehicles moving normally. This threshold ensures that only delayed vehicles contribute to queue measurements.

---

## Assumption 5: Congestion Score Weights

### Purpose

Traffic congestion depends on multiple factors and cannot be accurately represented using a single metric.

### Assumed Formula

```text
Congestion Score =
(0.4 × Density)
+ (0.3 × Queue Ratio)
+ (0.3 × Waiting Time Ratio)
```

### Weight Distribution

| Metric | Weight |
|----------|----------|
| Density | 0.4 |
| Queue Ratio | 0.3 |
| Waiting Time Ratio | 0.3 |

### Why These Values?

- **Density (40%)** directly measures road occupancy and therefore receives the highest importance.
- **Queue Ratio (30%)** measures physical traffic buildup.
- **Waiting Time Ratio (30%)** measures delay experienced by road users.

### Why Is This Assumption Needed?

Using multiple metrics provides a more balanced assessment of traffic conditions than relying on any single indicator.

---

## Assumption 6: Traffic Classification Thresholds

### Purpose

Continuous congestion scores are difficult to interpret. Traffic classes provide a simpler representation of road conditions.

### Assumed Thresholds

| Congestion Score | Traffic Class |
|------------------|--------------|
| 0.00 – 0.24 | LOW |
| 0.25 – 0.49 | MEDIUM |
| 0.50 – 0.74 | HIGH |
| 0.75 – 1.00 | SEVERE |

### Why These Values?

The congestion score range (0–1) is divided into four equal intervals representing increasing levels of congestion severity.

### Why Is This Assumption Needed?

Traffic classes make it easier for:
- Signal optimization algorithms
- Dashboard visualizations
- Traffic monitoring systems

to interpret congestion levels and make decisions quickly.