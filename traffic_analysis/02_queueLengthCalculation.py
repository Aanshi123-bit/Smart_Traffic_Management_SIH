north = int(input("Enter vehicle count for North lane: "))
east = int(input("Enter vehicle count for East lane: "))
south = int(input("Enter vehicle count for South lane: "))
west = int(input("Enter vehicle count for West lane: "))

traffic_data = {
    "north": north,
    "east": east,
    "south": south,
    "west": west
}

def calculate_queue_length(vehicle_count):
    return round(vehicle_count * 0.3)

print("\nQUEUE LENGTH REPORT")
print("-" * 30)

for direction, vehicle_count in traffic_data.items():
    queue_length = calculate_queue_length(vehicle_count)

    print(f"Lane: {direction.upper()}")
    print(f"Vehicle Count: {vehicle_count}")
    print(f"Queue Length: {queue_length}")
    print("-" * 30)