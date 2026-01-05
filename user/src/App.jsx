// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from "./components/auth/Login.jsx";
import Register from "./components/auth/Register.jsx";
import Dashboard from "./components/dashboard/Dashboard.jsx";
import DispatchCenter from "./components/dispatch/DispatchCenter.jsx";
import HospitalNetwork from "./components/hospital/HospitalNetwork.jsx";
import TrafficMonitor from "./components/Traffic/TrafficMonitor.jsx";
import LiveTracking from "./components/tracking/LiveTracking.jsx";
import AnalyticsCenter from "./components/analytics/AnalyticsCenter.jsx";
import Personnel from "./components/personnel/Personnel.jsx";
import History from "./components/history/History.jsx";
import Reports from "./components/reports/Reports.jsx";
import SettingsCenter from './components/settings/SettingsCenter';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dispatch" element={<DispatchCenter />} />
          <Route path="/hospital-dashboard" element={<HospitalNetwork />} />
          <Route path="/traffic-monitor" element={<TrafficMonitor />} />
          <Route path="/live-tracking" element={<LiveTracking />} />
          <Route path="/analytics" element={<AnalyticsCenter />} />
          <Route path="/personnel" element={<Personnel />} />
          <Route path="/history" element={<History />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<SettingsCenter />} />
          <Route path="/dispatcher-dashboard" element={<div>Dispatcher Dashboard - Coming Soon</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;