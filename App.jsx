import React, { useState, useEffect } from "react";
import "./App.css";
import MapView from "./components/MapView";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import BottomBar from "./components/BottomBar";
import SensorPanel from "./components/SensorPanel";
import { sensors, stats, recentAlerts } from "./data/fakeData";

function App() {
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [liveData, setLiveData] = useState(sensors);
  const [alerts, setAlerts] = useState(recentAlerts);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("alerts"); // alerts | sensors | pipes

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      setLiveData((prev) =>
        prev.map((s) => ({
          ...s,
          pressure: Math.max(0.3, s.pressure + (Math.random() - 0.5) * 0.1),
          flow: Math.max(0, s.flow + (Math.random() - 0.5) * 0.5),
          anomalyScore: Math.min(
            1,
            Math.max(0, s.anomalyScore + (Math.random() - 0.5) * 0.02)
          ),
          lastUpdate: new Date().toLocaleTimeString("fa-IR"),
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredSensors = liveData.filter((s) => {
    if (activeFilter === "all") return true;
    return s.status === activeFilter;
  });

  return (
    <div className="app">
      <TopBar
        currentTime={currentTime}
        stats={stats}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="main-layout">
        {sidebarOpen && (
          <Sidebar
            sensors={liveData}
            alerts={alerts}
            stats={stats}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            selectedSensor={selectedSensor}
            setSelectedSensor={setSelectedSensor}
          />
        )}

        <div className="map-container">
          <MapView
            sensors={filteredSensors}
            selectedSensor={selectedSensor}
            setSelectedSensor={setSelectedSensor}
          />
        </div>

        {selectedSensor && (
          <SensorPanel
            sensor={selectedSensor}
            onClose={() => setSelectedSensor(null)}
          />
        )}
      </div>

      <BottomBar stats={stats} />
    </div>
  );
}

export default App;
