import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './TeamBoardAdminLogin.css'; // Ensure this path is correct for your CSS file

const TeamBoardAdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        document.body.classList.add('admin-login-page');
        return () => {
            document.body.classList.remove('admin-login-page');
        };
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await axios.post('http://localhost:5000/admin/login', { username, password });
            const { token } = response.data;
            localStorage.setItem('authToken', token);
            localStorage.setItem('username', username);
            navigate('/admin/dashboard'); // Adjust the redirect as needed
        } catch (err) {
            setError(err.response?.data.message || 'An error occurred during login.');
        }
    };

    return (
        <div className="admin-login-container">
            <div className="admin-login-box">
                <h1>Team Board</h1>
                <p>Login as Admin</p>
                <form onSubmit={handleSubmit}>
                    {error && <div className="error">{error}</div>}
                    <div className="input-field">
                        <label htmlFor="admin-username">Admin Username:</label>
                        <input
                            id="admin-username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Enter admin username"
                        />
                    </div>
                    <div className="input-field">
                        <label htmlFor="admin-password">Admin Password:</label>
                        <input
                            id="admin-password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Enter admin password"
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
