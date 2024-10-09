import React, {useState} from 'react';
import { useNavigate} from 'react-router-dom';
import './AddMemberTeamBoard.css';

const AddMemberTeamBoard = () => {
    const navigate = useNavigate();
    const [memberName, setMemberName] = useState('');
    const [memberEmail, setMemberEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <div className="add-member-container">
            <form className="add-member-box" onSubmit={handleSubmit}>
                <h1>Add Member to Project</h1>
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

                <button type="submit">Add Member</button>
            </form>
        </div>
    );
}

export default AddMemberTeamBoard;