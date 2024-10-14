import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './History.css';
import animeChar1 from './characters/anime_char_1.jpg';
import animeChar2 from './characters/anime_char_2.png';
import animeChar3 from './characters/anime_char_3.png';
import animeChar4 from './characters/anime_char_4.png';
import animeChar5 from './characters/anime_char_5.png';
import animeChar6 from './characters/anime_char_6.png';

const HistoryLog = ({selectedBackground}) => {
    const [historyLogs, setHistoryLogs] = useState([]);  // State to store the logs
    const [loading, setLoading] = useState(true);  // State to manage loading
    const navigate = useNavigate();

    // Fetch the logs when the component mounts
    useEffect(() => {
        axios.get('http://localhost:5000/history/')
            .then(response => {
                setHistoryLogs(response.data);  // Store logs in the state
                setLoading(false);  // Stop loading when data is fetched
            })
            .catch(error => {
                console.error('Error fetching history logs:', error);
                setLoading(false);  // Stop loading even if there's an error
            });
    }, []);  // Empty array ensures this only runs once when the component mounts

    // Function to handle going back to the previous page
    const handleBackClick = () => {
        navigate(-1);
    };

    return (
        <div className="history-log">
            <h2>History Log</h2>
            
            {/* Back button */}
            <button className="back-button" onClick={handleBackClick}>
                Back
            </button>

            {/* Loading indicator */}
            {loading ? (
                <div className="loading-indicator">Loading...</div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>Action</th>
                            <th>Resource</th>
                            <th>Changes</th>
                            <th>User ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {historyLogs.map(log => (
                            <tr key={log._id}>
                                <td>{new Date(log.timestamp).toLocaleString()}</td>
                                <td>{log.actionType}</td>
                                <td>{log.resourceType}</td>
                                <td>{log.resourceName}</td>
                                <td>{log.username}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {selectedBackground === 'anime' && (
                <>
                <img 
                    src={animeChar1} 
                    alt="Anime Character 1" 
                    style={{
                    position: 'absolute',
                    width: '50px',
                    height: 'auto',
                    top: '10px',
                    left: '550px',
                    transform: 'scale(1)',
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
                    top: '8px',
                    left: '300px',
                    transform: 'scale(1)',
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
                    top: '8px',
                    left: '850px',
                    transform: 'scale(1)',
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
                    top: '7px',
                    left: '1075px',
                    transform: 'scale(1)',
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
                    top: '10px',
                    left: '1250px',
                    transform: 'scale(1)',
                    margin: '0',
                    zIndex: 0
                    }} 
                />
                <img 
                    src={animeChar6} 
                    alt="Anime Character 6" 
                    style={{
                    position: 'absolute',
                    width: '50px',
                    height: 'auto',
                    top: '15px',
                    left: '50px',
                    transform: 'scale(1.4)',
                    margin: '0',
                    zIndex: 1000
                    }} 
                />
                </>
            )}
        </div>
    );
};

export default HistoryLog;
