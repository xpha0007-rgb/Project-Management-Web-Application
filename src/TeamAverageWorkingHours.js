import React from 'react';
import './TeamAverageWorkingHours.css';  // Ensure CSS file is correctly linked

const teamData = [
    { id: 1, name: "Alvin Ng Tze Yong", hours: 18.6 },
    { id: 2, name: "Desmond Wong Zi Heng", hours: 12.4 },
    { id: 3, name: "Amanda Tey Qi En", hours: 10.3 },
    { id: 4, name: "Jasper Chung Jia Wei", hours: 9.6 },
    { id: 5, name: "Jupiter Lee Wei Fung", hours: 7.1 },
    { id: 6, name: "Cassandra Fung Mei Ching", hours: 5.7 }
];

const TeamAverageWorkingHours = () => {
    const handleShowGraph = (name) => {
        alert(`Show graph for ${name}`);
        // Here you would ideally handle graph display logic or navigation.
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
                        <th>Average Work Hour Per Day Over the Past 7 Days</th>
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
        </div>
    );
};

export default TeamAverageWorkingHours;
