# database.py

## Purpose

This file establishes the connection between Python and PostgreSQL.

It is responsible for:

- Creating the database engine
- Creating database sessions
- Creating database tables

---

## Components

### DATABASE_URL

Contains PostgreSQL connection information.

Format:

postgresql://username:password@host:port/database_name

Example:

postgresql://postgres:password@localhost:5432/traffic_db

---

### Engine

The engine acts as a communication layer between Python and PostgreSQL.

All database operations are executed through the engine.

---

### SessionLocal

Creates database sessions.

A session is required for:

- Insert operations
- Read operations
- Update operations
- Delete operations

---

### create_tables()

Creates all tables defined inside models.py.

Current Tables:

- traffic_metrics
- signal_history

---

## Workflow

models.py
    ↓

database.py
    ↓

PostgreSQL Tables Created

---

## Future Scope

Additional models can be added without modifying the connection logic.

Examples:

- Vehicle
- Detection
- RoadConfiguration
- EmergencyVehicle
- AnalyticsSummary