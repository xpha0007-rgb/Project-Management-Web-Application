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
            <div className="box-container">
                <label htmlFor="name-box" className="name-label">Member Name</label>
                <div id="name-box" className="info-box">
                    <p>John Doe</p> {/* Replace this with dynamic content if necessary */}
                </div>
            </div>

            {/* Time section */}
            <div className="box-container">
                <label htmlFor="time-box" className="time-label">Average Working Hours</label>
                <div id="time-box" className="info-box">
                    <p>35 hours/week</p> {/* Replace this with dynamic content if necessary */}
                </div>
            </div>
            <button onClick={handleReturn}>Return</button>
        </div>
    );
};

export default MemberAverageWorkingHours;
