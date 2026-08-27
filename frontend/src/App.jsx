import { useState , useEffect } from "react";
import "./App.css";

function App() {
  const [traffic, setTraffic] = useState({
    vehicles: 42,
    density: "HIGH",
    queue: 18,
    waiting: 32,
  });

  const [roadTraffic, setRoadTraffic] = useState([
  { name: "Road 1", vehicles: 42 },
  { name: "Road 2", vehicles: 18 },
  { name: "Road 3", vehicles: 25 },
  { name: "Road 4", vehicles: 35 },
]);

const [signalTime, setSignalTime] = useState(25);

const busiestRoad = roadTraffic.reduce((busiest, road) => {
  return road.vehicles > busiest.vehicles ? road : busiest;
});

  useEffect(() => {
  const interval = setInterval(() => {
    const vehicles = Math.floor(Math.random() * 50) + 10;

    let density = "LOW";

    if (vehicles >= 40) {
      density = "HIGH";
    } else if (vehicles >= 25) {
      density = "MEDIUM";
    }

    const newRoadTraffic = [
  { name: "Road 1", vehicles: Math.floor(Math.random() * 50) + 10 },
  { name: "Road 2", vehicles: Math.floor(Math.random() * 40) + 5 },
  { name: "Road 3", vehicles: Math.floor(Math.random() * 45) + 5 },
  { name: "Road 4", vehicles: Math.floor(Math.random() * 50) + 5 },
];

setRoadTraffic(newRoadTraffic);
    setTraffic({
      vehicles: vehicles,
      density: density,
      queue: Math.floor(vehicles * 0.4),
      waiting: Math.floor(vehicles * 0.7),
    });
  }, 3000);

  return () => clearInterval(interval);
}, []);

useEffect(() => {
  const timer = setInterval(() => {
    setSignalTime((previousTime) => {
      if (previousTime <= 1) {
        if (busiestRoad.vehicles >= 40) {
          return 35;
        } else if (busiestRoad.vehicles >= 25) {
          return 25;
        } else {
          return 15;
        }
      }

      return previousTime - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [busiestRoad]);

  const signals = roadTraffic.map((road) => {
  return {
    road: road.name,
    status: road.name === busiestRoad.name ? "GREEN" : "RED",
    time: road.name === busiestRoad.name ? signalTime : null,
  };
});

 const roads = roadTraffic.map((road) => ({
  ...road,
  width: `${Math.min(road.vehicles * 2, 100)}%`,
}));

  return (
    <div className="dashboard">

      {/* HEADER */}
      <header className="dashboard-header">
        <h1>🚦 Smart Traffic Management</h1>
        <p>Real-time traffic monitoring & signal optimization</p>
      </header>

      {/* SIGNAL STATUS */}
      <section className="dashboard-section">
        <h2>
          <span>🚥</span> Signal Status
        </h2>

        <div className="signal-grid">
          {signals.map((signal) => (
            <div className="signal-card" key={signal.road}>
              <h3>{signal.road}</h3>

              <div className={`light ${signal.status.toLowerCase()}`}>
                {signal.status === "GREEN" ? "🟢" : "🔴"}
              </div>

              <strong className={signal.status.toLowerCase()}>
                {signal.status}
              </strong>

              {signal.time && (
                <p>{signal.time} seconds remaining</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* TRAFFIC STATISTICS */}
      <section className="dashboard-section">
        <h2>
          <span>📊</span> Traffic Statistics
        </h2>

        <div className="stats-grid">

          <div className="stat-card">
            <span>🚗 Vehicles</span>
            <strong className="blue-value">
              {traffic.vehicles}
            </strong>
          </div>

          <div className="stat-card">
            <span>📊 Density</span>
            <strong className="purple-value">
              {traffic.density}
            </strong>
          </div>

          <div className="stat-card">
            <span>🚧 Queue Length</span>
            <strong className="yellow-value">
              {traffic.queue}
            </strong>
          </div>

          <div className="stat-card">
            <span>⏱ Waiting Time</span>
            <strong className="cyan-value">
              {traffic.waiting}s
            </strong>
          </div>

        </div>
      </section>

      {/* TRAFFIC VISUALIZATION */}
      <section className="dashboard-section visualization-section">
        <h2>
          <span>📈</span> Traffic Visualization
        </h2>

        <div className="traffic-visualization">

          {roads.map((road) => (
            <div className="road" key={road.name}>

              <div className="road-label">
                <span>{road.name}</span>
                <strong>{road.vehicles} vehicles</strong>
              </div>

              <div className="traffic-bar">
                <div
                  className="traffic-fill"
                  style={{ width: road.width }}
                ></div>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="dashboard-footer">
        <span>
          🟢 System Status: <strong>Active</strong>
        </span>

        <span>
          🕒 Last Updated: {new Date().toLocaleTimeString()}
        </span>

        <span>
          🔄 Auto Refresh: <strong>ON</strong>
        </span>
      </footer>

    </div>
  );
}

export default App;