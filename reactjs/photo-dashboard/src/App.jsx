// App.js
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import "./App.css";

// Import components
import Dashboard from "./Dashboard";
import CallStatistics from "./CallStatistics";
import CallerList from "./CallerList";
import CallLogs from "./Calllogs";

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/call-statistics" element={<CallStatistics />} />
          <Route path="/caller-list" element={<CallerList />} />
          <Route path="/call-logs" element={<CallLogs />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;