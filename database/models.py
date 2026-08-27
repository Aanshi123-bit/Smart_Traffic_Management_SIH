from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime
)

from sqlalchemy.orm import declarative_base
from datetime import datetime

Base = declarative_base()

# Stores Traffic Metrics for each road at a given timestamp
class TrafficMetric(Base):

    __tablename__ = "traffic_metrics"

    id = Column(
        Integer,
        primary_key = True,
        index = True
    )

    timestamp = Column(
        DateTime,
        default = datetime.utcnow
    )

    road_name = Column(
        String,
        nullable = False
    )

    vehicle_count = Column(
        Integer,
        default = 0
    )
    density = Column(
        Float,
        nullable = False
    )

    queue_length_m = Column(
        Float,
        nullable = False
    )

    avg_waiting_time_s = Column(
        Float,
        nullable = False
    )

    priority_score = Column(
        Float,
        nullable = False
    )

    traffic_class = Column(
        String,
        nullable = False
    )


# Stores Signal History for each green light event
class SignalHistory(Base):

    __tablename__ = "signal_history"

    id = Column(
        Integer,
        primary_key = True,
        index = True
    )

    timestamp = Column(
        DateTime,
        default = datetime.utcnow
    )

    green_road = Column(
        String,
        nullable = False
    )

    green_time = Column(
        Float,
        nullable = False
    )

    priority = Column(
        Float,
        nullable = False
    )
