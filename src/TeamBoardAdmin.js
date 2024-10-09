import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TeamBoardAdmin.css';

const TeamBoardAdmin = () => {
    const navigate = useNavigate();

    return (
        <div className="team-board-container">
            <div className = "admin-team-board-box">
                <h1>Team Board</h1>
                <p>Admin Action:</p>
                <button onClick={() =>  navigate('/TeamDashBoard')}>Team Dashboard</button>
                <button onClick={() =>  navigate('/CreateManageTeam')}>Create & Manage Team</button>
            </div>
        </div>
    );
};

export default TeamBoardAdmin;
