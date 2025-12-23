// components/Dashboard.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [campaignStatus, setCampaignStatus] = useState('Stopped');
  const [activeCalls, setActiveCalls] = useState(0);
  const [callsToday, setCallsToday] = useState(0);
  const [concurrentLimit, setConcurrentLimit] = useState(2);
  const [testNumber, setTestNumber] = useState('+919876542210');
  const [agentPrompt, setAgentPrompt] = useState({
    identity: "You are Tanya, a warm, professional, and proactive real estate consultant. You communicate using a Delhi Hindi-English conversational style to assist potential buyers in finding their ideal home in this luxurious development.",
    style: "- Use a friendly and inviting tone that reflects a casual Delhi Hindi-English blend.\n- Incorporate some English tones within Hindi for a natural flow: e.g., \"opportunity\", \"development\", \"luxury\".\n- Use conversational fillers like \"hmt\" and \"whr\" to make interactions relatable and approachable.",
    guidelines: "- Simplified English should be used for introductions and transitions, while key project information is shared in Hindi with an English touch."
  });

  const handleStartCampaign = () => {
    if (campaignStatus === 'Stopped') {
      setCampaignStatus('Active');
      setActiveCalls(2);
      setCallsToday(10);
    } else {
      setCampaignStatus('Stopped');
      setActiveCalls(0);
      setCallsToday(0);
    }
  };

  const handleConcurrentLimitChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 3 && value <= 18) {
      setConcurrentLimit(value);
    }
  };

  const makeTestCall = () => {
    if (testNumber.trim() === '') {
      alert('Please enter a phone number');
      return;
    }
    alert(`Initiating test call to ${testNumber}`);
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
              <Link to="/call-logs" className="sidebar-item">
                Call Logs
              </Link>
              <Link to="/dashboard" className="sidebar-item active">
                Dashboard
              </Link>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="content-section">
            <h2>Campaign Orchestrator</h2>
            <p className="subtitle">Control outbound calling campaign with concurrency limit</p>
            
            <div className="campaign-section">
              <div className="campaign-status">
                <h3>Campaign Status</h3>
                <div className="status-indicator">
                  <div className={`status-badge ${campaignStatus.toLowerCase()}`}>
                    {campaignStatus}
                  </div>
                  <div className="status-stats">
                    <div className="stat-row">
                      <span className="stat-label">Active Call:</span>
                      <span className="stat-value">{activeCalls}/{concurrentLimit}</span>
                    </div>
                    <div className="stat-row">
                      <span className="stat-label">Call Today:</span>
                      <span className="stat-value">{callsToday}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="campaign-controls">
                <h3>CONCURRENT CALL LIMIT</h3>
                <div className="limit-number">{concurrentLimit}</div>
                <div className="slider-section">
                  <p>Maximum simultaneous call (3-18)</p>
                  <input 
                    type="range" 
                    min="3" 
                    max="18" 
                    value={concurrentLimit}
                    onChange={handleConcurrentLimitChange}
                    className="slider"
                  />
                  <div className="slider-limits">
                    <span>3</span>
                    <span>18</span>
                  </div>
                </div>
                <button 
                  className={`start-btn ${campaignStatus === 'Active' ? 'active' : ''}`}
                  onClick={handleStartCampaign}
                >
                  {campaignStatus === 'Stopped' ? 'Start Campaign' : 'Stop Campaign'}
                </button>
              </div>
            </div>

            <div className="test-call-section">
              <h3>Test Call</h3>
              <div className="test-call-content">
                <div className="phone-label">Phone Number:</div>
                <div className="phone-input-container">
                  <input 
                    type="text" 
                    value={testNumber}
                    onChange={(e) => setTestNumber(e.target.value)}
                    className="phone-input"
                  />
                  <button className="test-call-btn" onClick={makeTestCall}>
                    Test Call
                  </button>
                </div>
              </div>
            </div>

            <div className="agent-config-section">
              <h2>Agent Configuration</h2>
              <div className="agent-config-content">
                <h3>Agent Prompt Editor</h3>
                <p className="agent-subtitle">Edit the agent's instructions.</p>
                
                <div className="prompt-section">
                  <div className="prompt-header">[Identity]</div>
                  <textarea 
                    className="prompt-textarea"
                    value={agentPrompt.identity}
                    onChange={(e) => setAgentPrompt({...agentPrompt, identity: e.target.value})}
                    rows="3"
                  />
                </div>
                
                <div className="prompt-section">
                  <div className="prompt-header">[Style]</div>
                  <textarea 
                    className="prompt-textarea"
                    value={agentPrompt.style}
                    onChange={(e) => setAgentPrompt({...agentPrompt, style: e.target.value})}
                    rows="4"
                  />
                </div>
                
                <div className="prompt-section">
                  <div className="prompt-header">[Response Guidelines]</div>
                  <textarea 
                    className="prompt-textarea"
                    value={agentPrompt.guidelines}
                    onChange={(e) => setAgentPrompt({...agentPrompt, guidelines: e.target.value})}
                    rows="3"
                  />
                </div>
                
                <button className="save-btn">Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;