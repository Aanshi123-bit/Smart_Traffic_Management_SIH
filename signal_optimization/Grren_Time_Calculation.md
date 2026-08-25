# Green Time Calculation

## Objective

The purpose of this module is to calculate the green signal duration based on the priority of a road.

A road with a higher priority should receive more green time, while a road with lower priority should receive less green time.

---

## Why are MIN_GREEN and MAX_GREEN used?

We define two limits:

```python
MIN_GREEN = 10
MAX_GREEN = 60
```

### Minimum Green Time = 10 seconds

We use **10 seconds as the minimum green time** so that a selected road gets enough time for vehicles to start moving through the intersection.

If the green time were too small, the signal could change before vehicles have enough time to pass, resulting in inefficient signal switching.

Therefore:

```text
Minimum Green Time = 10 seconds
```

### Maximum Green Time = 60 seconds

We use **60 seconds as the maximum green time** to prevent one road from keeping the green signal for too long.

If a road remained green for an unlimited amount of time, vehicles waiting on other roads could experience excessive delays.

Therefore:

```text
Maximum Green Time = 60 seconds
```

These values are **design limits chosen for our traffic-management prototype**. In a real traffic system, they could be adjusted using traffic studies, road capacity, intersection geometry, and historical traffic data.

---

## Why is the priority between 0 and 1?

The priority score is normalized to the range:

```text
0 ≤ Priority ≤ 1
```

This makes it easy to map the priority directly between the minimum and maximum green times.

For example:

```text
Priority = 0
```

means minimum priority.

```text
Priority = 1
```

means maximum priority.

---

## How is the Formula Derived?

We want the green time to change **proportionally** with priority.

We know:

```text
Priority = 0  →  Green Time = 10 seconds
Priority = 1  →  Green Time = 60 seconds
```

The total available green-time range is:

```text
MAX_GREEN - MIN_GREEN
= 60 - 10
= 50 seconds
```

The priority determines what fraction of these 50 seconds should be added to the minimum green time.

Therefore:

```text
Additional Time = (MAX_GREEN - MIN_GREEN) × Priority
```

Then we add this additional time to the minimum green time:

```text
Green Time = MIN_GREEN
             + (MAX_GREEN - MIN_GREEN) × Priority
```

So the final formula is:

```text
Green Time = 10 + (60 - 10) × Priority
```

---

## Why does this formula work?

### Case 1: Priority = 0

```text
Green Time = 10 + (60 - 10) × 0
           = 10 seconds
```

The road gets the minimum green time.

### Case 2: Priority = 0.5

```text
Green Time = 10 + (60 - 10) × 0.5
           = 10 + 25
           = 35 seconds
```

The road gets a middle-range green time.

### Case 3: Priority = 1

```text
Green Time = 10 + (60 - 10) × 1
           = 60 seconds
```

The road gets the maximum green time.

---

## Function

```python
def cal_green_time(priority):
    green_time = (
        MIN_GREEN +
        (MAX_GREEN - MIN_GREEN) * priority
    )
    return round(green_time, 2)
```

The `round(green_time, 2)` function keeps the result up to **2 decimal places**.

---

## Example from Our Traffic Data

For North:

```text
Priority = 0.82
```

Using the formula:

```text
Green Time = 10 + (60 - 10) × 0.82
           = 10 + 50 × 0.82
           = 10 + 41
           = 51 seconds
```

Therefore:

```text
North Green Time = 51 seconds
```

---

## Summary

The formula provides a simple linear relationship between traffic priority and green time.

```text
Low Priority  → Shorter Green Time
High Priority → Longer Green Time
```

The approach ensures that:

* Green time never goes below 10 seconds.
* Green time never goes above 60 seconds.
* Higher-priority roads receive more green time.
* The calculation is simple and easy to implement.
* The limits can be changed later based on real traffic data.
