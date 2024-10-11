import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MemberDashBoard.css'; // Make sure to create and link this CSS file

const MemberDashBoard = () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const navigate = useNavigate();  // Hook for navigation

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logic here, after which you navigate
        console.log('Start Date:', startDate, 'End Date:', endDate);
        navigate('/MemberAverageWorkingHours'); // Navigate to the desired route
    };

    return (
        <div className="dashboard-container">
            <h1>Team Dashboard</h1>
            <p>Choose Start and End date from the calendar to visualize your dedicated work time at that particular time range.</p>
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

export default MemberDashBoard;
