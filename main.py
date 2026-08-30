from traffic_analysis.traffic_analysis import TrafficAnalyzer
from signal_optimization.signal_optimization import decide_signal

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

    "East": {
        "road_length": 300,
        "lane_count": 2,

        "vehicles": [
            {
                "vehicle_id": 3,
                "vehicle_type": "car",
                "position": 100,
                "speed": 0,
                "arrival_time": 80
            }
        ]
    },

    "South": {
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

analyser = TrafficAnalyzer()

analysis_results = analyser.analyze(roads_data, current_time = 120)

signal_results = decide_signal(analysis_results)

print("\n========== TRAFFIC ANALYSIS ==========")

for direction, data in analysis_results.items():
    print(f"\n{direction}")
    print("Vehicle Count:", data["vehicle_count"])
    print("Density:", data["density"])
    print("Queue Length:", data["queue_length_m"])
    print("Waiting Time:", data["avg_waiting_time_s"])
    print("Priority Score:", data["priority_score"])
    print("Traffic Class:", data["traffic_class"])


print("\n========== SIGNAL OPTIMIZATION ==========")

print("Selected Direction:",
      signal_results["selected_direction"])

print("Green Time:",
      signal_results["green_time"],
      "seconds")

print("Selected Priority:",
      signal_results["priority"])

print("\nSignal State:")

for direction, state in signal_results["signal_state"].items():
    print(direction, "->", state) 
