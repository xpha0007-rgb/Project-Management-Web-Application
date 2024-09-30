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
    
        try {
            const response = await axios.get('http://localhost:5000/sprint', {
                headers: {
                    'Content-Type': 'application/json',
                    'username': username,
                },
            });
    
            const existingSprints = response.data;
    
            // Check if the new sprint overlaps with any existing sprints
            const hasOverlap = existingSprints.some(sprint => {
                const existingStartDate = new Date(sprint.startDate);
                const existingEndDate = new Date(sprint.endDate);
                const newStartDate = new Date(startDate);
                const newEndDate = new Date(endDate);
    
                return (
                    (newStartDate >= existingStartDate && newStartDate <= existingEndDate) ||
                    (newEndDate >= existingStartDate && newEndDate <= existingEndDate) ||
                    (newStartDate <= existingStartDate && newEndDate >= existingEndDate)
                );
            });
    
            if (hasOverlap) {
                setError('The new sprint overlaps with an existing sprint.');
                setShowPopup(true);
                return;
            }
    
            // Automatically set sprint status based on start date
            const today = new Date().toISOString().split('T')[0];
            const initialStatus = startDate === today ? 'In progress' : sprintStatus;
    
            
            const sprintData = {
                sprintName,
                startDate,
                endDate,
                sprintStatus: initialStatus,
                username,
            };
    
            const saveResponse = await axios.post('http://localhost:5000/sprint/add', sprintData, {
                headers: {
                    'Content-Type': 'application/json',
                    'username': username,
                },
            });
    
            console.log('Sprint saved successfully:', saveResponse.data);
            alert('Sprint saved successfully!');
            navigate('/sprint-backlog');
    
        } catch (error) {
            console.error('Error checking or saving sprint:', error);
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