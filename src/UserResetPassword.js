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
            <input type="text" id="username" name="username" required />
        </div>

        <div className="input-field">
            <label htmlFor="new-password">New Password</label>
            <input type="password" id="new-password" name="new-password" required />
        </div>

        <div className="input-field">
            <label htmlFor="confirm-password">Confirm Password</label>
            <input type="password" id="confirm-password" name="confirm-password" required />
        </div>

        <div className="error" id="error-message"></div>

        <div className="reset-button">
            <button type="submit">Reset Password</button>
        </div>
</form>
    </div>
</div>


 );
};

export default UserResetPassword;
    
