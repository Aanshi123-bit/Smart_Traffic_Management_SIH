# Complete Signal Decision Module

## Objective

The `decide_signal()` function combines the priority-based decision, green-time calculation, and signal-state assignment into one complete signal-control process.

---

## Overall Process

```text
Traffic Data
     ↓
Extract Priority Scores
     ↓
Find Highest Priority Road
     ↓
Get Selected Priority
     ↓
Calculate Green Time
     ↓
Assign Signal States
     ↓
Return Final Decision
```

---

## Function

```python id="8pxy6q"
def decide_signal(traffic_data):
```

The function receives traffic information for all four directions.

Each direction contains:

```text
Priority Score
Traffic Class
Density
Queue Length
Waiting Time
```

For this function, the main value currently used for decision-making is:

```text
priority_score
```

---

## Step 1: Find the Selected Direction

The function extracts all priority scores and finds the highest one.

Example:

```text
North → 0.82
East  → 0.35
South → 0.55
West  → 0.15
```

Therefore:

```text
Selected Direction = North
```

---

## Step 2: Calculate Green Time

The selected priority is passed to:

```python id="n2y4yd"
cal_green_time(selected_priority)
```

For North:

```text
Priority = 0.82
```

Using:

```text
Green Time = 10 + (60 - 10) × Priority
```

we get:

```text
Green Time = 51 seconds
```

---

## Step 3: Assign Signal States

The selected direction becomes GREEN.

All other directions become RED.

```text
North → GREEN
East  → RED
South → RED
West  → RED
```

---

## Step 4: Return the Final Result

The function returns:

```python id="3zqj0m"
return {
    "selected_direction": selected_direction,
    "green_time": green_time,
    "signal_state": signal_state,
    "priority": selected_priority
}
```

For our example:

```text
Selected Direction : North
Priority           : 0.82
Green Time         : 51 seconds

Signal State:
North → GREEN
East  → RED
South → RED
West  → RED
```

---

## Why combine these calculations?

Separating the calculations into functions makes the system easier to understand and modify.

For example:

```text
cal_green_time()
        ↓
Calculates duration

decide_signal()
        ↓
Makes the complete decision
```

Later, we can modify the green-time formula without changing the signal-selection logic.

---

## Advantages

* Simple and easy to understand
* Priority-based decision making
* Dynamic green-time allocation
* Modular design
* Easy to test
* Can be extended with real-time traffic data

---

## Future Improvements

The current prototype can later be improved by adding:

1. Yellow/amber transition time
2. Minimum waiting-time constraints
3. Emergency vehicle priority
4. Fairness so one road cannot wait indefinitely
5. Real-time traffic sensor data
6. Traffic simulation
7. More advanced optimization algorithms

---

## Final System Logic

```text
        Traffic Data
             ↓
     Priority Calculation
             ↓
    Highest Priority Road
             ↓
      Green Time Formula
             ↓
      Signal State Update
             ↓
       Final Signal Decision
```

For the current input:

```text
North Priority = 0.82
```

is the highest, so:

```text
North → GREEN for 51 seconds
Others → RED
```
