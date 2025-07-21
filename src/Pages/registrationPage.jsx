import React, { useState } from 'react';
import { FaEye, FaEyeSlash, FaRegCheckCircle } from 'react-icons/fa';
import { MdEmail, MdPhone, MdDriveFileRenameOutline } from 'react-icons/md';
import { TbPasswordUser } from 'react-icons/tb';
import { useNavigate } from 'react-router-dom';
import './login.css';
import { registerUser, verifyOtp } from '../Api/userApi';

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
  const [otpError, setOtpError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // STEP 1: Register user (sends OTP automatically)
  const handleRegisterUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await registerUser(form);
      if (res.status === true || res.status === 201) {
        setPopup({
          type: 'success',
          message: 'Account created. OTP sent to your email. Please verify.',
        });
        setShowOtpPopup(true);
      } else {
        setPopup({
          type: 'error',
          message: res.message || 'Registration failed.',
        });
      }
    } catch (err) {
      setPopup({
        type: 'error',
        message: err.response?.data?.message || 'Error during registration.',
      });
    } finally {
      setLoading(false);
      setTimeout(() => setPopup(null), 3000);
    }
  };

  // STEP 2: Verify OTP only
  const handleOtpVerify = async () => {
    try {
      const res = await verifyOtp({ email: form.email, otp });

      if (res.status === true) {
        setPopup({
          type: "success",
          message: "Account verified successfully! Redirecting...",
        });
        setShowOtpPopup(false);
        setOtpError('');
        setTimeout(() => {
          setPopup(null);
          navigate('/dashboard');
        }, 2000);
      } else {
        setOtpError(res.message || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      setOtpError(err.response?.data?.message || "OTP verification failed.");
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
          <form className="login-form form-2col" onSubmit={handleRegisterUser}>
            <div className="form-grid">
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
              {loading ? 'Registering...' : 'Register'}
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

      {/* OTP Modal */}
      {showOtpPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Email Verification</h3>
            <p>An OTP has been sent to your email. Please verify it.</p>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value);
                setOtpError(''); // Clear error when editing
              }}
              style={{ margin: "10px 0", padding: "10px", width: "100%" }}
            />
            {otpError && (
              <p style={{ color: "red", fontSize: "14px", marginBottom: "10px" }}>
                {otpError}
              </p>
            )}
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
