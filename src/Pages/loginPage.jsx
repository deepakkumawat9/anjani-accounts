import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { TbPasswordUser } from 'react-icons/tb';
import { useNavigate } from 'react-router-dom';
import './login.css';
import { loginUser } from '../Api/userApi';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
     sessionStorage.setItem('authToken', "response.token");
    setTimeout(() => navigate('/dashboard'), 100);
    // setLoading(true);
    // try {
      // const response = await loginUser({ username, password });
      // if (response.status === true) {
      //   sessionStorage.setItem('loggedInUser', JSON.stringify(response.data));
      //   sessionStorage.setItem('authToken', response.token);

      //   setTimeout(() => navigate('/dashboard'), 100);
      // } else {
      //   alert('Login failed: ' + (response.message || 'Unknown error'));
      // }
    // } catch (error) {
    //   alert('Login failed. ' + (error.message || 'Please try again.'));
    // }
    setLoading(false);
  };

  return (
    <div className="login-bg">
      <div className="login-container">
        {/* Left Card */}
        <div className="login-card left">
          <img src="/loginimage.png" alt="Logo" className="login-logo" />
          <h2>Welcome Back!</h2>
        </div>

        {/* Right Card */}
        <div className="login-card right">
          <h1 className="login-title">Login to Account</h1>
          <form className="login-form" onSubmit={handleLogin}>
            <label className="login-label">Username</label>
            <div className="input-group">
              <MdEmail className="input-icon" />
              <input
                type="text"
                placeholder="Username"
                value={username}
                autoComplete="username"
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <label className="login-label">Password</label>
            <div className="input-group">
              <TbPasswordUser className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span className="password-toggle" onClick={() => setShowPassword(v => !v)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <button
              type="submit"
              className="login-btn"
              disabled={!username || !password || loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <span className="forgot-password" onClick={() => navigate('/forgot-password')}>
            Forgot Password?
          </span>

          <span className="create-account" onClick={() => navigate('/registrationPage')}>
            New to platform? <b>Create an account</b>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
