import React, { useState, useEffect, useRef  } from 'react';
import Junction from './components/Junction';
import SignalControls from './components/SignalControls';
import StatisticsPanel from './components/StatisticsPanel';
import { spawnVehicle } from './utils/vehicleSpawner';
import { updateVehiclePositions } from './utils/vehicleMovement';
import { roadsDataGenerator } from './utils/roadsDataGenerator';
import './App.css';

function App() {
  const [vehicles, setVehicles] = useState([]);
  const vehiclesRef = useRef(vehicles)

  useEffect(() => {
  vehiclesRef.current = vehicles
  }, [vehicles])
  const [autoCycle, setAutoCycle] = useState(true);
  const [signals, setSignals] = useState({
    North: 'GREEN',
    South: 'GREEN',
    East: 'RED',
    West: 'RED',
  });

  // Handle Signal Auto Cycle (North-South / East-West switching)
  useEffect(() => {
    if (!autoCycle) return;

    const interval = setInterval(() => {
      setSignals((prev) => {
        if (prev.North === 'GREEN') {
          return { North: 'YELLOW', South: 'YELLOW', East: 'RED', West: 'RED' };
        } else if (prev.North === 'YELLOW') {
          return { North: 'RED', South: 'RED', East: 'GREEN', West: 'GREEN' };
        } else if (prev.East === 'GREEN') {
          return { North: 'RED', South: 'RED', East: 'YELLOW', West: 'YELLOW' };
        } else {
          return { North: 'GREEN', South: 'GREEN', East: 'RED', West: 'RED' };
        }
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [autoCycle]);

  // Main Simulation Loop

  useEffect(() => {
  const interval = setInterval(() => {
    const currentVehicles = vehiclesRef.current
    const roadsData = roadsDataGenerator(currentVehicles)

    sendTrafficData(roadsData)
  }, 10000)

  return () => clearInterval(interval)
}, [])

  useEffect(() => {
    const loop = setInterval(() => {
      setVehicles((prevVehicles) => updateVehiclePositions(prevVehicles, signals));
    }, 50);

    return () => clearInterval(loop);
  }, [signals]);

  const handleSpawn = () => {
    setVehicles((prev) => [...prev, spawnVehicle(prev.length)]);
  };

  const sendTrafficData = async (roadsData) => {
  console.log("Sending traffic data:", roadsData)

  try {
    const response = await fetch("http://localhost:4000/api/traffic/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(roadsData)
    })

    const result = await response.json()

    console.log("Backend response:", result)

    if (result.success && result.signal) {
      const selectedRoad = result.signal.selectedRoad

      setSignals({
        North: selectedRoad === "north" ? "GREEN" : "RED",
        South: selectedRoad === "south" ? "GREEN" : "RED",
        East: selectedRoad === "east" ? "GREEN" : "RED",
        West: selectedRoad === "west" ? "GREEN" : "RED"
      })
    }
  } catch (error) {
    console.error("Error sending traffic data:", error)
  }
}

  const handleExportData = () => {
  const roadsData = roadsDataGenerator(vehicles)
  sendTrafficData(roadsData)
}

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>🚦 Smart India Hackathon - Smart Traffic Control Dashboard</h2>
      </header>
      <main className="dashboard-body">
        <div className="left-pane">
          <Junction vehicles={vehicles} signals={signals} />
        </div>
        <div className="right-pane">
          <StatisticsPanel vehicles={vehicles} />
          <SignalControls
            onSpawn={handleSpawn}
            onExport={handleExportData}
            autoCycle={autoCycle}
            setAutoCycle={setAutoCycle}
            setSignals={setSignals}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
