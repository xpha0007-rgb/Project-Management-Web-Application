import React from 'react';
import './TeamAverageWorkingHours.css';  // Ensure CSS file is correctly linked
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

const teamData = [
    { id: 1, name: "Alvin Ng Tze Yong", hours: 18.6 },
    { id: 2, name: "Desmond Wong Zi Heng", hours: 12.4 },
    { id: 3, name: "Amanda Tey Qi En", hours: 10.3 },
    { id: 4, name: "Jasper Chung Jia Wei", hours: 9.6 },
    { id: 5, name: "Jupiter Lee Wei Fung", hours: 7.1 },
    { id: 6, name: "Cassandra Fung Mei Ching", hours: 5.7 }
];

const TeamAverageWorkingHours = ({selectedBackground}) => {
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
            {selectedBackground === 'anime' && (
                <>
                    <img 
                    src={animeChar1} 
                    alt="Anime Character 1" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '100px',
                        left: '350px',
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
                        top: '150px',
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
                        top: '150px',
                        left: '160px',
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
                        top: '150px',
                        left: '1100px',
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
                        top: '150px',
                        left: '1280px',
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
                        top: '150px',
                        left: '900px',
                        transform: 'scale(2.5)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                />
            </>
            )}
            {selectedBackground === 'beach' && (
                <>
                    <img 
                    src={beachChar1} 
                    alt="Beach Character 1" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '330px',
                        transform: 'scale(3)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={beachChar2} 
                    alt="Beach Character 2" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '530px',
                        transform: 'scale(3)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={beachChar3} 
                    alt="Beach Character 3" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '130px',
                        transform: 'scale(2)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={beachChar4} 
                    alt="Beach Character 4" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '1100px',
                        transform: 'scale(2.5)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={beachChar5} 
                    alt="Beach Character 5" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '1280px',
                        transform: 'scale(2)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={beachChar6} 
                    alt="Beach Character 6" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '900px',
                        transform: 'scale(2.5)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                />
            </>
            )}
            {selectedBackground === 'forest' && (
                <>
                    <img 
                    src={forestChar1} 
                    alt="Forest Character 1" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '330px',
                        transform: 'scale(3)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={forestChar2} 
                    alt="Beach Character 2" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '510px',
                        transform: 'scale(3)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={forestChar3} 
                    alt="Beach Character 3" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '130px',
                        transform: 'scale(2.5)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={forestChar4} 
                    alt="Beach Character 4" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '1100px',
                        transform: 'scale(2.5)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={forestChar5} 
                    alt="Beach Character 5" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
                        left: '1280px',
                        transform: 'scale(3)',
                        margin: '0',
                        zIndex: 1000
                    }} 
                    />
                    <img 
                    src={forestChar6} 
                    alt="Beach Character 6" 
                    style={{
                        position: 'absolute',
                        width: '50px',
                        height: 'auto',
                        top: '130px',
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

export default TeamAverageWorkingHours;
