import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TeamBoardLogin.css';

function TeamBoardLogin() {
    const navigate = useNavigate();

    return (
        <div className="team-board-login-container">
            <div className="login-box">
                <h1>Team Board</h1>
                <p>Login as:</p>
                <button onClick={() => navigate('/TeamBoardAdminLogin')}>Admin</button>
                <button onClick={() => navigate('/TeamBoardAdminLogin')}>Team Member</button>
            </div>
        </div>
    );
}

export default TeamBoardLogin;
