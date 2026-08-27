from database import create_tables

from crud import (
    save_traffic_metrics,
    save_signal_decision,
    get_all_traffic_metrics,
    get_signal_history
)
from traffic_analysis.traffic_analysis import TrafficAnalyzer
from signal_optimization.signal_optimization import decide_signal

# Sample roads_data
# Later this will come from Member 2 simulation
roads_data = {

    "North": {
        "road_length": 300,
        "lane_count": 2,
        "vehicles": [
            {
                "vehicle_id": 1,
                "vehicle_type": "car",
                "position": 120,
                "speed": 0,
                "arrival_time": 50
            },
            {
                "vehicle_id": 2,
                "vehicle_type": "truck",
                "position": 100,
                "speed": 1,
                "arrival_time": 40
            }
        ]
    },

    "South": {
        "road_length": 300,
        "lane_count": 2,
        "vehicles": [
            {
                "vehicle_id": 3,
                "vehicle_type": "bus",
                "position": 140,
                "speed": 0,
                "arrival_time": 35
            }
        ]
    },

    "East": {
        "road_length": 300,
        "lane_count": 2,
        "vehicles": []
    },

    "West": {
        "road_length": 300,
        "lane_count": 2,
        "vehicles": []
    }
}


if __name__ == "__main__":

    print("\nCreating Tables...")
    create_tables()

    # MEMBER 3 - Traffic Analysis
    analyzer = TrafficAnalyzer()

    analysis_report = analyzer.analyze(
        roads_data,
        current_time=120
    )

    print("\nTraffic analysis output")
    print("-" * 40)

    for road, data in analysis_report.items():
        print(f"\n{road}")
        for key, value in data.items():
            print(f"{key}: {value}")

    # Save Member 3 output
    save_traffic_metrics(
        analysis_report
    )

    print("\nTraffic metrics stored successfully.")

   
    # MEMBER 4 - Signal Optimization

    signal_result = decide_signal(
        analysis_report
    )

    print("\nSignal optimization output")
    print("-" * 40)

    for key, value in signal_result.items():
        print(f"{key}: {value}")

    # Save Member 4 output
    save_signal_decision(
        signal_result
    )

    print("\nSignal decision stored successfully.")

    # DATABASE VERIFICATION
    print("\nTRAFFIC METRICS TABLE")
    print("-" * 40)

    traffic_records = get_all_traffic_metrics()

    for record in traffic_records:

        print(
            f"\nRoad: {record.road_name}"
        )

        print(
            f"Vehicle Count: {record.vehicle_count}"
        )

        print(
            f"Density: {record.density}"
        )

        print(
            f"Queue Length: {record.queue_length_m}"
        )

        print(
            f"Waiting Time: {record.avg_waiting_time_s}"
        )

        print(
            f"Priority Score: {record.priority_score}"
        )

        print(
            f"Traffic Class: {record.traffic_class}"
        )

    print("\nSIGNAL HISTORY TABLE")
    print("-" * 40)

    signal_records = get_signal_history()

    for signal in signal_records:

        print(
            f"\nGreen Road: {signal.green_road}"
        )

        print(
            f"Green Time: {signal.green_time}"
        )

        print(
            f"Priority: {signal.priority}"
        )

    print("\nDatabase test completed successfully.")