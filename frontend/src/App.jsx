import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Activity,
  BrainCircuit,
  CarFront,
  Clock3,
  Database,
  Radio,
  Route,
  Server,
  Timer,
} from "lucide-react";

import "./App.css";


const API_URL =
  "http://localhost:4000";


const ROADS = [
  "North",
  "East",
  "South",
  "West",
];


const EMPTY_SIGNALS = {
  North: "RED",
  East: "RED",
  South: "RED",
  West: "RED",
};


function App() {

  // ==================================================
  // STATE FROM SIMULATION
  // ==================================================

  const [
    simulationState,
    setSimulationState,
  ] = useState(null);


  // ==================================================
  // BACKEND TRAFFIC
  // ==================================================

  const [traffic, setTraffic] =
    useState([]);


  const [signalHistory, setSignalHistory] =
    useState([]);


  // ==================================================
  // CONNECTION
  // ==================================================

  const [connected, setConnected] =
    useState(false);


  const [lastUpdate, setLastUpdate] =
    useState(null);


  // ==================================================
  // FETCH CURRENT SIMULATION STATE
  // ==================================================

  useEffect(() => {

    let stopped = false;
    let fetching = false;


    const fetchData = async () => {

      if (fetching) {
        return;
      }


      fetching = true;


      try {

        /*
         * This is the main source of truth.
         *
         * It comes directly from the
         * running simulation.
         */
        const simulationResponse =
          await fetch(
            `${API_URL}/api/simulation/state`,
            {
              cache: "no-store",
            }
          );


        if (
          !simulationResponse.ok
        ) {
          throw new Error(
            "Simulation state unavailable"
          );
        }


        const simulationResult =
          await simulationResponse.json();


        if (stopped) {
          return;
        }


        if (
          simulationResult.success &&
          simulationResult.data
        ) {

          setSimulationState(
            simulationResult.data
          );

          setConnected(true);
          setLastUpdate(
            new Date()
          );

        }


        /*
         * Traffic metrics are still useful
         * for the detailed cards.
         */
        try {

          const trafficResponse =
            await fetch(
              `${API_URL}/api/traffic`,
              {
                cache: "no-store",
              }
            );


          const trafficResult =
            await trafficResponse.json();


          if (
            trafficResult.success &&
            Array.isArray(
              trafficResult.data
            )
          ) {

            setTraffic(
              trafficResult.data
            );

          }

        } catch (error) {

          console.error(
            "Traffic data error:",
            error
          );

        }


        /*
         * Signal history is only used
         * for historical information.
         *
         * It does NOT control the lights.
         */
        try {

          const signalResponse =
            await fetch(
              `${API_URL}/api/traffic/signals`,
              {
                cache: "no-store",
              }
            );


          const signalResult =
            await signalResponse.json();


          if (
            signalResult.success &&
            Array.isArray(
              signalResult.data
            )
          ) {

            setSignalHistory(
              signalResult.data
            );

          }

        } catch (error) {

          console.error(
            "Signal history error:",
            error
          );

        }

      } catch (error) {

        console.error(
          "Dashboard state error:",
          error
        );


        if (!stopped) {
          setConnected(false);
        }

      } finally {

        fetching = false;

      }
    };


    fetchData();


    /*
     * Poll frequently so the dashboard
     * follows the simulation closely.
     */
    const interval =
      setInterval(
        fetchData,
        100
      );


    return () => {

      stopped = true;

      clearInterval(interval);

    };

  }, []);


  // ==================================================
  // CURRENT SIGNAL STATE
  // ==================================================

  /*
   * IMPORTANT:
   *
   * These values come directly from
   * simulationState.
   *
   * No dashboard signal timer.
   */

  const displayRoad =
    simulationState?.activeRoad
      ?.toLowerCase() || null;


  const displayPhase =
    simulationState?.signalPhase ||
    "RED";


  const remainingTime =
    Number(
      simulationState?.signalTime
    ) || 0;


  const greenTime =
    Number(
      simulationState?.greenTime
    ) || 10;


  // ==================================================
  // CURRENT SIGNALS
  // ==================================================

  const signals = useMemo(() => {

    if (
      simulationState?.signals
    ) {

      return {
        ...EMPTY_SIGNALS,
        ...simulationState.signals,
      };

    }


    return EMPTY_SIGNALS;

  }, [simulationState]);


  // ==================================================
  // CURRENT VEHICLES
  // ==================================================

  const simulationVehicles =
    Array.isArray(
      simulationState?.vehicles
    )
      ? simulationState.vehicles
      : [];


  // ==================================================
  // TOTAL VEHICLES
  // ==================================================

  const totalVehicles =
    simulationVehicles.length;


  // ==================================================
  // ROAD TRAFFIC
  // ==================================================

  const roadTraffic =
    ROADS.map((road) => {

      /*
       * Prefer actual vehicles from
       * the running simulation.
       */
      const vehiclesOnRoad =
        simulationVehicles.filter(
          (vehicle) =>
            vehicle.road
              ?.toLowerCase() ===
            road.toLowerCase() &&

            !vehicle.hasCrossedJunction
        );


      /*
       * Backend metric is used for
       * detailed analysis values.
       */
      const metric =
        traffic.find(
          (item) =>
            item.road
              ?.toLowerCase() ===
            road.toLowerCase()
        );


      return {

        road,

        vehicleCount:
          vehiclesOnRoad.length,

        backendVehicleCount:
          Number(
            metric?.vehicleCount
          ) || 0,

        density:
          metric?.density ||
          "LOW",

        queueLength:
          Number(
            metric?.queueLength
          ) || 0,

        waitingTime:
          Number(
            metric?.waitingTime
          ) || 0,

        priorityScore:
          Number(
            metric?.priorityScore
          ) || 0,

        trafficClass:
          metric?.trafficClass ||
          "LOW",

      };

    });


  // ==================================================
  // BUSIEST ROAD
  // ==================================================

  const busiestRoad =
    roadTraffic.reduce(
      (current, road) => {

        if (
          road.vehicleCount >
          current.vehicleCount
        ) {

          return road;

        }

        return current;

      },

      {
        road: "None",
        vehicleCount: 0,
      }
    );


  // ==================================================
  // OVERALL DENSITY
  // ==================================================

  let overallDensity =
    "LOW";


  if (
    totalVehicles >= 25
  ) {

    overallDensity =
      "HIGH";

  } else if (
    totalVehicles >= 10
  ) {

    overallDensity =
      "MEDIUM";

  }


  // ==================================================
  // UPDATE TIME
  // ==================================================

  const updateTime =
    lastUpdate
      ? lastUpdate.toLocaleTimeString()
      : "--:--:--";


  // ==================================================
  // LATEST HISTORY ENTRY
  // ==================================================

  const latestSignal =
    signalHistory.length > 0
      ? signalHistory[0]
      : null;


  // ==================================================
  // RENDER
  // ==================================================

  return (

    <div className="app-shell">

      <main className="dashboard">

        {/* ==========================================
            HEADER
        ========================================== */}

        <header className="dashboard-header">

          <div className="brand-area">

            <div className="traffic-logo">
              🚦
            </div>

            <div>

              <h1>
                SMART TRAFFIC{" "}
                <span>
                  MANAGEMENT
                </span>
              </h1>

              <p>
                Adaptive Traffic Signal Control
              </p>

            </div>

          </div>


          <div className="header-status">

            <div className="status-box">

              <small>
                SYSTEM
              </small>

              <strong
                className={
                  connected
                    ? "green-text"
                    : "red-text"
                }
              >
                {connected
                  ? "● ACTIVE"
                  : "● OFFLINE"}
              </strong>

            </div>


            <div className="status-box">

              <small>
                MODE
              </small>

              <strong>
                LIVE
              </strong>

            </div>


            <div className="status-box">

              <small>
                DATA SOURCE
              </small>

              <strong className="cyan-text">
                SIMULATION
              </strong>

            </div>


            <div className="status-box live-box">

              <small>
                LAST UPDATE
              </small>

              <strong>
                {updateTime}
              </strong>

              {connected && (
                <span>
                  ● LIVE
                </span>
              )}

            </div>

          </div>

        </header>


        {/* ==========================================
            TOP METRICS
        ========================================== */}

        <section className="top-metrics">

          <div className="top-metric">

            <Activity size={21} />

            <div>

              <small>
                CITY TRAFFIC
              </small>

              <strong>
                {overallDensity}
              </strong>

            </div>

          </div>


          <div className="top-metric">

            <CarFront size={21} />

            <div>

              <small>
                VEHICLES
              </small>

              <strong>
                {totalVehicles}
              </strong>

            </div>

          </div>


          <div className="top-metric">

            <BrainCircuit size={21} />

            <div>

              <small>
                ACTIVE ROAD
              </small>

              <strong>
                {displayRoad
                  ? displayRoad.toUpperCase()
                  : "NONE"}
              </strong>

            </div>

          </div>


          <div className="top-metric">

            <Timer size={21} />

            <div>

              <small>
                SIGNAL
              </small>

              <strong>
                {displayPhase}
              </strong>

            </div>

          </div>

        </section>


        {/* ==========================================
            SIGNAL CONTROL
        ========================================== */}

        <section className="dashboard-section">

          <div className="section-heading">

            <span>
              ›
            </span>

            <h2>
              SIGNAL CONTROL
            </h2>

            <div className="heading-lines" />

          </div>


          <div className="signal-grid">

            {ROADS.map((road) => {

              const status =
                signals[road] ||
                "RED";


              const isActive =
                displayRoad ===
                road.toLowerCase();


              return (

                <div
                  key={road}
                  className={
                    `signal-card ${
                      status.toLowerCase()
                    }`
                  }
                >

                  <h3>
                    {road.toUpperCase()}
                  </h3>


                  <div
                    className={
                      `signal-light ${
                        status.toLowerCase()
                      }`
                    }
                  >

                    <div className="signal-core" />

                  </div>


                  <strong>
                    {status}
                  </strong>


                  {isActive &&
                    status ===
                      "GREEN" && (

                    <p>
                      {remainingTime}s remaining
                    </p>

                  )}


                  {isActive &&
                    status ===
                      "YELLOW" && (

                    <p>
                      2s transition
                    </p>

                  )}


                  {!isActive && (

                    <p className="muted-text">
                      Waiting
                    </p>

                  )}

                </div>

              );

            })}

          </div>

        </section>


        {/* ==========================================
            MAIN GRID
        ========================================== */}

        <div className="main-grid">


          {/* TRAFFIC STATISTICS */}

          <section className="dashboard-section">

            <div className="section-heading">

              <span>
                ›
              </span>

              <h2>
                TRAFFIC STATISTICS
              </h2>

              <div className="heading-lines" />

            </div>


            <div className="stats-grid">


              <div className="stat-card">

                <div className="stat-icon">
                  <CarFront size={36} />
                </div>

                <strong>
                  {totalVehicles}
                </strong>

                <span>
                  VEHICLES
                </span>

                <small>
                  Live simulation
                </small>

              </div>


              <div className="stat-card">

                <div className="stat-icon">
                  <Activity size={36} />
                </div>

                <strong>
                  {overallDensity}
                </strong>

                <span>
                  DENSITY
                </span>

                <small>
                  Current traffic
                </small>

              </div>


              <div className="stat-card">

                <div className="stat-icon">
                  <Route size={36} />
                </div>

                <strong>
                  {busiestRoad.road.toUpperCase()}
                </strong>

                <span>
                  BUSIEST ROAD
                </span>

                <small>
                  {busiestRoad.vehicleCount}
                  {" "}vehicles
                </small>

              </div>


              <div className="stat-card">

                <div className="stat-icon">
                  <Timer size={36} />
                </div>

                <strong>
                  {greenTime}s
                </strong>

                <span>
                  GREEN TIME
                </span>

                <small>
                  Current simulation
                </small>

              </div>

            </div>

          </section>


          {/* TRAFFIC VISUALIZATION */}

          <section className="dashboard-section">

            <div className="section-heading">

              <span>
                ›
              </span>

              <h2>
                TRAFFIC VISUALIZATION
              </h2>

              <div className="heading-lines" />

            </div>


            <div className="traffic-visualization">

              {roadTraffic.map((road) => {

                const width =
                  Math.min(
                    road.vehicleCount * 10,
                    100
                  );


                return (

                  <div
                    className="road"
                    key={road.road}
                  >

                    <div className="road-icon">

                      <CarFront size={20} />

                    </div>


                    <span>
                      {road.road}
                    </span>


                    <div className="traffic-bar">

                      <div
                        className="traffic-fill"
                        style={{
                          width:
                            `${width}%`,
                        }}
                      />

                    </div>


                    <strong>
                      {road.vehicleCount}
                    </strong>

                  </div>

                );

              })}

            </div>

          </section>

        </div>


        {/* ==========================================
            DECISION ENGINE
        ========================================== */}

        <section className="dashboard-section decision-section">

          <div className="section-heading">

            <span>
              ›
            </span>

            <h2>
              ADAPTIVE DECISION ENGINE
            </h2>

            <div className="heading-lines" />

          </div>


          <div className="decision-layout">


            <div className="ai-core">

              <div className="ai-core-icon">
                <BrainCircuit size={52} />
              </div>


              <div>

                <small>
                  CURRENT SIMULATION DECISION
                </small>

                <h3>
                  {displayRoad
                    ? displayRoad.toUpperCase()
                    : "NONE"}
                </h3>

                <p>
                  Live signal state from
                  the simulation.
                </p>

              </div>

            </div>


            <div className="decision-grid">


              <div className="decision-card">

                <small>
                  ACTIVE ROAD
                </small>

                <strong>
                  {displayRoad
                    ? displayRoad.toUpperCase()
                    : "NONE"}
                </strong>

              </div>


              <div className="decision-card">

                <small>
                  CURRENT PHASE
                </small>

                <strong>
                  {displayPhase}
                </strong>

              </div>


              <div className="decision-card">

                <small>
                  REMAINING
                </small>

                <strong>
                  {remainingTime}s
                </strong>

              </div>


              <div className="decision-card">

                <small>
                  PRIORITY SCORE
                </small>

                <strong>
                  {latestSignal?.priority ?? 0}
                </strong>

              </div>

            </div>

          </div>

        </section>


        {/* ==========================================
            ROAD DETAILS
        ========================================== */}

        <section className="dashboard-section">

          <div className="section-heading">

            <span>
              ›
            </span>

            <h2>
              ROAD DETAILS
            </h2>

            <div className="heading-lines" />

          </div>


          <div className="road-details-grid">

            {roadTraffic.map((road) => (

              <div
                className="road-detail-card"
                key={road.road}
              >

                <h3>
                  {road.road.toUpperCase()}
                </h3>


                <div>

                  <span>
                    Vehicles
                  </span>

                  <strong>
                    {road.vehicleCount}
                  </strong>

                </div>


                <div>

                  <span>
                    Density
                  </span>

                  <strong>
                    {road.density}
                  </strong>

                </div>


                <div>

                  <span>
                    Queue
                  </span>

                  <strong>
                    {road.queueLength}
                  </strong>

                </div>


                <div>

                  <span>
                    Waiting
                  </span>

                  <strong>
                    {road.waitingTime}
                  </strong>

                </div>

              </div>

            ))}

          </div>

        </section>


        {/* ==========================================
            SYSTEM STATUS
        ========================================== */}

        <section className="module-strip">


          <div className="module-item active-module">

            <Server size={19} />

            <div>

              <small>
                FRONTEND
              </small>

              <strong>
                ONLINE
              </strong>

            </div>

          </div>


          <div className="module-item active-module">

            <Radio size={19} />

            <div>

              <small>
                API
              </small>

              <strong>
                {connected
                  ? "ONLINE"
                  : "OFFLINE"}
              </strong>

            </div>

          </div>


          <div className="module-item active-module">

            <Database size={19} />

            <div>

              <small>
                BACKEND
              </small>

              <strong>
                {connected
                  ? "LIVE"
                  : "OFFLINE"}
              </strong>

            </div>

          </div>


          <div className="module-item active-module">

            <Activity size={19} />

            <div>

              <small>
                TRAFFIC DATA
              </small>

              <strong>
                LIVE
              </strong>

            </div>

          </div>


          <div className="module-item">

            <Clock3 size={19} />

            <div>

              <small>
                LAST UPDATE
              </small>

              <strong>
                {updateTime}
              </strong>

            </div>

          </div>


        </section>

      </main>

    </div>
  );
}


export default App;