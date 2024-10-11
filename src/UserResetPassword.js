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
    const [showPopup, setShowPopup] = useState(false);
    const navigate = useNavigate();

    const closePopup = () => {
        setShowPopup(false);
        };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

    
        // Check if newPassword and confirmPassword match
        if (newPassword !== confirmPassword) {
            setError("Passwords do not match. Please try again.");
            setShowPopup(true);
            return;
        }

        if (username !== localStorage.getItem('username')){
            setError("Invalid username.");
            setShowPopup(true);
            return;
        }

    
        try {
            const currentUser = localStorage.getItem('username');
            const userData = await axios.get(`http://localhost:5000/user/${currentUser}`);

            const newData = {
                username : currentUser,
                useremail : userData.data.useremail,
                password : newPassword,
            };

            try{
                const response = await axios.put(`http://localhost:5000/user/update/${currentUser}`, newData);
                console.log('Password updated successfully:', response.data);
                setSuccessMessage( 'Password reset successful! You can now log in with your new password.');
                navigate('/TeamBoardUser'); 
                
            }catch (err){
                setShowPopup(true);
                setError('Cannot saved the new password.')
            }
        } catch (err) {
            setShowPopup(true);
            setError('Couldn\'t fetch the data.');
        }
    };


    return (
        <div className="reset-password-container">
            <div className="reset-password-box">
                <h1>Reset Password</h1>
                <p>Please enter your new password</p>
            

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
                        <button type="submit" onClick={handleSubmit}>Reset Password</button>
                        {showPopup && (
                            <div className="popup-overlay">
                            <div className="popup-content">
                                <p>{error}</p>
                                <button onClick={closePopup}>Close</button>
                            </div>
                            </div>
                        )}
                    </div>
            </div>
        </div>
    );
};

export default UserResetPassword;