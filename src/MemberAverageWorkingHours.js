import React from 'react';
import './MemberAverageWorkingHours.css';
import { useNavigate } from 'react-router-dom';

const MemberAverageWorkingHours = () => {
    const navigate = useNavigate();

    const handleReturn = () => {
        navigate('/MemberDashBoard');
      };


    return (
        <div className="user-board">
            <h1>Dashboard</h1>

            {/* Name section */}
            <div className="user-box-container">
                <label htmlFor="user-name-box" className="user-name-label">Member Name</label>
                <div id="user-name-box" className="user-info-box">
                    <p>John Doe</p> {/* Replace this with dynamic content if necessary */}
                </div>
            </div>

            {/* Time section */}
            <div className="user-box-container">
                <label htmlFor="user-time-box" className="user-time-label">Average Working Hours</label>
                <div id="user-time-box" className="user-info-box">
                    <p>35 hours/week</p> {/* Replace this with dynamic content if necessary */}
                </div>
            </div>
            <user-button onClick={handleReturn}>Return</user-button>
        </div>
    );
};

export default MemberAverageWorkingHours;
