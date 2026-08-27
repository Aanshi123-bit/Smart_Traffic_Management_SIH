from sqlalchemy.orm import Session

from models import (
    TrafficMetric,
    SignalHistory
)

from database import SessionLocal

# 1. Data storage from traffic analysis
def save_traffic_metrics(analysis_report):
    db = SessionLocal()
    try: 
        for road_name, data in analysis_report.items():
            traffic_record = TrafficMetric(
                road_name  = road_name,
                density = data["density"],
                queue_length_m = data["queue_length_m"],
                avg_waiting_time_s = data["avg_waiting_time_s"],
                priority_score = data["priority_score"],
                traffic = data["traffic_class"]
            )

            db.commit()
            print("Traffic metrics saved successfully")

    except Exception as e:
        db.rollback()
        print(f"Error saving traffic metrics:{e}")

    finally:
        db.close()


# 2. Data storage from signal optimization
def save_signal_decision(signal_result):
    db: Session = SessionLocal()
    try:
        signal_record = SignalHistory(
            green_road = signal_result["selected_direction"],
            green_time = signal_result["green_time"],
            priority = signal_result["priority"]
        )

        db.add(signal_record)
        db.commit()
        print("Signal decision saved successfully.")

    except Exception as e:
        db.rollback()
        print(f"Error saving signal data: {e}")

    finally:
        db.close()


# 3. Reading traffic data
def get_all_traffic_metrics():
    db: Session = SessionLocal()
    try:
        return db.query(TrafficMetric).all()

    finally:
        db.close()

def get_latest_traffic_metric():
    db: Session = SessionLocal()

    try:
        return(
            db.query(
                TrafficMetric)
            .order_by(
                TrafficMetric.id.desc()
            )
            .first()
        )

    finally:
        db.close()

# 4. Reading signal data
def get_signal_history():
    db: Session = SessionLocal()
    try:
        return db.query(SignalHistory).all()
    finally:
        db.close()

def get_latest_signal():
    db : Session = SessionLocal()
    try:
        return(
            db.query(
                SignalHistory
            )
            .order_by(
                SignalHistory.id.desc()
            )
            .first()
        )
    finally:
        db.close()

    