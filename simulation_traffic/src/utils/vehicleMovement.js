const SAFE_DISTANCE = 45;

const JUNCTION_BOUNDS = {
  minX: 250,
  maxX: 350,
  minY: 250,
  maxY: 350,
};

const STOP_LINES = {
  South: 245,
  North: 355,
  East: 245,
  West: 355,
};

/*
 * Update every vehicle position.
 *
 * IMPORTANT:
 * - Vehicle is considered crossed only after it completely
 *   leaves the junction.
 * - Once crossed, signal no longer affects it.
 */
export const updateVehiclePositions = (vehicles, signals) => {
  return vehicles
    .map((vehicle) => {
      const updatedVehicle = { ...vehicle };

      // ------------------------------------------
      // 1. CHECK WHETHER VEHICLE HAS CROSSED
      // ------------------------------------------

      if (!updatedVehicle.hasCrossedJunction) {
        if (
          updatedVehicle.direction === "South" &&
          updatedVehicle.y > JUNCTION_BOUNDS.maxY
        ) {
          updatedVehicle.hasCrossedJunction = true;
        }

        if (
          updatedVehicle.direction === "North" &&
          updatedVehicle.y < JUNCTION_BOUNDS.minY
        ) {
          updatedVehicle.hasCrossedJunction = true;
        }

        if (
          updatedVehicle.direction === "East" &&
          updatedVehicle.x > JUNCTION_BOUNDS.maxX
        ) {
          updatedVehicle.hasCrossedJunction = true;
        }

        if (
          updatedVehicle.direction === "West" &&
          updatedVehicle.x < JUNCTION_BOUNDS.minX
        ) {
          updatedVehicle.hasCrossedJunction = true;
        }
      }

      // ------------------------------------------
      // 2. SIGNAL
      // ------------------------------------------

      const signalState =
        signals[updatedVehicle.road] || "RED";

      let speedMultiplier = 1;

      /*
       * Crossed vehicles completely ignore signals.
       */
      if (!updatedVehicle.hasCrossedJunction) {
        const approachingStopLine =
          isApproachingStopLine(updatedVehicle);

        if (approachingStopLine) {
          if (signalState === "RED") {
            speedMultiplier = 0;
          }

          if (signalState === "YELLOW") {
            speedMultiplier = 0.7;
          }
        }
      }

      // ------------------------------------------
      // 3. VEHICLE FOLLOWING
      // ------------------------------------------

      const vehicleAhead = getVehicleAhead(
        updatedVehicle,
        vehicles
      );

      if (vehicleAhead) {
        const distance = getDistance(
          updatedVehicle,
          vehicleAhead
        );

        if (distance < SAFE_DISTANCE) {
          speedMultiplier = 0;
        }
      }

      // ------------------------------------------
      // 4. MOVE VEHICLE
      // ------------------------------------------

      const currentSpeed =
        updatedVehicle.baseSpeed * speedMultiplier;

      switch (updatedVehicle.direction) {
        case "South":
          updatedVehicle.y += currentSpeed;
          break;

        case "North":
          updatedVehicle.y -= currentSpeed;
          break;

        case "East":
          updatedVehicle.x += currentSpeed;
          break;

        case "West":
          updatedVehicle.x -= currentSpeed;
          break;

        default:
          break;
      }

      return updatedVehicle;
    })

    // ------------------------------------------
    // 5. REMOVE VEHICLES ONLY AFTER THEY
    //    LEAVE THE SIMULATION CANVAS
    // ------------------------------------------

    .filter(
      (vehicle) =>
        vehicle.x >= -50 &&
        vehicle.x <= 650 &&
        vehicle.y >= -50 &&
        vehicle.y <= 650
    );
};

/*
 * Stop-line detection
 */
const isApproachingStopLine = (vehicle) => {
  switch (vehicle.direction) {
    case "South":
      return (
        vehicle.y >= 200 &&
        vehicle.y < STOP_LINES.South
      );

    case "North":
      return (
        vehicle.y <= 400 &&
        vehicle.y > STOP_LINES.North
      );

    case "East":
      return (
        vehicle.x >= 200 &&
        vehicle.x < STOP_LINES.East
      );

    case "West":
      return (
        vehicle.x <= 400 &&
        vehicle.x > STOP_LINES.West
      );

    default:
      return false;
  }
};

/*
 * Find the closest vehicle ahead on the same road.
 */
const getVehicleAhead = (current, allVehicles) => {
  let closestVehicle = null;
  let closestDistance = Infinity;

  allVehicles.forEach((other) => {
    if (
      other.vehicle_id === current.vehicle_id ||
      other.road !== current.road ||
      other.direction !== current.direction
    ) {
      return;
    }

    let distance = null;

    if (current.direction === "South") {
      if (other.y > current.y) {
        distance = other.y - current.y;
      }
    }

    if (current.direction === "North") {
      if (other.y < current.y) {
        distance = current.y - other.y;
      }
    }

    if (current.direction === "East") {
      if (other.x > current.x) {
        distance = other.x - current.x;
      }
    }

    if (current.direction === "West") {
      if (other.x < current.x) {
        distance = current.x - other.x;
      }
    }

    if (
      distance !== null &&
      distance < SAFE_DISTANCE + 20 &&
      distance < closestDistance
    ) {
      closestDistance = distance;
      closestVehicle = other;
    }
  });

  return closestVehicle;
};

const getDistance = (v1, v2) => {
  return Math.sqrt(
    Math.pow(v1.x - v2.x, 2) +
      Math.pow(v1.y - v2.y, 2)
  );
};