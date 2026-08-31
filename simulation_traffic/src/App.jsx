import React, { useEffect, useRef, useState } from "react";

import Junction from "./components/Junction";
import SignalControls from "./components/SignalControls";
import StatisticsPanel from "./components/StatisticsPanel";

import { spawnVehicle } from "./utils/vehicleSpawner";
import { updateVehiclePositions } from "./utils/vehicleMovement";
import { roadsDataGenerator } from "./utils/roadsDataGenerator";

import "./App.css";


const API_URL = "http://localhost:4000";

const DEFAULT_ROAD = "north";
const DEFAULT_GREEN_TIME = 10;
const YELLOW_TIME = 2000;

const VEHICLE_UPDATE_INTERVAL = 50;
const SIGNAL_UPDATE_INTERVAL = 1000;


function getSignals(activeRoad, phase) {
  return {
    North: activeRoad === "north" ? phase : "RED",
    South: activeRoad === "south" ? phase : "RED",
    East: activeRoad === "east" ? phase : "RED",
    West: activeRoad === "west" ? phase : "RED",
  };
}


function App() {

  // ==================================================
  // VEHICLES
  // ==================================================

  const [vehicles, setVehicles] = useState([]);

  const vehiclesRef = useRef([]);


  useEffect(() => {
    vehiclesRef.current = vehicles;
  }, [vehicles]);


  // ==================================================
  // SIGNAL STATE
  // ==================================================

  const [activeRoad, setActiveRoad] = useState(DEFAULT_ROAD);
  const [signalPhase, setSignalPhase] = useState("GREEN");
  const [greenTime, setGreenTime] = useState(DEFAULT_GREEN_TIME);
  const [signalTime, setSignalTime] = useState(DEFAULT_GREEN_TIME);


  const activeRoadRef = useRef(DEFAULT_ROAD);
  const signalPhaseRef = useRef("GREEN");
  const greenTimeRef = useRef(DEFAULT_GREEN_TIME);
  const signalTimeRef = useRef(DEFAULT_GREEN_TIME);


  // Backend's next decision
  const pendingRoadRef = useRef(null);
  const pendingGreenTimeRef = useRef(DEFAULT_GREEN_TIME);


  // ==================================================
  // CURRENT SIGNALS
  // ==================================================

  const signals = getSignals(
    activeRoad,
    signalPhase
  );


  // ==================================================
  // SYNC SIMULATION STATE WITH BACKEND
  // ==================================================

  const sendSimulationState = async (currentVehicles) => {
    try {
      await fetch(
        `${API_URL}/api/simulation/state`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            vehicles: currentVehicles,

            signals: getSignals(
              activeRoadRef.current,
              signalPhaseRef.current
            ),

            activeRoad: activeRoadRef.current,
            signalPhase: signalPhaseRef.current,
            signalTime: signalTimeRef.current,
            greenTime: greenTimeRef.current,

            timestamp: Date.now(),
          }),
        }
      );
    } catch (error) {
      console.error(
        "Live state error:",
        error
      );
    }
  };


  // ==================================================
  // GREEN COUNTDOWN
  // ==================================================

  useEffect(() => {
    if (signalPhase !== "GREEN") {
      return;
    }

    const timer = setInterval(() => {

      // No vehicles = keep default signal stable
      if (vehiclesRef.current.length === 0) {

        if (activeRoadRef.current !== DEFAULT_ROAD) {
          activeRoadRef.current = DEFAULT_ROAD;
          setActiveRoad(DEFAULT_ROAD);
        }

        if (signalPhaseRef.current !== "GREEN") {
          signalPhaseRef.current = "GREEN";
          setSignalPhase("GREEN");
        }

        if (signalTimeRef.current !== DEFAULT_GREEN_TIME) {
          signalTimeRef.current = DEFAULT_GREEN_TIME;
          setSignalTime(DEFAULT_GREEN_TIME);
        }

        if (greenTimeRef.current !== DEFAULT_GREEN_TIME) {
          greenTimeRef.current = DEFAULT_GREEN_TIME;
          setGreenTime(DEFAULT_GREEN_TIME);
        }

        return;
      }


      setSignalTime((previous) => {

        if (previous <= 1) {
          signalTimeRef.current = 0;
          signalPhaseRef.current = "YELLOW";

          setSignalPhase("YELLOW");

          return 0;
        }

        const next = previous - 1;

        signalTimeRef.current = next;

        return next;
      });

    }, SIGNAL_UPDATE_INTERVAL);


    return () => clearInterval(timer);

  }, [signalPhase]);


  // ==================================================
  // VEHICLE MOVEMENT
  // ==================================================

  useEffect(() => {

    const loop = setInterval(() => {

      setVehicles((previousVehicles) => {

        const nextVehicles = updateVehiclePositions(
          previousVehicles,
          signals
        );


        // Check whether the active road is empty
        if (
          signalPhaseRef.current === "GREEN" &&
          nextVehicles.length > 0
        ) {

          const currentRoad =
            activeRoadRef.current;


          const activeRoadVehicles =
            nextVehicles.filter(
              (vehicle) =>
                vehicle.road?.toLowerCase() ===
                  currentRoad.toLowerCase() &&
                !vehicle.hasCrossedJunction
            );


          if (
            signalTimeRef.current <
              greenTimeRef.current &&
            activeRoadVehicles.length === 0
          ) {

            console.log(
              "ACTIVE ROAD EMPTY -> YELLOW"
            );

            signalPhaseRef.current = "YELLOW";
            setSignalPhase("YELLOW");
          }
        }


        // No vehicles -> stable North GREEN
        if (nextVehicles.length === 0) {

          activeRoadRef.current = DEFAULT_ROAD;
          signalPhaseRef.current = "GREEN";
          signalTimeRef.current = DEFAULT_GREEN_TIME;
          greenTimeRef.current = DEFAULT_GREEN_TIME;

          setActiveRoad(DEFAULT_ROAD);
          setSignalPhase("GREEN");
          setSignalTime(DEFAULT_GREEN_TIME);
          setGreenTime(DEFAULT_GREEN_TIME);

          pendingRoadRef.current = null;
          pendingGreenTimeRef.current =
            DEFAULT_GREEN_TIME;
        }


        vehiclesRef.current = nextVehicles;

        sendSimulationState(nextVehicles);

        return nextVehicles;
      });

    }, VEHICLE_UPDATE_INTERVAL);


    return () => clearInterval(loop);

  }, [activeRoad, signalPhase]);


  // ==================================================
  // SPAWN VEHICLE
  // ==================================================

  const handleSpawn = () => {

    setVehicles((previousVehicles) => {

      const newVehicle = spawnVehicle(
        previousVehicles.length
      );

      const updatedVehicles = [
        ...previousVehicles,
        newVehicle,
      ];

      vehiclesRef.current = updatedVehicles;

      sendSimulationState(updatedVehicles);

      return updatedVehicles;
    });
  };


  // ==================================================
  // YELLOW PHASE
  // ==================================================

  useEffect(() => {

    if (signalPhase !== "YELLOW") {
      return;
    }

    console.log(
      "YELLOW:",
      activeRoadRef.current
    );


    const timer = setTimeout(() => {

      signalPhaseRef.current = "RED";
      setSignalPhase("RED");

    }, YELLOW_TIME);


    return () => clearTimeout(timer);

  }, [signalPhase]);


  // ==================================================
  // RED PHASE
  // ==================================================

  useEffect(() => {

    if (signalPhase !== "RED") {
      return;
    }


    const timer = setTimeout(async () => {

      // No vehicles -> return to default North GREEN
      if (vehiclesRef.current.length === 0) {

        pendingRoadRef.current = null;
        pendingGreenTimeRef.current =
          DEFAULT_GREEN_TIME;

        startGreen(
          DEFAULT_ROAD,
          DEFAULT_GREEN_TIME
        );

        return;
      }


      // Use decision already received
      if (pendingRoadRef.current) {

        const road = pendingRoadRef.current;

        const duration =
          pendingGreenTimeRef.current ||
          DEFAULT_GREEN_TIME;

        console.log(
          "USING PENDING SIGNAL:",
          road,
          duration
        );

        startGreen(
          road,
          duration
        );

        pendingRoadRef.current = null;
        pendingGreenTimeRef.current =
          DEFAULT_GREEN_TIME;

        return;
      }


      // Ask backend for a new decision
      console.log(
        "REQUESTING NEW SIGNAL FROM BACKEND"
      );


      const roadsData =
        roadsDataGenerator(
          vehiclesRef.current
        );


      await sendTrafficData(roadsData);

    }, 200);


    return () => clearTimeout(timer);

  }, [signalPhase]);


  // ==================================================
  // START GREEN
  // ==================================================

  const startGreen = (
    road,
    duration
  ) => {

    const normalizedRoad =
      road.toLowerCase();


    activeRoadRef.current =
      normalizedRoad;

    signalPhaseRef.current =
      "GREEN";

    greenTimeRef.current =
      duration;

    signalTimeRef.current =
      duration;


    setActiveRoad(
      normalizedRoad
    );

    setGreenTime(
      duration
    );

    setSignalTime(
      duration
    );

    setSignalPhase(
      "GREEN"
    );


    console.log(
      "GREEN:",
      normalizedRoad,
      duration,
      "seconds"
    );
  };


  // ==================================================
  // BACKEND TRAFFIC ANALYSIS
  // ==================================================

  const sendTrafficData = async (
    roadsData
  ) => {

    console.log(
      "Sending traffic data:",
      roadsData
    );


    try {

      const response = await fetch(
        `${API_URL}/api/traffic/analyze`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            roadsData
          ),
        }
      );


      const result =
        await response.json();


      console.log(
        "Backend response:",
        result
      );


      if (
        !result.success ||
        !result.signal
      ) {

        console.log(
          "No valid signal from backend"
        );

        return;
      }


      const selectedRoad =
        result.signal.selectedRoad
          ?.toLowerCase();


      const newGreenTime =
        result.signal.greenTime ??
        DEFAULT_GREEN_TIME;


      if (!selectedRoad) {
        console.log(
          "Backend did not return road"
        );

        return;
      }


      console.log(
        "BACKEND DECISION:",
        selectedRoad,
        newGreenTime
      );


      // Current green is still running.
      // Store the backend decision for later.
      if (
        signalPhaseRef.current ===
        "GREEN"
      ) {

        pendingRoadRef.current =
          selectedRoad;

        pendingGreenTimeRef.current =
          newGreenTime;

        console.log(
          "NEXT ROAD STORED:",
          selectedRoad
        );

        return;
      }


      // Start immediately if we are not green
      startGreen(
        selectedRoad,
        newGreenTime
      );

    } catch (error) {

      console.error(
        "Traffic backend error:",
        error
      );
    }
  };


  // ==================================================
  // EXPORT TRAFFIC DATA
  // ==================================================

  const handleExportData = () => {

    const roadsData =
      roadsDataGenerator(
        vehiclesRef.current
      );

    sendTrafficData(
      roadsData
    );
  };


  // ==================================================
  // UI
  // ==================================================

  return (

    <div className="dashboard-container">

      <header className="dashboard-header">

        <h2>
          🚦 Smart India Hackathon -
          Smart Traffic Control Dashboard
        </h2>

      </header>


      <main className="dashboard-body">

        <div className="left-pane">

          <Junction
            vehicles={vehicles}
            signals={signals}
          />

        </div>


        <div className="right-pane">

          <StatisticsPanel
            vehicles={vehicles}
          />


          <SignalControls
            onSpawn={handleSpawn}
            onExport={handleExportData}
          />


          <div className="signal-status">

            <h3>
              SIGNAL CONTROLLER
            </h3>


            <p>
              Active Road:{" "}
              <strong>
                {activeRoad.toUpperCase()}
              </strong>
            </p>


            <p>
              Phase:{" "}
              <strong>
                {signalPhase}
              </strong>
            </p>


            <p>
              Remaining:{" "}
              <strong>
                {signalTime}s
              </strong>
            </p>

          </div>

        </div>

      </main>

    </div>
  );
}


export default App;