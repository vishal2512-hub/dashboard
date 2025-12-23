// components/CallerList.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function CallerList() {
  const [newCaller, setNewCaller] = useState({
    name: '',
    phone: '',
    priority: '5',
    notes: ''
  });

  const [callers, setCallers] = useState([
    { id: 1, name: 'Harsh', phone: '+91 2044408987', status: 'pending', retries: 0, priority: 2, notes: 'N/A' },
    { id: 2, name: 'Amit', phone: '+91 9876543210', status: 'pending', retries: 1, priority: 2, notes: 'Callback req' },
    { id: 3, name: 'Sarah', phone: '+91 8888888888', status: 'Answered', retries: 0, priority: 1, notes: 'Interested' },
    { id: 4, name: 'John', phone: '+91 7777777777', status: 'failed', retries: 3, priority: 3, notes: 'Invalid number' },
    { id: 5, name: 'Priya', phone: '+91 6666666666', status: 'pending', retries: 0, priority: 2, notes: 'N/A' },
    { id: 6, name: 'Rahul', phone: '+91 5555555555', status: 'Answered', retries: 0, priority: 1, notes: 'Follow up' },
    { id: 7, name: 'Sneha', phone: '+91 4444444444', status: 'pending', retries: 0, priority: 2, notes: 'N/A' },
    { id: 8, name: 'Vikram', phone: '+91 3333333333', status: 'pending', retries: 1, priority: 2, notes: 'Busy' },
    { id: 9, name: 'Anjali', phone: '+91 2222222222', status: 'Answered', retries: 0, priority: 1, notes: 'N/A' },
    { id: 10, name: 'Rohan', phone: '+91 1111111111', status: 'failed', retries: 2, priority: 3, notes: 'Disconnected' }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCaller({
      ...newCaller,
      [name]: value
    });
  };

  const handleAddCaller = (e) => {
    e.preventDefault();
    if (!newCaller.name || !newCaller.phone) {
      alert('Please fill in required fields');
      return;
    }

    const newCallerObj = {
      id: callers.length + 1,
      name: newCaller.name,
      phone: newCaller.phone,
      status: 'pending',
      retries: 0,
      priority: parseInt(newCaller.priority),
      notes: newCaller.notes || 'N/A'
    };

    setCallers([newCallerObj, ...callers]);
    
    setNewCaller({
      name: '',
      phone: '',
      priority: '5',
      notes: ''
    });
    
    alert('Caller added successfully!');
  };

  const handleRemoveCaller = (id) => {
    if (window.confirm('Are you sure you want to remove this caller?')) {
      setCallers(callers.filter(caller => caller.id !== id));
    }
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Phone Number', 'Status', 'Retries', 'Priority', 'Notes'];
    const csvContent = [
      headers.join(','),
      ...callers.map(caller => [
        caller.name,
        caller.phone,
        caller.status,
        caller.retries,
        caller.priority,
        caller.notes
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'caller_list.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleCSVUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const csvText = event.target.result;
      const lines = csvText.split('\n');
      const headers = lines[0].split(',');
      
      const newCallers = [];
      for (let i = 1; i < lines.length; i++) {
        const data = lines[i].split(',');
        if (data.length === headers.length && data[0]) {
          newCallers.push({
            id: callers.length + i,
            name: data[0]?.trim() || '',
            phone: data[1]?.trim() || '',
            status: data[2]?.trim() || 'pending',
            retries: parseInt(data[3]?.trim()) || 0,
            priority: parseInt(data[4]?.trim()) || 5,
            notes: data[5]?.trim() || 'N/A'
          });
        }
      }
      
      if (newCallers.length > 0) {
        setCallers([...newCallers, ...callers]);
        alert(`Successfully imported ${newCallers.length} callers from CSV`);
      } else {
        alert('No valid data found in CSV file');
      }
    };
    reader.readAsText(file);
  };

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'answered': return '#38a169';
      case 'pending': return '#ed8936';
      case 'failed': return '#e53e3e';
      default: return '#718096';
    }
  };

  const getPriorityColor = (priority) => {
    if (priority === 1) return '#38a169';
    if (priority === 2) return '#ed8936';
    if (priority === 3) return '#e53e3e';
    return '#718096';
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
              <Link to="/caller-list" className="sidebar-item active">
                Caller List
              </Link>
              <Link to="/dashboard" className="sidebar-item">
                Dashboard
              </Link>
              <Link to="/call-logs" className="sidebar-item">
                Call Logs
              </Link>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="content-section">
            <h2>Caller List</h2>
            
            <div className="caller-list-controls">
              <div className="total-callers">
                Total: {callers.length} entries
              </div>
              <div className="csv-controls">
                <button className="csv-btn export" onClick={exportToCSV}>
                  Export CSV
                </button>
                <label className="csv-btn import">
                  Import CSV
                  <input 
                    type="file" 
                    accept=".csv" 
                    onChange={handleCSVUpload}
                    style={{ display: 'none' }}
                  />
                </label>
                <button 
                  className="csv-btn add-manual"
                  onClick={() => setShowAddForm(!showAddForm)}
                >
                  {showAddForm ? 'Hide Form' : 'Add New Caller'}
                </button>
              </div>
            </div>

            {showAddForm && (
              <div className="add-caller-form">
                <h3>Add a new caller manually</h3>
                <form onSubmit={handleAddCaller}>
                  <div className="form-group">
                    <label>
                      <strong>Phone Number *</strong>
                      <input
                        type="text"
                        name="phone"
                        value={newCaller.phone}
                        onChange={handleInputChange}
                        placeholder="+919876543210"
                        required
                      />
                    </label>
                  </div>
                  
                  <div className="form-group">
                    <label>
                      <strong>Name</strong>
                      <input
                        type="text"
                        name="name"
                        value={newCaller.name}
                        onChange={handleInputChange}
                        placeholder="Rajesh Kumar"
                        required
                      />
                    </label>
                  </div>
                  
                  <div className="form-group">
                    <label>
                      <strong>Priority (0-10)</strong>
                      <div className="priority-input">
                        <input
                          type="range"
                          name="priority"
                          min="0"
                          max="10"
                          value={newCaller.priority}
                          onChange={handleInputChange}
                          className="priority-slider"
                        />
                        <span className="priority-value">{newCaller.priority}</span>
                      </div>
                    </label>
                  </div>
                  
                  <div className="form-group">
                    <label>
                      <strong>Notes</strong>
                      <textarea
                        name="notes"
                        value={newCaller.notes}
                        onChange={handleInputChange}
                        placeholder="Interested in luxury properties"
                        rows="3"
                      />
                    </label>
                  </div>
                  
                  <div className="form-divider"></div>
                  
                  <button type="submit" className="add-btn">
                    Add to List
                  </button>
                </form>
              </div>
            )}

            <div className="caller-list-table">
              <table>
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>PHONE NUMBER</th>
                    <th>STATUS</th>
                    <th>RETRIES</th>
                    <th>PRIORITY</th>
                    <th>NOTES</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {callers.slice(0, 10).map((caller) => (
                    <tr key={caller.id}>
                      <td>
                        <div className="caller-name">
                          {caller.name}
                        </div>
                      </td>
                      <td>{caller.phone}</td>
                      <td>
                        <span 
                          className="status-badge"
                          style={{ backgroundColor: getStatusColor(caller.status) }}
                        >
                          {caller.status}
                        </span>
                      </td>
                      <td>{caller.retries}</td>
                      <td>
                        <span 
                          className="priority-badge"
                          style={{ backgroundColor: getPriorityColor(caller.priority) }}
                        >
                          {caller.priority}
                        </span>
                      </td>
                      <td>{caller.notes}</td>
                      <td>
                        <button 
                          className="remove-btn"
                          onClick={() => handleRemoveCaller(caller.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              <div className="pagination">
                <div className="pagination-info">
                  Showing 1 to {Math.min(10, callers.length)} of {callers.length} results
                </div>
                <div className="pagination-controls">
                  <button className="page-btn" disabled>
                    Previous
                  </button>
                  <button className="page-btn active">1</button>
                  {callers.length > 10 && <button className="page-btn">2</button>}
                  <button className="page-btn" disabled={callers.length <= 10}>
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CallerList;