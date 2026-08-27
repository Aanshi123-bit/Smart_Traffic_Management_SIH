# CRUD Operations Module

## Purpose

The `crud.py` file acts as the communication layer between Python and PostgreSQL.

CRUD stands for:
- Create
- Read
- Update
- Delete

In the current MVP, only **Create** and **Read** operations are required.

This module receives outputs from:
- (Traffic Analysis)
- (Signal Optimization)
and stores them in the database.

It also retrieves stored information whenever required by the backend APIs or dashboard.
---

# Workflow

Member 3 Output
        ↓
save_traffic_metrics()
        ↓
traffic_metrics Table


Member 4 Output
        ↓
save_signal_decision()
        ↓
signal_history Table


Backend API
        ↓
get_all_*()

get_latest_*()
        ↓
Frontend Dashboard

---

# Imports

```python
from sqlalchemy.orm import Session

from models import (
    TrafficMetric,
    SignalHistory
)

from database import SessionLocal