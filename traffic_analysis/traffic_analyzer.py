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


class TrafficAnalyzer:
    def __init__(self, avg_vehicle_spacing=6):
        self.avg_vehicle_spacing = avg_vehicle_spacing

    # Section 1 : Density Calculation
    def calculate_density(self, vehicles, road_length, lane_count):
        weighted_count = sum(
            VEHICLE_WEIGHTS.get(
                vehicle.get("vehicle_type"),
                1.0
            )
            for vehicle in vehicles
        )
        theoretical_capacity = (
            road_length * lane_count
        ) / self.avg_vehicle_spacing
        if theoretical_capacity <= 0:
            return 0
        density = weighted_count / theoretical_capacity
        return min(round(density, 3), 1.0)
        
    # Section 2 : Queue Length Calculation
    def calculate_queue_length(self, vehicles):
        queue_length = 0
        for vehicle in vehicles:
            if vehicle.get("speed", 0) < 2:
                queue_length += VEHICLE_LENGTHS.get(
                    vehicle.get("vehicle_type"),
                    4.5
                )
        return round(queue_length, 2)

    # Section 3 : Waiting Time Calculation
    def calculate_waiting_time(
        self,
        vehicles,
        current_time
    ):
        if not vehicles:
            return 0
        waiting_times = []
        for vehicle in vehicles:
            arrival_time = vehicle.get(
                "arrival_time",
                current_time
            )
            waiting_times.append(
                max(current_time - arrival_time, 0)
            )
        return round(
            sum(waiting_times) /
            len(waiting_times),
            2
        )
        
    # Section 4 : Congestion Score Calculation
    def calculate_congestion_score(
        self,
        density,
        queue_ratio,
        wait_ratio
    ):
        score = (
            0.4 * density +
            0.3 * queue_ratio +
            0.3 * wait_ratio
        )
        return round(score, 3)

    # Section 5 : Traffic Calculation
    def classify_traffic(self, score):

        if score < 0.25:
            return "LOW"

        elif score < 0.50:
            return "MEDIUM"

        elif score < 0.75:
            return "HIGH"

        return "SEVERE"

    def analyze(
        self,
        roads_data,
        current_time
    ):

        results = {}
        road_waiting_times = {}

        for road_name, road in roads_data.items():

            road_waiting_times[road_name] = (
                self.calculate_waiting_time(
                    road.get("vehicles", []),
                    current_time
                )
            )

        max_wait = max(
            road_waiting_times.values(),
            default=0
        )

        for road_name, road in roads_data.items():

            vehicles = road.get(
                "vehicles",
                []
            )

            road_length = road.get(
                "road_length",
                0
            )

            lane_count = road.get(
                "lane_count",
                1
            )

            density = self.calculate_density(
                vehicles,
                road_length,
                lane_count
            )

            queue_length = (
                self.calculate_queue_length(
                    vehicles
                )
            )

            avg_wait = road_waiting_times[
                road_name
            ]

            queue_ratio = min(
                (
                    queue_length /
                    road_length
                ) if road_length else 0,
                1.0
            )

            wait_ratio = (
                avg_wait / max_wait
            ) if max_wait else 0

            priority_score = (
                self.calculate_congestion_score(
                    density,
                    queue_ratio,
                    wait_ratio
                )
            )

            results[road_name] = {
                
                "vehicle_count":
                    len(vehicles),
    
                "priority_score":
                    priority_score,

                "traffic_class":
                    self.classify_traffic(
                        priority_score
                    ),

                "density":
                    density,

                "queue_length_m":
                    queue_length,

                "avg_waiting_time_s":
                    avg_wait
            }

        return results
