## Priority Score Calculation

### Overview

The priority score determines the importance of a road during signal allocation.

In the current implementation:

```text
Priority Score = Congestion Score
```

---

### Formula

```text
Priority Score =
Congestion Score
```

---

### Example

```text
Congestion Score = 0.276
```

```text
Priority Score = 0.276
```

---

### Why Priority Score Is Important

The Signal Optimization Module uses this value to decide which road should receive higher priority when allocating green signal time.

Roads with higher priority scores are considered more congested and therefore receive greater attention from the traffic controller.