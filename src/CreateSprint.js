import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import './CreateSprint.css';

const CreateSprint = () => {
  const navigate = useNavigate()
  const [sprintName, setSprintName] = useState('');
  const [status, setSprintStatus] = useState('Not started');
  const [startDate, setSprintStartDate] = useState('');
  const [endDate, setSprintEndDate] = useState('');
  const [error, setError] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const closePopup = () => {
    setShowPopup(false);
  };

  const handleCreateSprint = (e) => {
    
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      setError('End date cannot be earlier than start date.');
      setShowPopup(true);
      return;
    }

    navigate('/');
    console.log("Sprint Created");
  };

  return (
    <div className="create-sprint-wrapper">
        <div className="create-sprint-container">
        <h2>Create Sprint</h2>
            <div className="create-sprint-grid">
            
            <div className="sprint-field-container">
                <label>Sprint Name:</label>
                <input
                type="text"
                value={sprintName}
                onChange={(e) => setSprintName(e.target.value)}
                />
            </div>

            
            <div className="sprint-field-container">
                <label>Status:</label>
                <select value={status} onChange={(e) => setSprintStatus(e.target.value)}>
                <option value="Not started">Not started</option>
                <option value="In progress">In progress</option>
                <option value="Completed">Completed</option>
                </select>
            </div>

            
            <div className="sprint-field-container">
                <label>Sprint Start Date:</label>
                <input
                type="date"
                value={startDate}
                onChange={(e) => setSprintStartDate(e.target.value)}
                />
            </div>

            
            <div className="sprint-field-container">
                <label>Sprint End Date:</label>
                <input
                type="date"
                value={endDate}
                onChange={(e) => setSprintEndDate(e.target.value)}
                />
            </div>
            </div>

            <button type="submit" className="create-sprint-button" onClick={handleCreateSprint}>Create Sprint</button>

            {showPopup && (
              <div className="popup-overlay">
                <div className="popup-content">
                  <p>{error}</p>
                  <button onClick={closePopup}>Close</button>
                </div>
              </div>
            )}
            
        </div>
    </div>
  );
};

export default CreateSprint;