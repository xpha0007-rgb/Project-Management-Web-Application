import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RemoveMemberTeamBoard.css';

const RemoveMemberTeamBoard = () => {
    const navigate = useNavigate();
    const [memberName, setMemberName] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`http://localhost:5000/user/${memberName}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            const result = (await response.text()).trim();

            if (response.ok) {
                if (result === '"User deleted."') {
                    alert('Member removed successfully');
                    navigate('/CreateManageTeam');
                }
            } else {
                alert(result);
            }
        } catch (error) {
            console.error('Error removing member:', error);
            alert('An error occurred while trying to remove the member');
        }
    };

    return (
        <div className="remove-member-container">
            <form className="remove-member-box" onSubmit={handleSubmit}>
                <h1>Remove Member from Project</h1>
                <label htmlFor="memberName">Member's Name:</label>
                <input 
                    type="text" 
                    id="memberName" 
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)} 
                    required 
                />

                <button type="submit">Remove Member</button>
            </form>
        </div>
    );
};

export default RemoveMemberTeamBoard;