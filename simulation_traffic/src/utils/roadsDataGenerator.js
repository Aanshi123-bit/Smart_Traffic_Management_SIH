export const roadsDataGenerator = (vehicles) => {
  const directions = [
    "north",
    "south",
    "east",
    "west",
  ];

  const formattedData = {};

  directions.forEach((dir) => {
    /*
     * Only vehicles that have NOT crossed the junction
     * are sent to backend traffic analysis.
     */
    const roadVehicles = vehicles.filter(
      (vehicle) =>
        vehicle.road?.toLowerCase() === dir &&
        !vehicle.hasCrossedJunction
    );

    formattedData[dir] = {
      road_length: 300,
      lane_count: 2,

      vehicles: roadVehicles.map(
        ({
          vehicle_id,
          vehicle_type,
          road,
          lane,
          direction,
          x,
          y,
          speed,
          arrival_time,
          hasCrossedJunction,
        }) => ({
          vehicle_id,
          vehicle_type,
          road,
          lane,
          direction,
          x: Math.round(x),
          y: Math.round(y),
          speed,
          arrival_time,
          hasCrossedJunction,
        })
      ),
    };
  });

  return formattedData;
};