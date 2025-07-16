import React, { useState } from 'react';
import { FaEye, FaEyeSlash, FaRegCheckCircle } from 'react-icons/fa';
import { MdEmail, MdPhone, MdDriveFileRenameOutline } from 'react-icons/md';
import { TbPasswordUser } from 'react-icons/tb';
import { useNavigate } from 'react-router-dom';
import './login.css';
import { registerUser, verifyOtp, sendOtpToEmail } from '../Api/userApi';

const RegistrationPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    mobile_number: '',
    username: '',
    password: '',
    user_type: 'employee',
    permitted_routes: ["/dashboard", "/profile", "/stock/view"],
  });

  const [popup, setPopup] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // STEP 1: Send OTP without saving user
  const handleSendOtpOnly = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await sendOtpToEmail(form.email);
      if (res.status === true) {
        setPopup({
          type: 'success',
          message: 'OTP sent to your email. Please verify.',
        });
        setShowOtpPopup(true);
      } else {
        setPopup({
          type: 'error',
          message: res.message || 'Failed to send OTP.',
        });
      }
    } catch (err) {
      setPopup({
        type: 'error',
        message: err.response?.data?.message || 'Error sending OTP.',
      });
    } finally {
      setLoading(false);
      setTimeout(() => setPopup(null), 3000);
    }
  };

  // STEP 2: Verify OTP → Register user
  const handleOtpVerify = async () => {
    try {
      const res = await verifyOtp({ email: form.email, otp });

      if (res.status === true) {
        const registerRes = await registerUser(form);
        if (registerRes.status === true || registerRes.status === 201) {
          setPopup({
            type: "success",
            message: "Account created successfully! Redirecting...",
          });
          setShowOtpPopup(false);
          setTimeout(() => {
            setPopup(null);
            navigate('/dashboard');
          }, 2000);
        } else {
          setPopup({
            type: "error",
            message: registerRes.message || "Registration failed after OTP.",
          });
        }
      } else {
        setPopup({
          type: "error",
          message: res.message || "Invalid OTP. Please try again.",
        });
      }
    } catch (err) {
      setPopup({
        type: "error",
        message: err.response?.data?.message || "OTP verification failed.",
      });
    } finally {
      setTimeout(() => setPopup(null), 3000);
    }
  };

  return (
    <div className="login-bg">
      <div className="login-container grid-2col">
        {/* Left */}
        <div className="login-card left">
          <img src="/register.png" alt="Logo" className="login-logo" />
          <h2>Register to A cnt.ng</h2>
        </div>

        {/* Right */}
        <div className="login-card right registration-right-card">
          <h1 className="login-title">Create Your Account</h1>
          <form className="login-form form-2col" onSubmit={handleSendOtpOnly}>
            <div className="form-grid">
              {/* First Name */}
              <div>
                <label className="login-label">First Name</label>
                <div className="input-group">
                  <MdDriveFileRenameOutline className="input-icon" />
                  <input
                    type="text"
                    name="first_name"
                    placeholder="First Name"
                    value={form.first_name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Last Name */}
              <div>
                <label className="login-label">Last Name</label>
                <div className="input-group">
                  <MdDriveFileRenameOutline className="input-icon" />
                  <input
                    type="text"
                    name="last_name"
                    placeholder="Last Name"
                    value={form.last_name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="login-label">Email</label>
                <div className="input-group">
                  <MdEmail className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Mobile */}
              <div>
                <label className="login-label">Mobile Number</label>
                <div className="input-group">
                  <MdPhone className="input-icon" />
                  <input
                    type="text"
                    name="mobile_number"
                    placeholder="Mobile Number"
                    value={form.mobile_number}
                    onChange={handleChange}
                    required
                    maxLength={15}
                  />
                </div>
              </div>

              {/* Username */}
              <div>
                <label className="login-label">Username</label>
                <div className="input-group">
                  <MdDriveFileRenameOutline className="input-icon" />
                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="login-label">Password</label>
                <div className="input-group">
                  <TbPasswordUser className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                  <span
                    className="password-toggle"
                    onClick={() => setShowPassword((v) => !v)}
                    tabIndex={-1}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={
                !form.first_name ||
                !form.email ||
                !form.mobile_number ||
                !form.username ||
                !form.password ||
                loading
              }
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>

          <span
            className="create-account"
            onClick={() => navigate('/loginPage')}
            style={{ cursor: 'pointer' }}
          >
            Already have an account? <b>Login</b>
          </span>
        </div>
      </div>

      {/* Popup */}
      {popup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <FaRegCheckCircle
              className="popup-icon"
              style={{ color: popup.type === "success" ? "#28a745" : "#dc3545" }}
            />
            <h3>{popup.type === "success" ? "Success" : "Error"}</h3>
            <p>{popup.message}</p>
            <button onClick={() => setPopup(null)}>Close</button>
          </div>
        </div>
      )}

      {/* OTP Verification Modal */}
      {showOtpPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Email Verification</h3>
            <p>An OTP has been sent to your email. Please verify it.</p>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={{ margin: "10px 0", padding: "10px", width: "100%" }}
            />
            <button className="login-btn" onClick={handleOtpVerify} style={{ marginTop: 10 }}>
              Verify OTP
            </button>
            <button className="cancel-btn" onClick={() => setShowOtpPopup(false)} style={{ marginTop: 10 }}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegistrationPage;
