import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RemoveMemberTeamBoard.css';

const RemoveMemberTeamBoard = () => {
    const navigate = useNavigate();
    const [memberName, setMemberName] = useState('');
    const [memberEmail, setMemberEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle removing member logic here
        console.log({ memberName, memberEmail, password });
        // Navigate or show a confirmation message after removal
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
                
                <label htmlFor="memberEmail">Member's Email:</label>
                <input 
                    type="email" 
                    id="memberEmail" 
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)} 
                    required 
                />
                
                <label htmlFor="password">Password:</label>
                <input 
                    type="password" 
                    id="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />

                <button type="submit">Remove Member</button>
            </form>
        </div>
    );
}

export default RemoveMemberTeamBoard;