import React from 'react';
import './MemberAverageWorkingHours.css';
import { useNavigate } from 'react-router-dom';
import animeChar1 from './characters/anime_char_1.jpg';
import animeChar2 from './characters/anime_char_2.png';
import animeChar3 from './characters/anime_char_3.png';
import animeChar4 from './characters/anime_char_4.png';
import animeChar5 from './characters/anime_char_5.png';
import animeChar6 from './characters/anime_char_6.png';

const MemberAverageWorkingHours = ({selectedBackground}) => {
    const navigate = useNavigate();

    const handleReturn = () => {
        navigate('/MemberDashBoard');
      };


    return (
        <div className="user-board">
            <h1>Dashboard</h1>

            {/* Name section */}
            <div className="user-box-container">
                <label htmlFor="user-name-box" className="user-name-label">Member Name</label>
                <div id="user-name-box" className="user-info-box">
                    <p>John Doe</p> {/* Replace this with dynamic content if necessary */}
                </div>
            </div>

            {/* Time section */}
            <div className="user-box-container">
                <label htmlFor="user-time-box" className="user-time-label">Average Working Hours</label>
                <div id="user-time-box" className="user-info-box">
                    <p>35 hours/week</p> {/* Replace this with dynamic content if necessary */}
                </div>
            </div>
            <user-button onClick={handleReturn}>Return</user-button>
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
                        left: '350px',
                        transform: 'scale(2.5)',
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
                        top: '220px',
                        left: '550px',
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
                        top: '650px',
                        left: '600px',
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
                        top: '380px',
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
                        top: '550px',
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
                        top: '230px',
                        left: '900px',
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

export default MemberAverageWorkingHours;
