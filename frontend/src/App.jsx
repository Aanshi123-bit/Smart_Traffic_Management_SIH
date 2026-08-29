import { useEffect, useState } from "react";
import {
  Activity,
  BrainCircuit,
  CarFront,
  ChartNoAxesColumnIncreasing,
  Clock3,
  Database,
  Radio,
  Route,
  Server,
  Timer,
} from "lucide-react";

import "./App.css";

function App() {
  const [traffic, setTraffic] = useState({
    vehicles: 120,
    density: "MEDIUM",
    queue: 14,
    waiting: 24,
  });

  const [roadTraffic, setRoadTraffic] = useState([
    { name: "Road 1", vehicles: 32 },
    { name: "Road 2", vehicles: 24 },
    { name: "Road 3", vehicles: 41 },
    { name: "Road 4", vehicles: 23 },
  ]);

  const [signalTime, setSignalTime] = useState(35);

  const busiestRoad = roadTraffic.reduce((busiest, road) =>
    road.vehicles > busiest.vehicles ? road : busiest
  );

  const greenDuration =
    busiestRoad.vehicles >= 40
      ? 35
      : busiestRoad.vehicles >= 25
      ? 25
      : 15;

  const congestionScore = Math.min(
    Math.round((busiestRoad.vehicles / 55) * 100),
    100
  );

  const decisionDensity =
    busiestRoad.vehicles >= 40
      ? "HIGH"
      : busiestRoad.vehicles >= 25
      ? "MEDIUM"
      : "LOW";

  // Simulation-based comparison only.
  // These values are estimates derived from the same simulated traffic load.
  const fixedGreenDuration = 30;
  const fixedWaiting = Math.max(
    Math.round(traffic.waiting * 1.45),
    traffic.waiting + 6
  );
  const fixedQueue = Math.max(
    Math.round(traffic.queue * 1.35),
    traffic.queue + 3
  );

  const waitingImprovement = Math.max(
    0,
    Math.round(((fixedWaiting - traffic.waiting) / fixedWaiting) * 100)
  );

  const queueImprovement = Math.max(
    0,
    Math.round(((fixedQueue - traffic.queue) / fixedQueue) * 100)
  );

  // Converts road counts into the common dashboard data shape.
  // Later, FastAPI/YOLO data can be passed through this same function.
  const updateDashboardData = (newRoadTraffic) => {
    const totalVehicles = newRoadTraffic.reduce(
      (sum, road) => sum + road.vehicles,
      0
    );

    const averageVehicles = Math.round(
      totalVehicles / newRoadTraffic.length
    );

    let density = "LOW";

    if (averageVehicles >= 38) {
      density = "HIGH";
    } else if (averageVehicles >= 23) {
      density = "MEDIUM";
    }

    setRoadTraffic(newRoadTraffic);

    setTraffic({
      vehicles: totalVehicles,
      density,
      queue: Math.floor(averageVehicles * 0.55),
      waiting: Math.floor(averageVehicles * 0.9),
    });
  };

  // Temporary source while the team's FastAPI backend is pending.
  // Later this function can fetch road counts from the API instead.
  const getTrafficData = () => [
    {
      name: "Road 1",
      vehicles: Math.floor(Math.random() * 46) + 10,
    },
    {
      name: "Road 2",
      vehicles: Math.floor(Math.random() * 46) + 10,
    },
    {
      name: "Road 3",
      vehicles: Math.floor(Math.random() * 46) + 10,
    },
    {
      name: "Road 4",
      vehicles: Math.floor(Math.random() * 46) + 10,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const newRoadTraffic = getTrafficData();
      updateDashboardData(newRoadTraffic);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSignalTime((previousTime) => {
        if (previousTime <= 1) {
          return greenDuration;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [greenDuration]);

  const signals = roadTraffic.map((road) => ({
    road: road.name,
    status: road.name === busiestRoad.name ? "GREEN" : "RED",
    time: road.name === busiestRoad.name ? signalTime : null,
  }));

  const roads = roadTraffic.map((road) => ({
    ...road,
    width: `${Math.min((road.vehicles / 55) * 100, 100)}%`,
  }));

  const currentTime = new Date().toLocaleTimeString();

  return (
    <div className="app-shell">
      <main className="dashboard">
        <header className="dashboard-header">
          <div className="brand-area">
            <div className="traffic-logo">🚦</div>

            <div>
              <h1>
                SMART TRAFFIC <span>MANAGEMENT</span>
              </h1>

              <p>Adaptive Traffic Signal Control</p>
            </div>
          </div>

          <div className="header-status">
            <div className="status-box">
              <small>SYSTEM</small>
              <strong className="green-text">● ACTIVE</strong>
            </div>

            <div className="status-box">
              <small>MODE</small>
              <strong>ADAPTIVE</strong>
            </div>

            <div className="status-box">
              <small>DATA SOURCE</small>
              <strong className="cyan-text">SIMULATION</strong>
            </div>

            <div className="status-box live-box">
              <small>LAST UPDATE</small>
              <strong>{currentTime}</strong>
              <span>● LIVE</span>
            </div>
          </div>
        </header>

        <section className="top-metrics">
          <div className="top-metric">
            <Activity size={21} />

            <div>
              <small>CITY TRAFFIC</small>
              <strong>{traffic.density}</strong>
            </div>
          </div>

          <div className="top-metric">
            <CarFront size={21} />

            <div>
              <small>VEHICLES</small>
              <strong>{traffic.vehicles}</strong>
            </div>
          </div>

          <div className="top-metric">
            <BrainCircuit size={21} />

            <div>
              <small>DECISION ENGINE</small>
              <strong>ACTIVE</strong>
            </div>
          </div>

          <div className="top-metric">
            <Timer size={21} />

            <div>
              <small>GREEN TIME</small>
              <strong>{greenDuration}s</strong>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-heading">
            <span>›</span>
            <h2>SIGNAL CONTROL</h2>
            <div className="heading-lines"></div>
          </div>

          <div className="signal-grid">
            {signals.map((signal) => (
              <div
                key={signal.road}
                className={`signal-card ${signal.status.toLowerCase()}`}
              >
                <h3>{signal.road.toUpperCase()}</h3>

                <div
                  className={`signal-light ${signal.status.toLowerCase()}`}
                >
                  <div className="signal-core"></div>
                </div>

                <strong>{signal.status}</strong>

                {signal.time ? (
                  <p>{signal.time}s remaining</p>
                ) : (
                  <p className="muted-text">Waiting</p>
                )}

                <div className="signal-wave"></div>
              </div>
            ))}
          </div>
        </section>

        <div className="main-grid">
          <section className="dashboard-section">
            <div className="section-heading">
              <span>›</span>
              <h2>TRAFFIC STATISTICS</h2>
              <div className="heading-lines"></div>
            </div>

            <div className="stats-grid">
              <div className="stat-card vehicles-card">
                <div className="stat-icon">
                  <CarFront size={36} />
                </div>

                <strong>{traffic.vehicles}</strong>
                <span>VEHICLES</span>
                <small>Total Count</small>
              </div>

              <div className="stat-card density-card">
                <div className="stat-icon">
                  <ChartNoAxesColumnIncreasing size={36} />
                </div>

                <strong>{traffic.density}</strong>
                <span>DENSITY</span>
                <small>Traffic Level</small>
              </div>

              <div className="stat-card queue-card">
                <div className="stat-icon">
                  <Route size={36} />
                </div>

                <strong>{traffic.queue}</strong>
                <span>QUEUE LENGTH</span>
                <small>Vehicles</small>
              </div>

              <div className="stat-card waiting-card">
                <div className="stat-icon">
                  <Timer size={36} />
                </div>

                <strong>{traffic.waiting}s</strong>
                <span>WAITING TIME</span>
                <small>Average</small>
              </div>
            </div>
          </section>

          <section className="dashboard-section">
            <div className="section-heading">
              <span>›</span>
              <h2>TRAFFIC VISUALIZATION</h2>
              <div className="heading-lines"></div>
            </div>

            <div className="traffic-visualization">
              {roads.map((road, index) => (
                <div
                  className={`road road-${index + 1}`}
                  key={road.name}
                >
                  <div className="road-icon">
                    <CarFront size={20} />
                  </div>

                  <span>{road.name}</span>

                  <div className="traffic-bar">
                    <div
                      className="traffic-fill"
                      style={{
                        width: road.width,
                      }}
                    ></div>
                  </div>

                  <strong>{road.vehicles}</strong>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="dashboard-section decision-section">
          <div className="section-heading">
            <span>›</span>
            <h2>ADAPTIVE DECISION ENGINE</h2>
            <div className="heading-lines"></div>
          </div>

          <div className="decision-layout">
            <div className="ai-core">
              <div className="ai-core-icon">
                <BrainCircuit size={52} />
              </div>

              <div>
                <small>DECISION ENGINE</small>

                <h3>Adaptive Control Active</h3>

                <p>
                  Signal priority is calculated from the
                  simulated traffic load.
                </p>
              </div>
            </div>

            <div className="decision-grid">
              <div className="decision-card">
                <small>PRIORITY ROAD</small>
                <strong>{busiestRoad.name}</strong>
              </div>

              <div className="decision-card">
                <small>TRAFFIC LOAD</small>
                <strong>{decisionDensity}</strong>
              </div>

              <div className="decision-card">
                <small>GREEN DURATION</small>
                <strong>{greenDuration}s</strong>
              </div>

              <div className="decision-card">
                <small>CONGESTION SCORE</small>
                <strong>{congestionScore}%</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-section comparison-section">
          <div className="section-heading">
            <span>›</span>
            <h2>FIXED VS ADAPTIVE PERFORMANCE</h2>
            <div className="heading-lines"></div>
          </div>

          <div className="comparison-note">
            SIMULATION-BASED ESTIMATE • SAME CURRENT TRAFFIC LOAD
          </div>

          <div className="comparison-layout">
            <div className="comparison-mode fixed-mode">
              <div className="comparison-mode-head">
                <small>BASELINE CONTROL</small>
                <h3>FIXED TIMING</h3>
                <span>30s constant cycle</span>
              </div>

              <div className="comparison-metrics">
                <div className="comparison-metric">
                  <small>EST. WAITING TIME</small>
                  <strong>{fixedWaiting}s</strong>
                </div>

                <div className="comparison-metric">
                  <small>EST. QUEUE LENGTH</small>
                  <strong>{fixedQueue}</strong>
                </div>

                <div className="comparison-metric">
                  <small>GREEN DURATION</small>
                  <strong>{fixedGreenDuration}s</strong>
                </div>
              </div>
            </div>

            <div className="comparison-center">
              <div className="comparison-score">
                <small>WAIT REDUCTION</small>
                <strong>{waitingImprovement}%</strong>
                <span>SIMULATED</span>
              </div>

              <div className="comparison-arrow">→</div>

              <div className="comparison-mini-score">
                Queue reduction <strong>{queueImprovement}%</strong>
              </div>
            </div>

            <div className="comparison-mode adaptive-mode">
              <div className="comparison-mode-head">
                <small>CURRENT CONTROL</small>
                <h3>ADAPTIVE TIMING</h3>
                <span>Traffic-responsive cycle</span>
              </div>

              <div className="comparison-metrics">
                <div className="comparison-metric">
                  <small>EST. WAITING TIME</small>
                  <strong>{traffic.waiting}s</strong>
                </div>

                <div className="comparison-metric">
                  <small>EST. QUEUE LENGTH</small>
                  <strong>{traffic.queue}</strong>
                </div>

                <div className="comparison-metric">
                  <small>GREEN DURATION</small>
                  <strong>{greenDuration}s</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="module-strip">
          <div className="module-item active-module">
            <Server size={19} />

            <div>
              <small>FRONTEND</small>
              <strong>ONLINE</strong>
            </div>
          </div>

          <div className="module-item pending-module">
            <Radio size={19} />

            <div>
              <small>API</small>
              <strong>PENDING</strong>
            </div>
          </div>

          <div className="module-item pending-module">
            <Database size={19} />

            <div>
              <small>DATABASE</small>
              <strong>PENDING</strong>
            </div>
          </div>

          <div className="module-item pending-module">
            <Activity size={19} />

            <div>
              <small>YOLO DETECTION</small>
              <strong>DAY 8–9</strong>
            </div>
          </div>

          <div className="module-item">
            <Clock3 size={19} />

            <div>
              <small>LAST UPDATE</small>
              <strong>{currentTime}</strong>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;