# Priority-Based Signal Decision

## Objective

The purpose of this module is to select the road that currently has the highest traffic priority.

The selected road will receive the green signal, while the other roads will wait.

---

## Why do we use Priority Score?

Traffic conditions are different on every road.

For example, one road may have:

* More vehicles
* A longer queue
* Higher waiting time
* Higher traffic density

Therefore, we combine these traffic conditions into a single **priority score**.

The priority score allows the signal controller to compare all roads using one value.

The score is normalized between:

```text
0 ≤ Priority Score ≤ 1
```

where:

```text
0 → Very low priority
1 → Very high priority
```

---

## Input

For our example:

```text
North → 0.82
East  → 0.35
South → 0.55
West  → 0.15
```

These values represent the calculated priority of each direction.

---

## Step 1: Store Priority Scores

```python id="4h4xsm"
priorities = {}

for direction, data in traffic_data.items():
    priorities[direction] = data["priority_score"]
```

This creates a separate dictionary containing only the priority scores.

The resulting dictionary is:

```text id="1q5u3k"
{
    "North": 0.82,
    "East": 0.35,
    "South": 0.55,
    "West": 0.15
}
```

### Why do we create a separate dictionary?

The decision-making step only needs the priority scores.

Instead of repeatedly accessing the complete traffic data, we extract the required information and create:

```text
Direction → Priority
```

This makes the selection logic simpler.

---

## Step 2: Find the Highest Priority

```python id="yt2v9c"
selected_direction = max(
    priorities,
    key=priorities.get
)
```

### How does this work?

`max()` finds the largest value.

But our dictionary contains:

```text
Direction → Priority
```

We want the direction whose **priority value** is maximum.

Therefore:

```python id="x1jvku"
key=priorities.get
```

tells Python to compare the dictionary values instead of comparing the direction names.

The priorities are:

```text
North → 0.82
East  → 0.35
South → 0.55
West  → 0.15
```

The largest value is:

```text
0.82
```

Therefore:

```text
selected_direction = North
```

---

## Why do we select only the highest-priority road?

At an intersection, multiple roads may have traffic at the same time.

The controller needs a rule to decide **which road should receive the next green signal**.

For this prototype, we use:

```text
Highest Priority → Green Signal
```

This is a simple priority-based decision rule.

It can later be improved using additional rules such as:

* Maximum waiting time
* Emergency vehicle priority
* Fairness between roads
* Minimum/maximum green duration
* Pedestrian crossing requirements

---

## Step 3: Get the Selected Priority

```python id="zq9r3b"
selected_priority = priorities[selected_direction]
```

Since:

```text
selected_direction = North
```

we get:

```text
selected_priority = 0.82
```

This value is then passed to the green-time calculation module.

---

## Example

Input:

```text
North → 0.82
East  → 0.35
South → 0.55
West  → 0.15
```

Decision:

```text
Highest Priority = North
```

Output:

```text
Selected Direction = North
Selected Priority  = 0.82
```

---

## Summary

The decision process is:

```text
Traffic Data
     ↓
Extract Priority Scores
     ↓
Compare Priority Scores
     ↓
Find Maximum Priority
     ↓
Select Corresponding Road
```

For our example:

```text
North → 0.82 → SELECTED
South → 0.55
East  → 0.35
West  → 0.15
```

Therefore, **North receives the next green signal**.
