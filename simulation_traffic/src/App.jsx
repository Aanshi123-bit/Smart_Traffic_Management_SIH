import React, {
  useEffect,
  useRef,
  useState,
} from "react";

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

const MIN_GREEN_TIME = 5;
const YELLOW_TIME = 2000;

const VEHICLE_UPDATE_INTERVAL = 50;
const BACKEND_ANALYSIS_INTERVAL = 1000;


function getSignals(activeRoad, phase) {
  return {
    North:
      activeRoad === "north"
        ? phase
        : "RED",

    South:
      activeRoad === "south"
        ? phase
        : "RED",

    East:
      activeRoad === "east"
        ? phase
        : "RED",

    West:
      activeRoad === "west"
        ? phase
        : "RED",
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

  const [activeRoad, setActiveRoad] =
    useState(DEFAULT_ROAD);

  const [signalPhase, setSignalPhase] =
    useState("GREEN");

  const [greenTime, setGreenTime] =
    useState(DEFAULT_GREEN_TIME);

  const [signalTime, setSignalTime] =
    useState(DEFAULT_GREEN_TIME);


  const activeRoadRef =
    useRef(DEFAULT_ROAD);

  const signalPhaseRef =
    useRef("GREEN");

  const greenTimeRef =
    useRef(DEFAULT_GREEN_TIME);

  const signalTimeRef =
    useRef(DEFAULT_GREEN_TIME);


  // ==================================================
  // BACKEND DECISION
  // ==================================================

  const backendRoadRef =
    useRef(DEFAULT_ROAD);

  const backendGreenTimeRef =
    useRef(DEFAULT_GREEN_TIME);


  // ==================================================
  // MINIMUM GREEN TIMER
  // ==================================================

  const greenStartedAtRef =
    useRef(Date.now());


  // ==================================================
  // SWITCH LOCK
  // ==================================================

  const switchingRef =
    useRef(false);


  // ==================================================
  // START GREEN
  // ==================================================

  const startGreen = (
    road,
    duration
  ) => {

    const normalizedRoad =
      road?.toLowerCase();


    if (!normalizedRoad) {
      return;
    }


    const safeDuration =
      Math.max(
        Number(duration) ||
          DEFAULT_GREEN_TIME,
        MIN_GREEN_TIME
      );


    activeRoadRef.current =
      normalizedRoad;

    signalPhaseRef.current =
      "GREEN";

    greenTimeRef.current =
      safeDuration;

    signalTimeRef.current =
      safeDuration;


    greenStartedAtRef.current =
      Date.now();


    switchingRef.current =
      false;


    setActiveRoad(
      normalizedRoad
    );

    setSignalPhase(
      "GREEN"
    );

    setGreenTime(
      safeDuration
    );

    setSignalTime(
      safeDuration
    );


    console.log(
      "GREEN:",
      normalizedRoad,
      safeDuration
    );
  };


  // ==================================================
  // SEND CURRENT SIMULATION STATE
  // ==================================================

  const sendSimulationState =
    async (currentVehicles) => {

      try {

        await fetch(
          `${API_URL}/api/simulation/state`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({

              vehicles:
                currentVehicles,

              signals:
                getSignals(
                  activeRoadRef.current,
                  signalPhaseRef.current
                ),

              activeRoad:
                activeRoadRef.current,

              signalPhase:
                signalPhaseRef.current,

              signalTime:
                signalTimeRef.current,

              greenTime:
                greenTimeRef.current,

              timestamp:
                Date.now(),

            }),
          }
        );

      } catch (error) {

        console.error(
          "Simulation state error:",
          error
        );

      }
    };


  // ==================================================
  // ASK BACKEND FOR TRAFFIC DECISION
  // ==================================================

  const sendTrafficData =
    async (roadsData) => {

      try {

        const response =
          await fetch(
            `${API_URL}/api/traffic/analyze`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body:
                JSON.stringify(
                  roadsData
                ),
            }
          );


        const result =
          await response.json();


        if (
          !result.success ||
          !result.signal
        ) {
          return;
        }


        const selectedRoad =
          result.signal
            .selectedRoad
            ?.toLowerCase();


        const selectedGreenTime =
          Math.max(
            Number(
              result.signal.greenTime
            ) ||
              DEFAULT_GREEN_TIME,
            MIN_GREEN_TIME
          );


        if (!selectedRoad) {
          return;
        }


        console.log(
          "BACKEND:",
          selectedRoad,
          selectedGreenTime
        );


        /*
         * Save the latest backend decision.
         *
         * DO NOT immediately change the signal.
         */
        backendRoadRef.current =
          selectedRoad;

        backendGreenTimeRef.current =
          selectedGreenTime;


        // --------------------------------------------
        // SAME ROAD
        // --------------------------------------------

        if (
          selectedRoad ===
          activeRoadRef.current
        ) {
          return;
        }


        // --------------------------------------------
        // ONLY SWITCH FROM GREEN
        // --------------------------------------------

        if (
          signalPhaseRef.current !==
          "GREEN"
        ) {
          return;
        }


        // --------------------------------------------
        // MINIMUM GREEN
        // --------------------------------------------

        const elapsed =
          (
            Date.now() -
            greenStartedAtRef.current
          ) / 1000;


        if (
          elapsed <
          MIN_GREEN_TIME
        ) {

          return;
        }


        // --------------------------------------------
        // PREVENT DOUBLE SWITCH
        // --------------------------------------------

        if (
          switchingRef.current
        ) {
          return;
        }


        switchingRef.current =
          true;


        console.log(
          "SWITCH:",
          activeRoadRef.current,
          "->",
          selectedRoad
        );


        // --------------------------------------------
        // GREEN -> YELLOW
        // --------------------------------------------

        signalPhaseRef.current =
          "YELLOW";

        signalTimeRef.current =
          2;

        setSignalPhase(
          "YELLOW"
        );

        setSignalTime(2);

      } catch (error) {

        console.error(
          "Traffic analysis error:",
          error
        );

      }
    };


  // ==================================================
  // BACKEND ANALYSIS EVERY 1 SECOND
  // ==================================================

  useEffect(() => {

    const interval =
      setInterval(() => {

        const currentVehicles =
          vehiclesRef.current;


        /*
         * No vehicles:
         * keep the simulation stable.
         */
        if (
          currentVehicles.length === 0
        ) {

          if (
            activeRoadRef.current !==
            DEFAULT_ROAD
          ) {

            startGreen(
              DEFAULT_ROAD,
              DEFAULT_GREEN_TIME
            );

          }

          return;
        }


        const roadsData =
          roadsDataGenerator(
            currentVehicles
          );


        sendTrafficData(
          roadsData
        );

      }, BACKEND_ANALYSIS_INTERVAL);


    return () => {
      clearInterval(interval);
    };

  }, []);


  // ==================================================
  // GREEN COUNTDOWN
  // ==================================================

  useEffect(() => {

    if (
      signalPhase !==
      "GREEN"
    ) {
      return;
    }


    const interval =
      setInterval(() => {

        if (
          signalPhaseRef.current !==
          "GREEN"
        ) {
          return;
        }


        setSignalTime(
          (previous) => {

            if (
              previous <= 1
            ) {

              signalTimeRef.current =
                0;

              /*
               * GREEN finished.
               *
               * Always go through
               * YELLOW before RED.
               */
              signalPhaseRef.current =
                "YELLOW";

              signalTimeRef.current =
                2;

              setSignalPhase(
                "YELLOW"
              );

              return 2;
            }


            const next =
              previous - 1;


            signalTimeRef.current =
              next;


            return next;
          }
        );

      }, 1000);


    return () => {
      clearInterval(interval);
    };

  }, [signalPhase]);


  // ==================================================
  // YELLOW
  // ==================================================

  useEffect(() => {

    if (
      signalPhase !==
      "YELLOW"
    ) {
      return;
    }


    signalTimeRef.current =
      2;

    setSignalTime(2);


    const timer =
      setTimeout(() => {

        signalPhaseRef.current =
          "RED";

        signalTimeRef.current =
          0;

        setSignalPhase(
          "RED"
        );

        setSignalTime(0);

      }, YELLOW_TIME);


    return () => {
      clearTimeout(timer);
    };

  }, [signalPhase]);


  // ==================================================
  // RED -> NEXT GREEN
  // ==================================================

  useEffect(() => {

    if (
      signalPhase !==
      "RED"
    ) {
      return;
    }


    const timer =
      setTimeout(() => {

        /*
         * No vehicles:
         * North is the stable default.
         */
        if (
          vehiclesRef.current.length ===
          0
        ) {

          startGreen(
            DEFAULT_ROAD,
            DEFAULT_GREEN_TIME
          );

          return;
        }


        /*
         * Use the latest backend decision.
         */
        const nextRoad =
          backendRoadRef.current ||
          activeRoadRef.current;


        const nextGreenTime =
          backendGreenTimeRef.current ||
          DEFAULT_GREEN_TIME;


        startGreen(
          nextRoad,
          nextGreenTime
        );


      }, 100);


    return () => {
      clearTimeout(timer);
    };

  }, [signalPhase]);


  // ==================================================
  // VEHICLE MOVEMENT
  // ==================================================

  useEffect(() => {

    const loop =
      setInterval(() => {

        setVehicles(
          (previousVehicles) => {

            const currentSignals =
              getSignals(
                activeRoadRef.current,
                signalPhaseRef.current
              );


            const nextVehicles =
              updateVehiclePositions(
                previousVehicles,
                currentSignals
              );


            vehiclesRef.current =
              nextVehicles;


            /*
             * Send the EXACT state
             * currently displayed by
             * the simulation.
             */
            sendSimulationState(
              nextVehicles
            );


            return nextVehicles;
          }
        );

      }, VEHICLE_UPDATE_INTERVAL);


    return () => {
      clearInterval(loop);
    };

  }, []);


  // ==================================================
  // SPAWN VEHICLE
  // ==================================================

  const handleSpawn = () => {

    setVehicles(
      (previousVehicles) => {

        const newVehicle =
          spawnVehicle(
            previousVehicles.length
          );


        const updatedVehicles = [
          ...previousVehicles,
          newVehicle,
        ];


        vehiclesRef.current =
          updatedVehicles;


        sendSimulationState(
          updatedVehicles
        );


        return updatedVehicles;
      }
    );

  };


  // ==================================================
  // EXPORT / MANUAL ANALYSIS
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
  // SIGNALS
  // ==================================================

  const signals =
    getSignals(
      activeRoad,
      signalPhase
    );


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