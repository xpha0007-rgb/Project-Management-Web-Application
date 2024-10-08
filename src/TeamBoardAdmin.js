import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TeamBoardAdmin.css'; // Ensure the CSS path is correct

const TeamBoardAdmin = () => {
    const navigate = useNavigate();

    // Function to handle navigation
    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <div className="team-board-container">
            <h1>Team Board</h1>
            <p>Admin choose action:</p>
            <button onClick={() => handleNavigation('/create-manage-team')}>Create & Manage Team</button>
            <button onClick={() => handleNavigation('/team-dashboard')}>Team Dashboard</button>
        </div>
    );
};

export default TeamBoardAdmin;
