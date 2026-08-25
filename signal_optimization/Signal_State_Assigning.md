# Signal State Assignment

## Objective

After selecting the road with the highest priority, this module assigns the signal state to every direction.

The selected road becomes:

```text
GREEN
```

All other roads become:

```text
RED
```

---

## Why do we need signal states?

The priority calculation tells us **which road should be selected**, but the traffic signal needs an actual state for every direction.

Therefore, we convert the decision into:

```text
Direction → Signal State
```

For example:

```text
North → GREEN
East  → RED
South → RED
West  → RED
```

---

## Signal States Used

For this prototype, we use two states:

```text
GREEN → Vehicles are allowed to move
RED   → Vehicles must wait
```

We are using only these two states in this module because the purpose of this calculation is to demonstrate the **priority-based switching logic**.

A real traffic signal would also include:

```text
YELLOW / AMBER
```

for safe transitions between green and red.

---

## Logic

```python id="v0b1h2"
signal_state = {}

for direction in traffic_data:

    if direction == selected_direction:
        signal_state[direction] = "GREEN"
    else:
        signal_state[direction] = "RED"
```

---

## How the Logic Works

The program checks every direction one by one.

### If the direction is selected:

```python id="frj7f7"
if direction == selected_direction:
```

then:

```python id="v9o3wz"
signal_state[direction] = "GREEN"
```

### Otherwise:

```python id="xq1n4f"
else:
    signal_state[direction] = "RED"
```

---

## Example

Suppose the priority module selected:

```text
selected_direction = North
```

The program checks:

```text
North → Is North selected?
        YES → GREEN

East → Is East selected?
       NO → RED

South → Is South selected?
        NO → RED

West → Is West selected?
       NO → RED
```

Final result:

```text
North → GREEN
East  → RED
South → RED
West  → RED
```

---

## Why do all other directions become RED?

Our current prototype follows the simple assumption:

```text
Only one direction receives GREEN at a time.
```

This avoids conflicting traffic movements in the simplified four-direction model.

In a real intersection, signal phases are more complicated because compatible lanes may sometimes receive green simultaneously.

---

## Output

The module produces:

```python id="b5tqgp"
{
    "North": "GREEN",
    "East": "RED",
    "South": "RED",
    "West": "RED"
}
```

---

## Summary

The process is:

```text
Selected Direction
       ↓
Check Every Direction
       ↓
Selected? ── YES → GREEN
       │
       NO
       ↓
      RED
```

This converts the priority decision into actual signal states.
