# models.py

## Purpose

This file defines the database tables used in the Smart Traffic Management System.

The tables are created using SQLAlchemy ORM models.

---

## Tables Defined

### TrafficMetric

Stores traffic analysis results generated after traffic analysis.

Fields:
- id
- timestamp
- road_name
- density
- queue_length_m
- avg_waiting_time_s
- priority_score
- traffic_class

Example:

North Road:

- Density = 0.78
- Queue Length = 52.5 m
- Waiting Time = 48.2 s
- Priority Score = 0.82
- Traffic Class = SEVERE

---

### SignalHistory

Stores signal optimization results generated.

Fields:
- id
- timestamp
- green_road
- green_time
- priority

Example:
- Green Road = North
- Green Time = 51 seconds
- Priority = 0.82
---

## Why This File Is Needed

This file acts as the blueprint of the database.

It defines:

- What tables exist
- What columns exist
- What data types are used

Without this file SQLAlchemy cannot create database tables.