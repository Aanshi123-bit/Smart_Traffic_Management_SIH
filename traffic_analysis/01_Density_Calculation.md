VEHICLE_WEIGHTS -> Not all vehicles contribute equally to road congestion. A truck occupies much more road space and affects traffic flow more than a bike. These weights help convert different vehicle types into a common measure for density and congestion calculations.

VEHICLE_LENGTHS -> Stores the average physical length (in meters) of each vehicle type. These values are used to estimate how much road space is occupied by queued vehicles

# Section 1
### Density Calculation

The traffic density of each road is calculated using a weighted vehicle approach, where different vehicle types contribute differently to congestion.

#### Formula

```text
Density = Weighted Vehicle Count / Theoretical Road
Capacity
```

#### Weighted Vehicle Count

Each vehicle type is assigned a weight based on its impact on traffic flow:

| Vehicle Type | Weight |
|--------------|--------|
| Bike         | 0.5    |
| Car          | 1.0    |
| Auto         | 1.2    |
| Bus          | 3.0    |
| Truck        | 4.0    |

The weighted vehicle count is computed as:

```text
Weighted Vehicle Count = Σ(Vehicle Count × Vehicle Weight)
```

### Theoretical Road Capacity

The maximum number of vehicles that can theoretically fit on a road segment is estimated using:

```text
Theoretical Capacity = (Road Length × Lane Count) / Average Vehicle Spacing
```

where:

- **Road Length** = Length of the road segment (meters)
- **Lane Count** = Number of lanes on the road
- **Average Vehicle Spacing** = Average space occupied by a vehicle including safety gaps

#### Final Density

```text
Density = Weighted Vehicle Count / Theoretical Capacity
```

The resulting value is normalized between **0 and 1**:

- **0.0** → Empty road
- **0.3** → Low traffic
- **0.3 – 0.7** → Moderate traffic
- **0.7 – 1.0** → Heavy traffic
- **1.0** → Maximum road occupancy

This density metric provides a more realistic representation of traffic conditions by considering both vehicle composition and road infrastructure characteristics.