import React, { useState } from 'react';
import './login.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { MdEmail } from 'react-icons/md';
import { TbPasswordUser } from 'react-icons/tb';
import { sendOtpToEmail, verifyOtp, resetPassword } from '../Api/userApi';

const ForgotPasswordPage = () => {
    const [step, setStep] = useState('email'); // email → otp → reset
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const navigate = useNavigate();

    // Send OTP
    const handleSendOtp = async () => {
        try {
            const res = await sendOtpToEmail(email);
            if (res.status === true) {
                alert("OTP sent to your email.");
                setStep('otp');
            } else {
                alert(res.message || "Failed to send OTP");
            }
        } catch (err) {
            alert("Error sending OTP");
        }
    };

    // Verify OTP
    const handleVerifyOtp = async () => {
        try {
            const res = await verifyOtp({ email, otp });
            if (res.status === true) {
                alert("OTP verified. Please set new password.");
                setStep('reset');
            } else {
                alert(res.message || "Invalid OTP");
            }
        } catch (err) {
            alert("Error verifying OTP");
        }
    };

    // Reset Password
    const handleResetPassword = async () => {
        try {
            const res = await resetPassword({ email, newPassword });
            if (res.status === true) {
                alert("Password reset successfully!");
                navigate('/');
            } else {
                alert(res.message || "Failed to reset password");
            }
        } catch (err) {
            alert("Error resetting password");
        }
    };

    return (
        <div className="login-bg">
            <div className="login-container">
                {/* Left */}
                <div className="login-card left">
                    <img src="/loginimage.png" alt="Logo" className="login-logo" />
                    <h2>Reset Your Password</h2>
                </div>

                {/* Right */}
                <div className="login-card right">
                    <h1 className="login-title">Forgot Password</h1>

                    {/* Step 1: Enter Email */}
                    {step === 'email' && (
                        <form className="login-form" onSubmit={e => { e.preventDefault(); handleSendOtp(); }}>
                            <label className="login-label">Email</label>
                            <div className="input-group">
                                <MdEmail className="input-icon" />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="login-btn">Send OTP</button>
                        </form>
                    )}

                    {/* Step 2: Enter OTP */}
                    {step === 'otp' && (
                        <form className="login-form" onSubmit={e => { e.preventDefault(); handleVerifyOtp(); }}>
                            <label className="login-label">Enter 6-digit OTP</label>
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="6-digit OTP"
                                    value={otp}
                                    onChange={e => setOtp(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="login-btn">Verify OTP</button>
                        </form>
                    )}

                    {/* Step 3: Enter New Password */}
                    {step === 'reset' && (
                        <form className="login-form" onSubmit={e => { e.preventDefault(); handleResetPassword(); }}>
                            <label className="login-label">New Password</label>
                            <div className="input-group">
                                <TbPasswordUser className="input-icon" />
                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    value={newPassword}
                                    onChange={e => setNewPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="login-btn">Reset Password</button>
                        </form>
                    )}

                    <span className="forgot-password" onClick={() => navigate('/')}>
                        Back to Login
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
