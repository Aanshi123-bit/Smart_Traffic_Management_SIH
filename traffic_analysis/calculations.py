# Traffic Analysis Module

# User Input
north = int(input("Enter vehicle count for North lane: "))
east = int(input("Enter vehicle count for East lane: "))
south = int(input("Enter vehicle count for South lane: "))
west = int(input("Enter vehicle count for West lane: "))

lane_capacity = int(input("Enter lane capacity: "))

# Store data
traffic_data = {
    "North": north,
    "East": east,
    "South": south,
    "West": west
}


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

