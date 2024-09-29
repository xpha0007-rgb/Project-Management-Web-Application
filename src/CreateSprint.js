import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import './CreateSprint.css';

const CreateSprint = () => {
  const navigate = useNavigate()
  const [sprintName, setSprintName] = useState('');
  const [sprintStatus, setSprintStatus] = useState('Not started');
  const [startDate, setSprintStartDate] = useState('');
  const [endDate, setSprintEndDate] = useState('');
  const [error, setError] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const username = localStorage.getItem('username');

  const closePopup = () => {
    setShowPopup(false);
  };
  
  const handleCreateSprint = async () => {

    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      setError('End date cannot be earlier than start date.');
      setShowPopup(true);
      return;
    }

    const sprintData = {
      sprintName: sprintName,
      startDate: startDate,
      endDate: endDate,
      sprintStatus: sprintStatus,
      username: username,
      };

      try {
        const response = await axios.post('http://localhost:5000/sprint/add', sprintData, {
            headers: {
                'Content-Type': 'application/json',
                'username': username,  // Pass username in headers
            },
        });

        console.log('Sprint saved successfully:', response.data);
        alert('Sprint saved successfully!');
        navigate('/sprint-backlog');
    } catch (error) {
        console.error('Error saving Sprint:', error);
        alert('Failed to save the Sprint. Please check the console for errors.');
    }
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
                <select value={sprintStatus} onChange={(e) => setSprintStatus(e.target.value)}>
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