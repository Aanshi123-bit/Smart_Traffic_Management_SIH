### Waiting Time Calculation

The waiting time metric measures how long vehicles have been present on a road segment. It is calculated as the average waiting time of all vehicles currently on that road.

#### Formula

```text
Waiting Time = Current Time - Arrival Time
```

#### Average Waiting Time

```text
Average Waiting Time =
Σ(Waiting Time of Each Vehicle) / Total Number of Vehicles
```

where:

- **Current Time** = Current simulation timestamp
- **Arrival Time** = Time when the vehicle entered the road segment

Negative values are not allowed and are treated as zero.

#### Example

Suppose the current simulation time is:

```text
Current Time = 100 s
```

Vehicle data:

| Vehicle | Arrival Time (s) |
|----------|------------------|
| Bike | 80 |
| Car | 90 |
| Bus | 70 |

Individual waiting times:

```text
Bike = 100 - 80 = 20 s
Car  = 100 - 90 = 10 s
Bus  = 100 - 70 = 30 s
```

Average waiting time:

```text
(20 + 10 + 30) / 3
= 20 s
```

#### Purpose

Average waiting time is an important indicator of traffic congestion and driver delay. A higher waiting time suggests that vehicles are spending longer periods on the road due to congestion or signal delays. This metric is used along with density and queue length to estimate congestion levels and support adaptive traffic signal decision-making.