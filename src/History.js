import React, { useState, useEffect } from 'react';
import './History.css';

const History = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true); // To display a loading indicator

    useEffect(() => {
        // Fetch history logs from backend
        const fetchLogs = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/history');
            const data = await response.json();
            setLogs(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching history logs:', error);
            setLoading(false);
        }
        };

        fetchLogs();
    }, []);

    return (
        <div className="history-container">
            <h1>History Log</h1>
            {loading ? (
                <p>Loading history logs...</p>
            ) : (
                <ul className="history-list">
                    {logs.map((log, index) => (
                        <li key={index}>
                            {log.createdAt}: {log.userId?.username || 'Unknown user'} {log.action} {log.entity} with ID {log.entityId}.
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default History;
