import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './TeamBoardUserLogin.css'; // Ensure this path is correct for your CSS file

const TeamBoardAdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await axios.post('http://localhost:5000/user/login', { username, password });
            const { token } = response.data;
            localStorage.setItem('authToken', token);
            localStorage.setItem('username', username);
            navigate('/TeamBoardUser');
        } catch (err) {
            setError(err.response?.data.message || 'An error occurred during login.');
        }
    };

    return (
        <div className="user-login-container">
            <div className="user-login-box">
                <h1>Team Board</h1>
                <p>Login as User</p>
                <form onSubmit={handleSubmit}>
                    {error && <div className="error">{error}</div>}
                    <div className="input-field">
                        <label htmlFor="user-username">User Username:</label>
                        <input
                            id="admin-username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Enter user username"
                        />
                    </div>
                    <div className="input-field">
                        <label htmlFor="admin-password">User Password:</label>
                        <input
                            id="user-password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Enter user password"
                        />
                    </div>
                    <div className="login-button">
                        <button type="submit">Login</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TeamBoardAdminLogin;
