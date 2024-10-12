import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // Ensure this path is correct

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        document.body.classList.add('login-page');
        return () => {
            document.body.classList.remove('login-page');
        };
    }, []);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // First check for admin login
            const adminResponse = await axios.post('http://localhost:5000/admin/login', { username, password });
            const { token: adminToken } = adminResponse.data;
            // If admin login is successful, store the token and redirect to admin page
            localStorage.setItem('authToken', adminToken);
            localStorage.setItem('username', username);
            navigate('/');
        } catch (adminError) {
            // If admin login fails, try user login
            try {
                const userResponse = await axios.post('http://localhost:5000/user/login', { username, password });
                const { token: userToken } = userResponse.data;
                // If user login is successful, store the token and redirect to user dashboard
                localStorage.setItem('authToken', userToken);
                localStorage.setItem('username', username);
                navigate('/ProductBacklogUser');
            } catch (userError) {
                // If both admin and user login fail, show an error message
                setError(userError.response?.data || 'Invalid credentials for both admin and user.');
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    {error && <div className="error">{error}</div>}
                    <div className="input-box">
                        <label htmlFor="username">Username:</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Enter your username"
                        />
                    </div>
                    <div className="input-box">
                        <label htmlFor="password">Password:</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Enter your password"
                        />
                    </div>
                    <div className="submit-box">
                        <button type="submit">Login</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;