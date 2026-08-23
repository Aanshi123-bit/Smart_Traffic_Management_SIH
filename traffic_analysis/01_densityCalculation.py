# Taking input from user

north = int(input("Enter vehicle count for North lane: "))
east = int(input("Enter vehicle count for East lane: "))
south = int(input("Enter vehicle count for South lane: "))
west = int(input("Enter vehicle count for West lane: "))

lane_capacity = int(input("Enter lane capacity: "))

traffic_data = {
    "north": north,
    "east": east,
    "south": south,
    "west": west
}

# Function to calculate density
def calculate_density(vehicle_count, capacity):
    density = (vehicle_count / capacity) * 100
    return density

# Function to classify traffic
def classify_traffic(density):
    if density < 30:
        return "Low"
    elif density < 70:
        return "Moderate"
    else:
        return "Heavy"

print("\nTRAFFIC ANALYSIS REPORT")
print("-" * 30)

for direction, vehicle_count in traffic_data.items():
    density = calculate_density(vehicle_count, lane_capacity)
    category = classify_traffic(density)

    print(f"Lane: {direction.upper()}")
    print(f"Vehicle Count: {vehicle_count}")
    print(f"Density: {density:.2f}%")
    print(f"Traffic Category: {category}")
    print("-" * 30)