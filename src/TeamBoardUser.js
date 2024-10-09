import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TeamBoardUser.css';

const TeamBoardUser = () => {
    const navigate = useNavigate();

    return (
        <div className="team-board-container">
            <div className = "user-team-board-box">
                <h1>Team Board</h1>
                <p>User Action:</p>
                <button onClick={() =>  navigate('/MemberDashBoard')}>Member Dashboard</button>
                <button onClick={() =>  navigate('/UserResetPassword')}>Reset Password</button>
            </div>
        </div>
    );
};

export default TeamBoardUser;
