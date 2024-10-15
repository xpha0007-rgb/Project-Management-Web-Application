import React, { useEffect, useState } from 'react';
import './MemberAverageWorkingHours.css';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import animeChar1 from './characters/anime_char_1.jpg';
import animeChar2 from './characters/anime_char_2.png';
import animeChar3 from './characters/anime_char_3.png';
import animeChar4 from './characters/anime_char_4.png';
import animeChar5 from './characters/anime_char_5.png';
import animeChar6 from './characters/anime_char_6.png';
import beachChar1 from './characters/beach_char_1.png';
import beachChar2 from './characters/beach_char_2.png';
import beachChar3 from './characters/beach_char_3.png';
import beachChar4 from './characters/beach_char_4.png';
import beachChar5 from './characters/beach_char_5.png';
import beachChar6 from './characters/beach_char_6.png';
import forestChar1 from './characters/forest_char_1.png';
import forestChar2 from './characters/forest_char_2.png';
import forestChar3 from './characters/forest_char_3.png';
import forestChar4 from './characters/forest_char_4.png';
import forestChar5 from './characters/forest_char_5.png';
import forestChar6 from './characters/forest_char_6.png';

const MemberAverageWorkingHours = ({selectedBackground}) => {
    const navigate = useNavigate();
    const member = localStorage.getItem('username');
    const [allTime, setAllTime] = useState(null);
    const [average, setAverage] = useState(null);
    const location = useLocation();
    const { startDate, endDate } = location.state || {}; 

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:5000/time/');
                setAllTime(response.data); 
            } catch (err) {
                console.log(err);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        if (allTime && startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            const totalDays = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
            let totalTimeInSeconds = 0;

            // Loop through each date in the range
            while (start <= end) {
                allTime.forEach(timeLog => {
                    const logDate = new Date(timeLog.date);

                    // Check if the log belongs to the member and matches the date
                    if (timeLog.username === member && 
                        logDate.getFullYear() === start.getFullYear() &&
                        logDate.getMonth() === start.getMonth() &&
                        logDate.getDate() === start.getDate()) {
                        
                        // Convert time string (HH:mm:ss) to seconds
                        const [hours, minutes, seconds] = timeLog.time.split(':').map(Number);
                        const totalSeconds = hours * 3600 + minutes * 60 + seconds;
                        totalTimeInSeconds += totalSeconds;
                    }
                });
                start.setDate(start.getDate() + 1);
            }

            // Calculate average in hours
            const averageHours = totalDays > 0 ? (totalTimeInSeconds / totalDays) / 3600 : 0;
            setAverage(averageHours);



        }
    }, [allTime, startDate, endDate]);  
    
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
                    <p>{member || 'Unknown Member'}</p> 
                </div>
            </div>

            {/* Time section */}
            <div className="user-box-container">
                <label htmlFor="user-time-box" className="user-time-label">Average Working Hours(/Days)</label>
                <div id="user-time-box" className="user-info-box">
                    <p>{average !== null ? average.toFixed(2) : 'Loading...'}</p> 
                </div>
            </div>
            <user-button onClick={handleReturn}>Return</user-button>
        </div>
    );
};

export default MemberAverageWorkingHours;
