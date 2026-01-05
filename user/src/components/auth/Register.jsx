// src/components/auth/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ParallaxBackground from './ParallaxBackground';
import '../styles/auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    password: '',
    confirmPassword: '',
    userType: 'user',
    hospitalName: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    console.log('Registration Data:', formData);
    alert('Registration Successful!');
    navigate('/login');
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
                <p className="tagline">Join Our Dispatch Network</p>
              </div>
            </div>
            
            <h2 className="page-title">Create Account</h2>
            <p className="page-subtitle">Sign up to start using our services</p>
          </div>

          {/* User Type Selection */}
          <div className="user-type-section">
            <span className="section-label">Register as:</span>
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

              {/* Hospital Option */}
              <div
                className={`user-type-option ${formData.userType === 'hospital' ? 'selected' : ''}`}
                onClick={() => setFormData({...formData, userType: 'hospital'})}
              >
                <div className="option-icon">
                  <span style={{fontSize: '24px'}}>🏥</span>
                </div>
                <span className="option-label">Hospital</span>
              </div>

              {/* Ambulance Option */}
              <div
                className={`user-type-option ${formData.userType === 'ambulance' ? 'selected' : ''}`}
                onClick={() => setFormData({...formData, userType: 'ambulance'})}
              >
                <div className="option-icon">
                  <span style={{fontSize: '24px'}}>🚑</span>
                </div>
                <span className="option-label">Ambulance</span>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-with-icon">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
            </div>

            {/* Hospital Name (Conditional) */}
            {formData.userType === 'hospital' && (
              <div className="form-group">
                <label className="form-label">Hospital Name</label>
                <div className="input-with-icon">
                  <span className="input-icon">🏥</span>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter hospital name"
                    value={formData.hospitalName}
                    onChange={(e) => setFormData({...formData, hospitalName: e.target.value})}
                    required
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-with-icon">
                <span className="input-icon">📧</span>
                <input
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div className="input-with-icon">
                <span className="input-icon">📱</span>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div className="form-group">
              <label className="form-label">Location</label>
              <div className="input-with-icon">
                <span className="input-icon">📍</span>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your city"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <span className="input-icon">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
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

            {/* Confirm Password */}
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div className="input-with-icon">
                <span className="input-icon">🔐</span>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className="form-input"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                  {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="terms-agreement">
              <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}}>
                <input type="checkbox" required />
                <span>I agree to the Terms & Conditions</span>
              </label>
            </div>

            <button type="submit" className="submit-btn">
              Create Account
            </button>

            <div className="auth-switch">
              <span className="switch-text">Already have an account?</span>
              <Link to="/login" className="switch-link">
                Sign In
              </Link>
            </div>
          </form>

          {/* Emergency Info */}
          <div className="emergency-info">
            <div className="emergency-alert">
              <div className="pulse-dot"></div>
              <span>🚨 24/7 EMERGENCY SERVICE 🚨</span>
              <div className="pulse-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;