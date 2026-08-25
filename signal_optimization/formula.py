#maximum queue, maximum waiting time, min time for signal to be green, max time for signal to be green

MAX_QUEUE = 20
MAX_WAIT = 60

MIN_GREEN = 10
MAX_GREEN = 60

#function for priority calculation

def cal_priority(density, queue_length, waiting_time):

    normalized_density = density / 100
    normalized_queue = queue_length / MAX_QUEUE
    normalized_waiting = waiting_time / MAX_WAIT

    priority = (
        0.4 * normalized_density +
        0.4 * normalized_queue +
        0.2 * normalized_waiting
    )

    return priority

#function for calculating green time

def cal_green_time(priority):

    green_time = MIN_GREEN + (MAX_GREEN - MIN_GREEN) * priority
    return green_time

#priority calculation for each direction
def decide_signal(traffic_data):

    priorities = {}
    for direction, data in traffic_data.items():

        priority = cal_priority(data["density"], data["queue_length"], data["waiting_time"])
        priorities[direction] = priority

    #selecting signal of highest priority

    selected_direction = max(priorities, key=priorities.get) 

    selected_priority = priorities[selected_direction]

    #calculating green time for highest priority

    green_time = cal_green_time(selected_priority)

    #showing the signal state

    signal_state = {}
    for direction in traffic_data:
        if direction == selected_direction:
            signal_state[direction] = "GREEN"
        else:
            signal_state[direction] = "RED"

    return selected_direction, green_time, priorities, signal_state

traffic_scenarios = [

    {
        "North": {
            "density": 80,
            "queue_length": 15,
            "waiting_time": 20
        },
        "East": {
            "density": 40,
            "queue_length": 5,
            "waiting_time": 10
        },
        "South": {
            "density": 30,
            "queue_length": 3,
            "waiting_time": 5
        },
        "West": {
            "density": 20,
            "queue_length": 2,
            "waiting_time": 4
        }
    },

    {
        "North": {
            "density": 30,
            "queue_length": 5,
            "waiting_time": 10
        },
        "East": {
            "density": 90,
            "queue_length": 18,
            "waiting_time": 25
        },
        "South": {
            "density": 40,
            "queue_length": 5,
            "waiting_time": 8
        },
        "West": {
            "density": 20,
            "queue_length": 2,
            "waiting_time": 5
        }
    },

    {
        "North": {
            "density": 20,
            "queue_length": 2,
            "waiting_time": 5
        },
        "East": {
            "density": 30,
            "queue_length": 4,
            "waiting_time": 8
        },
        "South": {
            "density": 90,
            "queue_length": 18,
            "waiting_time": 30
        },
        "West": {
            "density": 20,
            "queue_length": 2,
            "waiting_time": 5
        }
    }
]
for traffic_data in traffic_scenarios:
    direction, green_time, priorities, signal_state = decide_signal(traffic_data)

    print("Priorities: ", priorities)
    print("GREEN: ", direction)
    print("Green Time: ", green_time)
    print("Signal_state", signal_state)
    print("\n")
