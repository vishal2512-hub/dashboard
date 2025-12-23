// components/CallStatistics.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function CallStatistics() {
  const [callStats, setCallStats] = useState({
    successRate: 0.0,
    answered: 0,
    noAnswer: 0,
    buy: 0,
    failed: 0,
    totalTime: '0 min',
    avgDuration: '0.0 min'
  });

  const simulateActiveCampaign = () => {
    setCallStats({
      successRate: 67.5,
      answered: 8,
      noAnswer: 3,
      buy: 2,
      failed: 1,
      totalTime: '47 min',
      avgDuration: '5.9 min'
    });
  };

  const resetStats = () => {
    setCallStats({
      successRate: 0.0,
      answered: 0,
      noAnswer: 0,
      buy: 0,
      failed: 0,
      totalTime: '0 min',
      avgDuration: '0.0 min'
    });
  };

  return (
    <div className="dashboard">
      <div className="header">
        <h1>CALL ANALYTICS DASHBOARD</h1>
        <p>Manage calls, callers, and agent configuration</p>
      </div>

      <div className="main-container">
        <div className="sidebar">
          <div className="sidebar-section">
            <h2>Campaign & Config</h2>
            <div className="sidebar-items">
              <Link to="/call-statistics" className="sidebar-item active">
                Call Statistics
              </Link>
              <Link to="/dashboard" className="sidebar-item">
                Dashboard
              </Link>
              <Link to="/caller-list" className="sidebar-item">
                Caller List
              </Link>
              <Link to="/call-logs" className="sidebar-item">
                Call Logs
              </Link>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="content-section">
            <h2>Call Statistics</h2>
            
            <div className="success-rate-card">
              <div className="success-rate-header">
                <span className="success-rate-title">Calls Made Today</span>
                <div className="success-rate-value">
                  <span className="success-rate-number">{callStats.successRate}%</span>
                  <span className="success-rate-label">Success Rate</span>
                </div>
              </div>
              <div className="divider"></div>
            </div>

            <div className="stats-grid">
              <div className="stats-card">
                <h3>CALL STATUS BREAKDOWN</h3>
                <div className="status-list">
                  <div className="status-item">
                    <span className="status-label">Answered:</span>
                    <span className="status-value">{callStats.answered}</span>
                  </div>
                  <div className="status-item">
                    <span className="status-label">No Answer:</span>
                    <span className="status-value">{callStats.noAnswer}</span>
                  </div>
                  <div className="status-item">
                    <span className="status-label">Buy:</span>
                    <span className="status-value">{callStats.buy}</span>
                  </div>
                  <div className="status-item">
                    <span className="status-label">Failed:</span>
                    <span className="status-value">{callStats.failed}</span>
                  </div>
                </div>
              </div>

              <div className="stats-card">
                <div className="time-section">
                  <h3>Total Time</h3>
                  <div className="time-value">{callStats.totalTime}</div>
                </div>
                <div className="divider-small"></div>
                <div className="duration-section">
                  <div className="duration-value">{callStats.avgDuration}</div>
                  <div className="duration-label">Avg Duration<br />Per answered</div>
                </div>
              </div>
            </div>

            <div className="demo-controls">
              <button className="demo-btn" onClick={simulateActiveCampaign}>
                Simulate Active Campaign
              </button>
              <button className="demo-btn reset" onClick={resetStats}>
                Reset Statistics
              </button>
            </div>

            <div className="credit">Made by Shreys</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CallStatistics;