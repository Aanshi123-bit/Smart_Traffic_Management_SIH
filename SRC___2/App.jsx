import { useState,useEffect} from 'react'
import './App.css'

function App() {
  const lanes = {
  "N-S": {
    x: 710,
    direction: "south"
  },

  "S-N": {
    x: 790,
    direction: "north"
  },

  "W-E": {
    y: 330,
    direction: "east"
  },

  "E-W": {
    y: 410,
    direction: "west"
  }
}
  const [nsSignal, setNsSignal] = useState('red')
const [ewSignal, setEwSignal] = useState('red')
   const [vehicles, setVehicles] = useState([
  {
    id: "V001",
    vehicle_type: "car",
    road: "north",
    lane: "N-S",
    direction: "south",
    x: 710,
    y: 100,
    speed: 2,
    arrival_time: Date.now(),
    hasCrossedJunction: false
  },

  {
    id: "V002",
    vehicle_type: "car",
    road: "south",
    lane: "S-N",
    direction: "north",
    x: 790,
    y: 650,
    speed: 2,
    arrival_time: Date.now(),
    hasCrossedJunction: false
  },

  {
    id: "V003",
    vehicle_type: "car",
    road: "west",
    lane: "W-E",
    direction: "east",
    x: 100,
    y: 330,
    speed: 2,
    arrival_time: Date.now(),
    hasCrossedJunction: false
  },

  {
    id: "V004",
    vehicle_type: "car",
    road: "east",
    lane: "E-W",
    direction: "west",
    x: 1400,
    y: 410,
    speed: 2,
    arrival_time: Date.now(),
    hasCrossedJunction: false
  }
])
const [vehicleCount, setVehicleCount] = useState(4)
const spawnVehicle = () => {
  const newId = `V00${vehicleCount + 1}`

  const laneNames = ["N-S", "S-N", "W-E", "E-W"]
  const randomLane = laneNames[Math.floor(Math.random() * laneNames.length)]

  const lane = lanes[randomLane]

  const vehicleTypes = ["car", "bike", "auto", "truck", "bus"]

const randomType =
  vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)]

let newVehicle = {
  id: newId,
  vehicle_type: randomType,
  road:
  randomLane === "N-S"
    ? "north"
    : randomLane === "S-N"
    ? "south"
    : randomLane === "W-E"
    ? "west"
    : "east",
  lane: randomLane,
  direction: lane.direction,
  speed: 2,
  arrival_time: Date.now(),
  hasCrossedJunction: false
}

  // Starting position for each lane
  if (randomLane === "N-S") {
    newVehicle.x = lane.x
    newVehicle.y = 100
  }

  if (randomLane === "S-N") {
    newVehicle.x = lane.x
    newVehicle.y = 650
  }

  if (randomLane === "W-E") {
    newVehicle.x = 100
    newVehicle.y = lane.y
  }

  if (randomLane === "E-W") {
    newVehicle.x = 1400
    newVehicle.y = lane.y
  }

  setVehicles((currentVehicles) => [
    ...currentVehicles,
    newVehicle
  ])

  setVehicleCount((count) => count + 1)
}
const roadsData = {
  north: {
    road_length: 1000,
    lane_count: 2,
    vehicles: vehicles.filter(
      (vehicle) => vehicle.road === "north"
    )
  },

  south: {
    road_length: 1000,
    lane_count: 2,
    vehicles: vehicles.filter(
      (vehicle) => vehicle.road === "south"
    )
  },

  west: {
    road_length: 1000,
    lane_count: 2,
    vehicles: vehicles.filter(
      (vehicle) => vehicle.road === "west"
    )
  },

  east: {
    road_length: 1000,
    lane_count: 2,
    vehicles: vehicles.filter(
      (vehicle) => vehicle.road === "east"
    )
  }
}
  useEffect(() => {
  const timer = setInterval(() => {

    setVehicles((currentVehicles) => {

      return currentVehicles.map((vehicle) => {

        const safeDistance = 45

        const vehiclesInSameLane = currentVehicles.filter(
          (other) =>
            other.lane === vehicle.lane &&
            other.id !== vehicle.id
        )

        let vehicleAhead = null
// Check if vehicle has crossed the junction

if (vehicle.direction === "south" && vehicle.y >= 500) {
  vehicle.hasCrossedJunction = true
}

if (vehicle.direction === "north" && vehicle.y <= 290) {
  vehicle.hasCrossedJunction = true
}

if (vehicle.direction === "east" && vehicle.x >= 850) {
  vehicle.hasCrossedJunction = true
}

if (vehicle.direction === "west" && vehicle.x <= 650) {
  vehicle.hasCrossedJunction = true
}
        if (vehicle.direction === "south") {
          vehicleAhead = vehiclesInSameLane
            .filter((other) => other.y > vehicle.y)
            .sort((a, b) => a.y - b.y)[0]
        }

        if (vehicle.direction === "north") {
          vehicleAhead = vehiclesInSameLane
            .filter((other) => other.y < vehicle.y)
            .sort((a, b) => b.y - a.y)[0]
        }

        if (vehicle.direction === "east") {
          vehicleAhead = vehiclesInSameLane
            .filter((other) => other.x > vehicle.x)
            .sort((a, b) => a.x - b.x)[0]
        }

        if (vehicle.direction === "west") {
          vehicleAhead = vehiclesInSameLane
            .filter((other) => other.x < vehicle.x)
            .sort((a, b) => b.x - a.x)[0]
        }

        if (vehicleAhead) {

          let distance

          if (
            vehicle.direction === "south" ||
            vehicle.direction === "north"
          ) {
            distance = Math.abs(vehicleAhead.y - vehicle.y)
          } else {
            distance = Math.abs(vehicleAhead.x - vehicle.x)
          }

          if (distance < safeDistance) {
            return vehicle
          }
        }

        if (vehicle.direction === "south") {

          if (nsSignal === "red" && !vehicle.hasCrossedJunction && vehicle.y >= 290)  {
            return vehicle
          }

          return {
            ...vehicle,
            y: vehicle.y + vehicle.speed
          }
        }

        if (vehicle.direction === "north") {

         if (nsSignal === "red" && !vehicle.hasCrossedJunction && vehicle.y <= 500)  {
            return vehicle
          }

          return {
            ...vehicle,
            y: vehicle.y - vehicle.speed
          }
        }

        if (vehicle.direction === "east") {

          if (ewSignal === "red" && !vehicle.hasCrossedJunction && vehicle.x >= 650) {
            return vehicle
          }

          return {
            ...vehicle,
            x: vehicle.x + vehicle.speed
          }
        }

        if (vehicle.direction === "west") {

          if (ewSignal === "red" && !vehicle.hasCrossedJunction && vehicle.x <= 850) {
            return vehicle
          }

          return {
            ...vehicle,
            x: vehicle.x - vehicle.speed
          }
        }

        return vehicle
      })
    })

  }, 100)

  return () => clearInterval(timer)

}, [nsSignal, ewSignal])

  return (
    <div className="traffic-area">
      <h1>Traffic Simulation</h1>

      <div className="horizontal-road"></div>
      <div className="vertical-road"></div>

      <div className="traffic-light north-light">
  <div className={`light red ${nsSignal === 'red' ? 'active' : ''}`}></div>
  <div className={`light yellow ${nsSignal === 'yellow' ? 'active' : ''}`}></div>
  <div className={`light green ${nsSignal === 'green' ? 'active' : ''}`}></div>
</div>

      <div className="traffic-light east-light">
  <div className={`light red ${ewSignal === 'red' ? 'active' : ''}`}></div>
  <div className={`light yellow ${ewSignal === 'yellow' ? 'active' : ''}`}></div>
  <div className={`light green ${ewSignal === 'green' ? 'active' : ''}`}></div>
</div>

      <div className="traffic-light south-light">
  <div className={`light red ${nsSignal === 'red' ? 'active' : ''}`}></div>
  <div className={`light yellow ${nsSignal === 'yellow' ? 'active' : ''}`}></div>
  <div className={`light green ${nsSignal === 'green' ? 'active' : ''}`}></div>
</div>
<div className="traffic-light west-light">
  <div className={`light red ${ewSignal === 'red' ? 'active' : ''}`}></div>
  <div className={`light yellow ${ewSignal === 'yellow' ? 'active' : ''}`}></div>
  <div className={`light green ${ewSignal === 'green' ? 'active' : ''}`}></div>
</div>
      
      <div className="signal-controls">

  <div>
    <h3>North / South</h3>

    <button onClick={() => setNsSignal('red')}>RED</button>
    <button onClick={() => setNsSignal('yellow')}>YELLOW</button>
    <button onClick={() => setNsSignal('green')}>GREEN</button>
  </div>

  <div>
    <h3>East / West</h3>

    <button onClick={() => setEwSignal('red')}>RED</button>
    <button onClick={() => setEwSignal('yellow')}>YELLOW</button>
    <button onClick={() => setEwSignal('green')}>GREEN</button>
  </div>

</div>
<button className="spawn-button" onClick={spawnVehicle}>
  SPAWN VEHICLE
</button>
      {vehicles.map((vehicle) => (
  <div
    key={vehicle.id}
    className="vehicle"
    style={{
      left: vehicle.x,
      top: vehicle.y
    }}
  >
    {vehicle.vehicle_type === "car" && "🚗"}
{vehicle.vehicle_type === "bike" && "🏍️"}
{vehicle.vehicle_type=== "auto" && "🛺"}
{vehicle.vehicle_type === "truck" && "🚛"}
{vehicle.vehicle_type === "bus" && "🚌"}
  </div>
))}
    </div>
  )
}

export default App