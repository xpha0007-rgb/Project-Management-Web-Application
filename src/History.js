import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './History.css';

const HistoryLog = () => {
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
        </div>
    );
};

export default HistoryLog;
