import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateManageTeam.css';

const CreateManageTeam = () => {
    const navigate = useNavigate();

    return (
        <div className="create-manage-team-container">
            <div className="create-manage-team-box">
                <h1>Team Board:</h1>
                <p>Create & Manage Team:</p>
                <button onClick={() => navigate('/AddMemberTeamBoard')}>Add Member to Project</button>
                <button onClick={() => navigate('/RemoveMemberTeamBoard')}>Remove Member to Project</button>
            </div>
        </div>
    );
}

export default CreateManageTeam;