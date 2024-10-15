import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { useLocation } from 'react-router-dom'; 
import './TeamAverageWorkingHours.css';

const TeamAverageWorkingHours = () => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [aggregatedLogs, setAggregatedLogs] = useState([]);
    const location = useLocation(); 
    const { startDate, endDate } = location.state || {};
    const timeLogs = location.state?.timeLogs || []; 

    useEffect(() => {
        const aggregateLogs = () => {
            const userMap = {};

            timeLogs.forEach(log => {
                if (!userMap[log.username]) {
                    userMap[log.username] = { hours: 0, logs: [] };
                }
                const [hours, minutes, seconds] = log.time.split(':').map(Number);
                const totalHours = hours + minutes / 60 + seconds / 3600;
                userMap[log.username].hours += totalHours;
                userMap[log.username].logs.push({ date: log.date, hours: totalHours });
            });
            
            const start = new Date(startDate);
            const end = new Date(endDate);
            const dayCount = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1;

            const result = Object.entries(userMap).map(([username, { hours, logs }]) => ({
                name: username,
                averageHours: (hours / dayCount).toFixed(2),
                logs
            }));

            setAggregatedLogs(result);
        };

        aggregateLogs();
    }, [timeLogs, startDate, endDate]);

    const handleShowGraph = (userIndex) => {
        setSelectedUser(userIndex);
    };

    const getFilteredLogs = (logs) => {
        const today = new Date();
        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 7);

        return logs.filter(log => {
            const logDate = new Date(log.date);
            return logDate >= sevenDaysAgo && logDate <= today;
        });
    };

    const data = {
        labels: selectedUser !== null ? getFilteredLogs(aggregatedLogs[selectedUser]?.logs).map(log => log.date) : [],
        datasets: [
            {
                label: 'Hours Logged',
                data: selectedUser !== null ? getFilteredLogs(aggregatedLogs[selectedUser]?.logs).map(log => log.hours) : [],
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    return (
        <div className="team-board">
            <h1>Team Board</h1>
            <h2>Team Dashboard</h2>
            <table>
                <thead>
                    <tr>
                        <th>Count</th>
                        <th>Name</th>
                        <th>Average Work Hour Per Day Over the Period of Time</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {aggregatedLogs.map((member, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{member.name}</td>
                            <td>{member.averageHours}</td>
                            <td><button onClick={() => handleShowGraph(index)}>Show Graph</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {selectedUser !== null && (
                <Bar data={data} options={options} />
            )}
        </div>
    );
};

export default TeamAverageWorkingHours;

