north = int(input("North vehicles: "))
east = int(input("East vehicles: "))
south = int(input("South vehicles: "))
west = int(input("West vehicles: "))

traffic_data = {
    "north": north,
    "east": east,
    "south": south,
    "west": west
}

def calculate_queue_length(vehicle_count):
    return round(vehicle_count * 0.3)

def calculate_waiting_time(queue_length):
    return queue_length * 2

print("\nWAITING TIME REPORT")
print("-" * 30)

for lane, vehicles in traffic_data.items():
    queue = calculate_queue_length(vehicles)
    waiting_time = calculate_waiting_time(queue)

    print(f"Lane: {lane.upper()}")
    print(f"Waiting Time: {waiting_time} seconds")
    print("-" * 30)