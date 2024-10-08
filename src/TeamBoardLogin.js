import React from 'react';
import './TeamBoardLogin.css';

function TeamBoardLogin() {
    const handleLogin = (role) => {
        alert(`Login as: ${role}`);
    };

    return (
        <div className="team-board-login-container">
            <div className="login-box">
                <h1>Team Board</h1>
                <p>Login as:</p>
                <button onClick={() => handleLogin('Admin')}>Admin</button>
                <button onClick={() => handleLogin('Team Member')}>Team Member</button>
            </div>
        </div>
    );
}

export default TeamBoardLogin;
