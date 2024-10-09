import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './UserResetPassword.css';

const UserResetPassword = () => {
    const [username, setUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');
    
        // Check if newPassword and confirmPassword match
        if (newPassword !== confirmPassword) {
            setError("Passwords do not match. Please try again.");
            return;
        }
    
        try {
            // Send the reset password request to the backend
            const response = await axios.post('http://localhost:5000/user/reset-password', { username, newPassword }); // Check this!!!!!!!!!!!!!
            setSuccessMessage(response.data.message || 'Password reset successful! You can now log in with your new password.');
            setTimeout(() => {
                navigate('/TeamBoardUserLogin'); // Redirect to the login page after successful reset
            }, 2000); // Redirect after 2 seconds
        } catch (err) {
            setError(err.response?.data.message || 'An error occurred during password reset.');
        }
    };

    return (
        <div className="reset-password-container">
            <div className="reset-password-box">
                <h1>Reset Password</h1>
                <p>Please enter your new password</p>
            
                <form onSubmit={handleSubmit}>

                    {error && <div className="error">{error}</div>}

                    {successMessage && <div className="success">{successMessage}</div>}
            
                    <div className="input-field">
                        <label htmlFor="username">Username</label>
                        <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} required 
                        placeholder="Please enter your username" />
                    </div>

                    <div className="input-field">
                        <label htmlFor="new-password">New Password</label>
                        <input type="password" id="new-password" name="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required 
                        placeholder="Please enter new password" />
                    </div>

                    <div className="input-field">
                        <label htmlFor="confirm-password">Confirm Password</label>
                        <input type="password" id="confirm-password" name="confirm-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required 
                        placeholder="Please confirm new password" />
                    </div>

                    <div className="reset-button">
                        <button type="submit">Reset Password</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserResetPassword;