// components/CallLogs.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function CallLogs() {
  const [callLogs, setCallLogs] = useState([
    { id: 1, name: 'Test Call', phone: '+91 5415115451', status: 'answered', duration: '2m 1s', startTime: '11/27/2023, 4:03 PM' },
    { id: 2, name: 'Harsh', phone: '+91 5415115451', status: 'failed', duration: '0s', startTime: '11/27/2023, 35:5 PM' },
    { id: 3, name: 'Harsh21651', phone: '+91 5415115451', status: 'busy', duration: '0s', startTime: '11/27/2023, 35:0 PM' },
    { id: 4, name: 'Test Call', phone: '+91 5415115451', status: 'answered', duration: '45s', startTime: '11/27/2023, 23:0 PM' },
    { id: 5, name: 'Amit', phone: '+91 5415115452', status: 'answered', duration: '1m 20s', startTime: '11/27/2023, 21:5 PM' },
    { id: 6, name: 'Rahul', phone: '+91 5415115453', status: 'failed', duration: '0s', startTime: '11/27/2023, 22:0 PM' },
    { id: 7, name: 'Sneha', phone: '+91 5415115454', status: 'busy', duration: '0s', startTime: '11/27/2023, 14:5 PM' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'answered': return '#38a169';
      case 'failed': return '#e53e3e';
      case 'busy': return '#ed8936';
      default: return '#718096';
    }
  };

  const filteredLogs = callLogs.filter(log => {
    const matchesSearch = 
      log.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.phone.includes(searchTerm);
    
    const matchesStatus = 
      statusFilter === 'all' || 
      log.status.toLowerCase() === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleDeleteLog = (id) => {
    if (window.confirm('Are you sure you want to delete this call log?')) {
      setCallLogs(callLogs.filter(log => log.id !== id));
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all call logs? This action cannot be undone.')) {
      setCallLogs([]);
    }
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Phone Number', 'Status', 'Duration', 'Start Time'];
    const csvContent = [
      headers.join(','),
      ...callLogs.map(log => [
        log.name,
        log.phone,
        log.status,
        log.duration,
        log.startTime
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'call_logs.csv';
    a.click();
    window.URL.revokeObjectURL(url);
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
              <Link to="/call-statistics" className="sidebar-item">
                Call Statistics
              </Link>
              <Link to="/caller-list" className="sidebar-item">
                Caller List
              </Link>
              <Link to="/call-logs" className="sidebar-item active">
                Call Logs
              </Link>
              <Link to="/dashboard" className="sidebar-item">
                Dashboard
              </Link>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="content-section">
            <h2>Call Logs</h2>
            
            <div className="call-logs-controls">
              <div className="total-logs">
                Total: {callLogs.length}
              </div>
              
              <div className="filters-section">
                <div className="search-box">
                  <input
                    type="text"
                    placeholder="Search by name or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                </div>
                
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="status-filter"
                >
                  <option value="all">All Status</option>
                  <option value="answered">Answered</option>
                  <option value="failed">Failed</option>
                  <option value="busy">Busy</option>
                </select>
                
                <button className="action-btn export" onClick={exportToCSV}>
                  Export CSV
                </button>
                <button className="action-btn clear" onClick={handleClearAll}>
                  Clear All
                </button>
              </div>
            </div>

            <div className="call-logs-table">
              <table>
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>PHONE NUMBER</th>
                    <th>STATUS</th>
                    <th>DURATION</th>
                    <th>START TIME</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log) => (
                      <tr key={log.id}>
                        <td>
                          <div className="caller-name">
                            {log.name}
                          </div>
                        </td>
                        <td>{log.phone}</td>
                        <td>
                          <span 
                            className="status-badge"
                            style={{ backgroundColor: getStatusColor(log.status) }}
                          >
                            {log.status}
                          </span>
                        </td>
                        <td>
                          <div className="duration-cell">
                            {log.duration}
                          </div>
                        </td>
                        <td>{log.startTime}</td>
                        <td>
                          <button 
                            className="action-icon"
                            onClick={() => handleDeleteLog(log.id)}
                            title="Delete"
                          >
                            ✕
                          </button>
                          <button 
                            className="action-icon view"
                            title="View Details"
                          >
                            ›
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="no-data">
                        No call logs found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              
              {filteredLogs.length > 0 && (
                <div className="results-info">
                  Showing {filteredLogs.length} of {callLogs.length} results
                </div>
              )}
            </div>

            <div className="stats-summary">
              <div className="stat-card">
                <div className="stat-number">{callLogs.filter(l => l.status === 'answered').length}</div>
                <div className="stat-label">Answered Calls</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{callLogs.filter(l => l.status === 'failed').length}</div>
                <div className="stat-label">Failed Calls</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{callLogs.filter(l => l.status === 'busy').length}</div>
                <div className="stat-label">Busy Calls</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">
                  {callLogs.reduce((total, log) => {
                    const minutes = log.duration.includes('m') ? 
                      parseInt(log.duration.split('m')[0]) * 60 : 0;
                    const seconds = log.duration.includes('s') ? 
                      parseInt(log.duration.split('s')[0].split('m ').pop() || log.duration.split('s')[0]) : 0;
                    return total + minutes + seconds;
                  }, 0)}s
                </div>
                <div className="stat-label">Total Duration</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CallLogs;