import React, { useState } from 'react';
import axios from 'axios';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './TeamDashBoard.css'; // Make sure to create and link this CSS file

const TeamDashboard = () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const navigate = useNavigate();  // Hook for navigation

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Start Date:', startDate, 'End Date:', endDate);
    
        try {
            const response = await axios.get(`http://localhost:5000/time`, {
                params: {
                    startDate: startDate,
                    endDate: endDate
                }
            });
            console.log(response.data);
            // Optionally store this data in state or pass it to another component for visualization
            navigate('/TeamAverageWorkingHours', { state: { timeLogs: response.data } });
        } catch (error) {
            console.error('Failed to fetch time logs:', error);
        }
    };    

    return (
        <div className="dashboard-container">
            <h1>Team Dashboard</h1>
            <p>Choose Start and End date from the calendar to visualize team members who work at that particular time range.</p>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="startDate">Start Date:</label>
                    <input
                        id="startDate"
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="endDate">End Date:</label>
                    <input
                        id="endDate"
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </div>
                <button type="submit">Enter</button>
            </form>
        </div>
    );
};

export default TeamDashboard;
