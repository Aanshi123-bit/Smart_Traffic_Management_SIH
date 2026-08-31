import { useEffect, useMemo, useState } from "react";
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

const API_URL = "http://localhost:4000";

const ROADS = ["North", "East", "South", "West"];

const emptySignals = {
  North: "RED",
  East: "RED",
  South: "RED",
  West: "RED",
};

function App() {
  const [traffic, setTraffic] = useState([]);
  const [signalHistory, setSignalHistory] = useState([]);

  const [connected, setConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  // Displayed signal state
  const [displayRoad, setDisplayRoad] = useState(null);
  const [displayPhase, setDisplayPhase] = useState("RED");
  const [remainingTime, setRemainingTime] = useState(0);

  // --------------------------------------------------
  // FETCH DATA FROM BACKEND
  // --------------------------------------------------

  useEffect(() => {
    let stopped = false;
    let fetching = false;

    const fetchData = async () => {
      if (fetching) return;

      fetching = true;

      try {
        const [trafficResponse, signalResponse] =
          await Promise.all([
            fetch(`${API_URL}/api/traffic`, {
              cache: "no-store",
            }),

            fetch(`${API_URL}/api/traffic/signals`, {
              cache: "no-store",
            }),
          ]);

        const trafficResult =
          await trafficResponse.json();

        const signalResult =
          await signalResponse.json();

        if (stopped) return;

        if (
          trafficResult.success &&
          Array.isArray(trafficResult.data)
        ) {
          setTraffic(trafficResult.data);
        }

        if (
          signalResult.success &&
          Array.isArray(signalResult.data)
        ) {
          setSignalHistory(signalResult.data);
        }

        setConnected(true);
        setLastUpdate(new Date());
      } catch (error) {
        console.error(
          "Dashboard data error:",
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

    // Read backend continuously
    const interval = setInterval(
      fetchData,
      100
    );

    return () => {
      stopped = true;
      clearInterval(interval);
    };
  }, []);

  // --------------------------------------------------
  // LATEST SIGNAL
  // --------------------------------------------------

  const latestSignal =
    signalHistory.length > 0
      ? signalHistory[0]
      : null;

  const backendRoad =
    latestSignal?.greenRoad
      ? latestSignal.greenRoad.toLowerCase()
      : null;

  const greenTime =
    Number(latestSignal?.greenTime) || 10;

  // --------------------------------------------------
  // SIGNAL SEQUENCE
  //
  // GREEN
  //   ↓
  // YELLOW for 2 seconds
  //   ↓
  // RED
  //
  // The next GREEN comes from the backend.
  // --------------------------------------------------

  useEffect(() => {
    if (!backendRoad) {
      return;
    }

    // Start a new sequence only when the
    // backend selects a different road.
    if (backendRoad === displayRoad) {
      return;
    }

    setDisplayRoad(backendRoad);
    setDisplayPhase("GREEN");
    setRemainingTime(greenTime);

    let secondsLeft = greenTime;

    const countdown = setInterval(() => {
      secondsLeft -= 1;

      if (secondsLeft > 0) {
        setRemainingTime(secondsLeft);
      }
    }, 1000);

    const yellowTimer = setTimeout(() => {
      setDisplayPhase("YELLOW");
      setRemainingTime(2);
    }, greenTime * 1000);

    const redTimer = setTimeout(() => {
      setDisplayPhase("RED");
      setRemainingTime(0);
    }, (greenTime + 2) * 1000);

    return () => {
      clearInterval(countdown);
      clearTimeout(yellowTimer);
      clearTimeout(redTimer);
    };
  }, [
    backendRoad,
    latestSignal?.createdAt,
  ]);

  // --------------------------------------------------
  // SIGNAL DISPLAY
  // --------------------------------------------------

  const signals = useMemo(() => {
    const result = {
      ...emptySignals,
    };

    if (!displayRoad) {
      return result;
    }

    const roadName = ROADS.find(
      (road) =>
        road.toLowerCase() ===
        displayRoad
    );

    if (!roadName) {
      return result;
    }

    result[roadName] = displayPhase;

    return result;
  }, [
    displayRoad,
    displayPhase,
  ]);

  // --------------------------------------------------
  // ROAD TRAFFIC
  // --------------------------------------------------

  const roadTraffic = ROADS.map((road) => {
    const metric = traffic.find(
      (item) =>
        item.road?.toLowerCase() ===
        road.toLowerCase()
    );

    return {
      road,

      vehicleCount:
        Number(metric?.vehicleCount) || 0,

      density:
        metric?.density || "LOW",

      queueLength:
        Number(metric?.queueLength) || 0,

      waitingTime:
        Number(metric?.waitingTime) || 0,

      priorityScore:
        Number(metric?.priorityScore) || 0,

      trafficClass:
        metric?.trafficClass || "LOW",
    };
  });

  // --------------------------------------------------
  // TOTAL VEHICLES
  // --------------------------------------------------

  const totalVehicles =
    roadTraffic.reduce(
      (total, road) =>
        total + road.vehicleCount,
      0
    );

  // --------------------------------------------------
  // BUSIEST ROAD
  // --------------------------------------------------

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

  // --------------------------------------------------
  // OVERALL DENSITY
  // --------------------------------------------------

  let overallDensity = "LOW";

  if (totalVehicles >= 25) {
    overallDensity = "HIGH";
  } else if (totalVehicles >= 10) {
    overallDensity = "MEDIUM";
  }

  // --------------------------------------------------
  // UPDATE TIME
  // --------------------------------------------------

  const updateTime = lastUpdate
    ? lastUpdate.toLocaleTimeString()
    : "--:--:--";

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="app-shell">

      <main className="dashboard">

        {/* HEADER */}

        <header className="dashboard-header">

          <div className="brand-area">

            <div className="traffic-logo">
              🚦
            </div>

            <div>
              <h1>
                SMART TRAFFIC{" "}
                <span>MANAGEMENT</span>
              </h1>

              <p>
                Adaptive Traffic Signal Control
              </p>
            </div>

          </div>

          <div className="header-status">

            <div className="status-box">
              <small>SYSTEM</small>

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
              <small>MODE</small>

              <strong>
                LIVE
              </strong>
            </div>

            <div className="status-box">
              <small>DATA SOURCE</small>

              <strong className="cyan-text">
                BACKEND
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

        {/* TOP METRICS */}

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

        {/* SIGNAL CONTROL */}

        <section className="dashboard-section">

          <div className="section-heading">

            <span>›</span>

            <h2>
              SIGNAL CONTROL
            </h2>

            <div className="heading-lines" />

          </div>

          <div className="signal-grid">

            {ROADS.map((road) => {

              const status =
                signals[road];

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
                  status === "GREEN" && (
                    <p>
                      {remainingTime}s remaining
                    </p>
                  )}

                  {isActive &&
                  status === "YELLOW" && (
                    <p>
                      Changing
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

        {/* MAIN GRID */}

        <div className="main-grid">

          {/* TRAFFIC STATISTICS */}

          <section className="dashboard-section">

            <div className="section-heading">

              <span>›</span>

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
                  Latest backend count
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
                  {busiestRoad.vehicleCount} vehicles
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
                  Latest backend decision
                </small>

              </div>

            </div>

          </section>

          {/* TRAFFIC VISUALIZATION */}

          <section className="dashboard-section">

            <div className="section-heading">

              <span>›</span>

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

        {/* DECISION ENGINE */}

        <section className="dashboard-section decision-section">

          <div className="section-heading">

            <span>›</span>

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
                  LATEST BACKEND DECISION
                </small>

                <h3>
                  {displayRoad
                    ? displayRoad.toUpperCase()
                    : "NONE"}
                </h3>

                <p>
                  Signal decision received
                  from the existing backend.
                </p>

              </div>

            </div>

            <div className="decision-grid">

              <div className="decision-card">

                <small>
                  SELECTED ROAD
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
                  GREEN TIME
                </small>

                <strong>
                  {greenTime}s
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

        {/* ROAD DETAILS */}

        <section className="dashboard-section">

          <div className="section-heading">

            <span>›</span>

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

        {/* SYSTEM STATUS */}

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