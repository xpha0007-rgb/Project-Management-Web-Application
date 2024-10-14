import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RemoveMemberTeamBoard.css';
import animeChar1 from './characters/anime_char_1.jpg';
import animeChar2 from './characters/anime_char_2.png';
import animeChar3 from './characters/anime_char_3.png';
import animeChar4 from './characters/anime_char_4.png';
import animeChar5 from './characters/anime_char_5.png';
import animeChar6 from './characters/anime_char_6.png';

const RemoveMemberTeamBoard = ({selectedBackground}) => {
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
            {selectedBackground === 'anime' && (
                <>
                    <img 
                    src={animeChar1} 
                    alt="Anime Character 1" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '500px',
                        left: '470px',
                        transform: 'scale(2)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={animeChar2} 
                    alt="Anime Character 2" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '300px',
                        left: '480px',
                        transform: 'scale(2)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={animeChar3} 
                    alt="Anime Character 3" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '600px',
                        left: '775px',
                        transform: 'scale(1.8)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={animeChar4} 
                    alt="Anime Character 4" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '300px',
                        left: '950px',
                        transform: 'scale(1.8)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={animeChar5} 
                    alt="Anime Character 5" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '500px',
                        left: '950px',
                        transform: 'scale(2)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={animeChar6} 
                    alt="Anime Character 6" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '300px',
                        left: '720px',
                        transform: 'scale(2.5)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                />
            </>
            )}
        </div>
    );
};

export default RemoveMemberTeamBoard;