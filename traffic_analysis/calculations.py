from collections import defaultdict

#Assumptions(Minimized)
VEHICLE_WEIGHTS = {
    "bike": 0.5,
    "car": 1.0,
    "auto": 1.2,
    "bus": 3.0,
    "truck": 4.0
}

VEHICLE_LENGTHS = {
    "bike": 2.0,
    "car": 4.5,
    "auto": 3.0,
    "bus": 10.0,
    "truck": 12.0
}


<<<<<<< HEAD
class TrafficAnalyzer:
    def __init__(self, avg_vehicle_spacing = 6):
        self.avg_vehicle_spacing = avg_vehicle_spacing

    # Section 1 : Calculation of Density 
    def calculate_density(self, vehicles, road_length, lane_count):
        weighted_vehicle_count = sum(VEHICLE_WEIGHTS.get(v["vehicle_type"], 1)
            for v in vehicles
        )

        theoretical_capacity = (road_length * lane_count) / self.avg_vehicle_spacing
        if theoretical_capacity == 0:
            return 0

        density = weighted_vehicle_count / theoretical_capacity
        return min(round(density, 3), 1.0)
    
    # Section 2 : Calculation of Queue Length
    def calculate_queue_length(self, vehicles):
        queue_length = 0
        for vehicle in vehicles:
            if vehicle["speed"] < 2:
                queue_length += VEHICLE_LENGTHS.get(vehicle["vehicle_type"],4.5)
        return round(queue_length, 2)

    # Section 3 : Calculation of Waiting Time
    def calculate_waiting_time(self, vehicles, current_time):
        if not vehicles:
            return 0

        waiting_times = []
        for vehicle in vehicles:
            waiting_time = (current_time - vehicle["arrival_time"])
            waiting_times.append(max(waiting_time, 0))

        return round(sum(waiting_times) / len(waiting_times), 2)

    # Section 4 : Calculation of Congestion Score 
    def calculate_congestion_score(self, density, queue_ratio, wait_ratio):
        score = (0.4 * density + 0.3 * queue_ratio + 0.3 * wait_ratio)
        return round(score, 3)

    # Section 5 : Classification of Traffic
    def classify_traffic(self, score):
        if score < 0.25:
            return "LOW"

        elif score < 0.50:
            return "MEDIUM"

        elif score < 0.75:
            return "HIGH"

        else:
            return "SEVERE"

    # Section 6 : Analysis of traffic
    def analyze(self, roads_data, current_time):
        results = {}
        road_waiting_times = {}
        # First pass
        for road_name, road in roads_data.items():
            avg_wait = self.calculate_waiting_time(
                road["vehicles"],
                current_time
            )
            road_waiting_times[road_name] = avg_wait

        max_wait = max(road_waiting_times.values(), default=1)

        # Second pass
        for road_name, road in roads_data.items():
            vehicles = road["vehicles"]
            road_length = road["road_length"]
            lane_count = road["lane_count"]

            density = self.calculate_density(
                vehicles,
                road_length,
                lane_count
            )

            queue_length = self.calculate_queue_length(vehicles)

            avg_wait = road_waiting_times[road_name]

            queue_ratio = (queue_length / road_length) if road_length else 0

            wait_ratio = (avg_wait / max_wait) if max_wait else 0

            congestion_score = (self.calculate_congestion_score(density, queue_ratio,wait_ratio))

            priority_score = congestion_score

            results[road_name] = {

                "vehicle_count":
                    len(vehicles),

                "density":
                    density,

                "queue_length_m":
                    queue_length,

                "avg_waiting_time_s":
                    avg_wait,

                "queue_ratio":
                    round(queue_ratio, 3),

                "wait_ratio":
                    round(wait_ratio, 3),

                "congestion_score":
                    congestion_score,

                "traffic_class":
                    self.classify_traffic(
                        congestion_score
                    ),

                "priority_score":
                    priority_score
            }

        return results

# Format in which inputs must be given 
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
            },

            {
                "vehicle_id": 3,
                "vehicle_type": "bike",
                "position": 160,
                "speed": 8,
                "arrival_time": 80
            }
        ]
    },

    "South": {

        "road_length": 300,
        "lane_count": 2,

        "vehicles": [
            {
                "vehicle_id": 4,
                "vehicle_type": "bus",
                "position": 140,
                "speed": 0,
                "arrival_time": 35
            },
            {
                "vehicle_id": 5,
                "vehicle_type": "truck",
                "position": 100,
                "speed": 1,
                "arrival_time": 40
            },
            {
                "vehicle_id": 6,
                "vehicle_type": "truck",
                "position": 100,
                "speed": 4,
                "arrival_time": 40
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
    analyzer = TrafficAnalyzer()
    analysis_report = analyzer.analyze(
        roads_data,
        current_time=120
    )
=======
# Density Calculation
def calculate_density(vehicle_count, capacity):
    return (vehicle_count/ capacity) * 100


# Traffic Classification
def classify_traffic(density):
    if density < 30:
        return "Low"
    elif density < 70:
        return "Moderate"
    else:
        return "Heavy"

# Please ignore the code given below, it is currently based on some weak assumptions i will modify it later
# Queue Length Calculation
def calculate_queue_length(vehicle_count):
    return round(vehicle_count* 0.3)


# Waiting Time Calculation
def calculate_waiting_time(queue_length):
    return queue_length * 2


# Final Report
print("\n" + "=" * 50)
print("TRAFFIC ANALYSIS REPORT")
print("=" * 50)

for lane, vehicles in traffic_data.items():

    density = calculate_density(vehicles, lane_capacity)
    category = classify_traffic(density)
    queue_length = calculate_queue_length(vehicles)
    waiting_time = calculate_waiting_time(queue_length)

    print(f"\nLane: {lane}")
    print("-" * 30)
    print(f"Vehicle Count   : {vehicles}")
    print(f"Density         : {density:.2f}%")
    print(f"Category        : {category}")
    print(f"Queue Length    : {queue_length} vehicles")
    print(f"Waiting Time    : {waiting_time} seconds")
>>>>>>> 965b34ee205e43366aedaeec609f0cd1779fbd73

    for road, data in analysis_report.items():
        print(f"\n{road}")
        for key, value in data.items():
            print(f"{key}: {value}")