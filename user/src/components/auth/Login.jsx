// src/components/auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import { Link } from 'react-router-dom';
import ParallaxBackground from './ParallaxBackground';
import '../styles/auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'user'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(''); // Add error state
  const navigate = useNavigate(); // Initialize navigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    // Validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    console.log('Login Data:', formData);

    try {
      // In a real app, you would make an API call here
      // For demo purposes, we'll simulate authentication
      
      // Check for demo credentials (you can remove this in production)
      const demoCredentials = {
        email: 'demo@example.com',
        password: 'password123'
      };

      if (formData.email === demoCredentials.email && formData.password === demoCredentials.password) {
        // Store authentication status (in real app, store token)
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userType', formData.userType);
        localStorage.setItem('userEmail', formData.email);
        
        alert('Login Successful!');
        
        // Redirect to dashboard based on user type
        if (formData.userType === 'user') {
          navigate('/dashboard'); // Redirect to user dashboard
        } else if (formData.userType === 'hospital') {
          navigate('/hospital-dashboard');
        } else if (formData.userType === 'dispatcher') {
          navigate('/dispatcher-dashboard');
        }
      } else {
        // Simulate API call - in real app, replace with actual API
        // const response = await fetch('/api/login', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(formData)
        // });
        
        // For demo, assume any other credentials are valid
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userType', formData.userType);
        localStorage.setItem('userEmail', formData.email);
        
        alert('Login Successful!');
        
        // Redirect to dashboard
        if (formData.userType === 'user') {
          navigate('/dashboard'); // Redirect to user dashboard
        } else if (formData.userType === 'hospital') {
          navigate('/hospital-dashboard');
        } else if (formData.userType === 'dispatcher') {
          navigate('/dispatcher-dashboard');
        }
      }
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      console.error('Login error:', err);
    }
  };

  // Different localhost URLs for each user type
  const getUserTypeUrls = {
    user: 'http://localhost:5173/login',
    hospital: 'http://localhost:5174/login',
    dispatcher: 'http://localhost:5175/login'
  };

  const handleUserTypeClick = (userType) => {
    setFormData({...formData, userType});
    
    // Redirect to different localhost based on user type
    if (userType !== 'user') {
      const url = getUserTypeUrls[userType];
      window.location.href = url;
    }
  };

  return (
    <div className="auth-page">
      <ParallaxBackground />
      
      <div className="auth-container">
        <div className="auth-card">
          {/* Header */}
          <div className="auth-header">
            <div className="logo-container">
              <div className="logo-icon">🚑</div>
              <div className="logo-text">
                <h1>Smart Ambulance</h1>
                <p className="tagline">Real-time Dispatch System</p>
              </div>
            </div>
            
            <h2 className="page-title">Welcome Back!</h2>
            <p className="page-subtitle">Sign in to access your dashboard</p>
          </div>

          {/* User Type Selection */}
          <div className="user-type-section">
            <span className="section-label">Login as:</span>
            <div className="user-type-options">
              {/* User Option */}
              <div
                className={`user-type-option ${formData.userType === 'user' ? 'selected' : ''}`}
                onClick={() => setFormData({...formData, userType: 'user'})}
              >
                <div className="option-icon">
                  <span style={{fontSize: '24px'}}>👤</span>
                </div>
                <span className="option-label">User</span>
              </div>

              {/* Hospital Option - Redirects to another localhost */}
              <div
                className={`user-type-option ${formData.userType === 'hospital' ? 'selected' : ''}`}
                onClick={() => handleUserTypeClick('hospital')}
              >
                <div className="option-icon">
                  <span style={{fontSize: '24px'}}>🏥</span>
                </div>
                <span className="option-label">Admin</span>
              </div>

              {/* Dispatcher Option - Redirects to another localhost */}
              <div
                className={`user-type-option ${formData.userType === 'dispatcher' ? 'selected' : ''}`}
                onClick={() => handleUserTypeClick('dispatcher')}
              >
                <div className="option-icon">
                  <span style={{fontSize: '24px'}}>🚨</span>
                </div>
                <span className="option-label">Dispatcher</span>
              </div>
            </div>
          </div>

          {/* Login Form - Only shows for user type */}
          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Error Message */}
            {error && (
              <div className="error-message" style={{
                backgroundColor: '#fee',
                color: '#c33',
                padding: '10px',
                borderRadius: '5px',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-with-icon">
                <span className="input-icon">📧</span>
                <input
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({...formData, email: e.target.value});
                    setError(''); // Clear error on input
                  }}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <span className="input-icon">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({...formData, password: e.target.value});
                    setError(''); // Clear error on input
                  }}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#64748b',
                    cursor: 'pointer',
                    fontSize: '18px'
                  }}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            <div className="form-options">
              <div className="remember-me">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>
              <Link to="/forgot-password" className="forgot-link">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="submit-btn">
              Login Now
            </button>

            <div className="divider">
              <span className="divider-text">Or continue with</span>
            </div>

            <div className="social-login">
              <button type="button" className="social-btn google">
                <span style={{fontSize: '18px', marginRight: '8px'}}>🔵</span>
                <span>Google</span>
              </button>
              
              <button type="button" className="social-btn microsoft">
                <span style={{fontSize: '18px', marginRight: '8px'}}>🟦</span>
                <span>Microsoft</span>
              </button>
            </div>

            <div className="auth-switch">
              <span className="switch-text">Don't have an account?</span>
              <Link to="/register" className="switch-link">
                Create Account
              </Link>
            </div>
          </form>

          {/* Emergency Info */}
          <div className="emergency-info">
            <div className="emergency-alert">
              <div className="pulse-dot"></div>
              <span>🚨 EMERGENCY? CALL 108 🚨</span>
              <div className="pulse-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;