# Signal optimization
MIN_GREEN = 10
MAX_GREEN = 60

# Green Time Calculation
def cal_green_time(priority):
    green_time = (
        MIN_GREEN +
        (MAX_GREEN - MIN_GREEN) * priority
    )
    return round(green_time, 2)


# Signal Decision Logic
def decide_signal(traffic_data):
    priorities = {}
    for direction, data in traffic_data.items():
        priorities[direction] = data["priority_score"]

    # Road with highest priority
    selected_direction = max(
        priorities,
        key=priorities.get
    )

    selected_priority = priorities[
        selected_direction
    ]

    # Green time allocation
    green_time = cal_green_time(
        selected_priority
    )

    # Signal states
    signal_state = {}

    for direction in traffic_data:

        if direction == selected_direction:
            signal_state[direction] = "GREEN"
        else:
            signal_state[direction] = "RED"

    return {
        "selected_direction":
            selected_direction,

        "green_time":
            green_time,

        "signal_state":
            signal_state,

        "priority":
            selected_priority
    }


#Inputs given 
traffic_data = {

    "North": {
        "priority_score": 0.82,
        "traffic_class": "SEVERE",
        "density": 0.78,
        "queue_length_m": 52.5,
        "avg_waiting_time_s": 48.2
    },

    "East": {
        "priority_score": 0.35,
        "traffic_class": "MEDIUM",
        "density": 0.30,
        "queue_length_m": 15.0,
        "avg_waiting_time_s": 18.0
    },

    "South": {
        "priority_score": 0.55,
        "traffic_class": "HIGH",
        "density": 0.50,
        "queue_length_m": 28.0,
        "avg_waiting_time_s": 25.0
    },

    "West": {
        "priority_score": 0.15,
        "traffic_class": "LOW",
        "density": 0.10,
        "queue_length_m": 5.0,
        "avg_waiting_time_s": 6.0
    }
}


# EXECUTION
result = decide_signal(traffic_data)
print(result)
