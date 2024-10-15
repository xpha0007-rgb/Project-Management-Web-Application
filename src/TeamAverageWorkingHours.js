import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { useLocation } from 'react-router-dom'; // Import to use location state
import './TeamAverageWorkingHours.css';

const TeamAverageWorkingHours = () => {
    const [selectedUser, setSelectedUser] = useState(null);
    const location = useLocation(); // To access route state
    const timeLogs = location.state?.timeLogs || []; // Ensure timeLogs is an array

    const handleShowGraph = (userIndex) => {
        setSelectedUser(userIndex);
    };

    const data = {
        labels: selectedUser !== null ? timeLogs[selectedUser]?.map(log => log.date) : [],
        datasets: [
            {
                label: 'Hours Logged',
                data: selectedUser !== null ? getFilteredLogs(aggregatedLogs[selectedUser]?.logs).map(log => log.hours) : [],
                backgroundColor: 'rgba(217, 69, 69, 0.7)',
                borderColor: 'rgba(255, 99, 92, 1)',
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
                    {teamData.map((member, index) => (
                        <tr key={member.id}>
                            <td>{index + 1}</td>
                            <td>{member.name}</td>
                            <td>{member.hours}</td>
                            <td>
                                <button onClick={() => handleShowGraph(member.name)}>Show Graph</button>
                            </td>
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

