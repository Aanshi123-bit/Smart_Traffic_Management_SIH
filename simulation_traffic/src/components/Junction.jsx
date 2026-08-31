import React from "react";
import Road from "./Road";
import TrafficLight from "./TrafficLight";
import Vehicle from "./Vehicle";

const Junction = ({ vehicles, signals }) => {
  return (
    <div className="junction-canvas">
      <Road />

      <TrafficLight
        direction="North"
        state={signals.North}
      />

      <TrafficLight
        direction="South"
        state={signals.South}
      />

      <TrafficLight
        direction="East"
        state={signals.East}
      />

      <TrafficLight
        direction="West"
        state={signals.West}
      />

      {vehicles.map((vehicle) => (
        <Vehicle
          key={vehicle.vehicle_id}
          data={vehicle}
        />
      ))}
    </div>
  );
};

export default Junction;