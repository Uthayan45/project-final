import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaUser, 
  FaLock, 
  FaEye, 
  FaEyeSlash, 
  FaShieldAlt,
  FaFingerprint,
  FaKey,
  FaLockOpen,
  FaChevronRight,
  FaServer,
  FaDatabase,
  FaNetworkWired
} from "react-icons/fa";
import "../styles/auth.css";

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const navigate = useNavigate();

  // Create floating particles
  useEffect(() => {
    const particlesContainer = document.querySelector('.floating-particles');
    if (particlesContainer) {
      // Clear existing particles
      particlesContainer.innerHTML = '';
      
      // Create particles
      const particleCount = 15;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size between 20-80px
        const size = Math.random() * 60 + 20;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Random animation properties
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.animationDuration = `${Math.random() * 15 + 15}s`;
        
        // Random opacity
        particle.style.opacity = `${Math.random() * 0.2 + 0.05}`;
        
        particlesContainer.appendChild(particle);
      }
    }
  }, []);

  // Create grid background
  useEffect(() => {
    const grid = document.createElement('div');
    grid.className = 'background-grid';
    document.querySelector('.auth-container')?.appendChild(grid);
    
    return () => {
      grid.remove();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) {
      newErrors.username = "Administrator username is required";
    } else if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }
    
    if (!formData.password) {
      newErrors.password = "Master password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo - check for admin credentials
      if (formData.username === "admin" && formData.password === "Admin@123") {
        // Success animation
        const wrapper = document.querySelector('.auth-wrapper');
        wrapper.style.animation = 'success 0.8s ease';
        
        setTimeout(() => {
          alert("🔐 SYSTEM ACCESS GRANTED\n\n✓ Authentication: SUCCESS\n✓ Security Level: MAXIMUM\n✓ User Role: SUPER ADMINISTRATOR\n✓ Access Time: " + new Date().toLocaleTimeString());
          navigate("/admin/dashboard");
        }, 800);
      } else {
        setAttempts(prev => prev + 1);
        if (attempts >= 2) {
          setErrors({ general: "🚨 SECURITY ALERT: Maximum authentication attempts exceeded. System locked." });
        } else {
          setErrors({ general: `⚠️ ACCESS DENIED: Invalid credentials (Attempt ${attempts + 1}/3)` });
        }
      }
    } catch (error) {
      setErrors({ general: "🔴 SYSTEM ERROR: Connection failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFill = (type) => {
    if (type === 'admin') {
      setFormData({
        username: "admin",
        password: "Admin@123"
      });
    }
  };

  return (
    <div className="auth-container">
      {/* Background Elements */}
      <div className="floating-particles"></div>
      
      {/* Main Auth Card */}
      <div className="auth-wrapper">
        <div className="auth-header">
          <h1 className="auth-title">
            <FaShieldAlt style={{ marginRight: '20px', fontSize: '2.8rem' }} />
            SYSTEM ADMIN PORTAL
          </h1>
          <p className="auth-subtitle">
            <FaServer style={{ marginRight: '12px' }} />
            Secure Server Access Control Panel
          </p>
          <div className="admin-badge">
            <FaDatabase /> RESTRICTED ADMINISTRATOR ACCESS
          </div>
        </div>
        
        <div className="auth-form-container">
          <form onSubmit={handleSubmit}>
            {/* Username Field */}
            <div className="input-group">
              <label htmlFor="username">
                <FaUser style={{ marginRight: '15px' }} />
                ADMINISTRATOR ID
              </label>
              <div className="input-icon-wrapper">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className={`input-field ${errors.username ? 'error' : ''}`}
                  placeholder="Enter administrator username"
                  disabled={isLoading}
                  autoComplete="username"
                  autoFocus
                />
              </div>
              {errors.username && (
                <div className="error-message">
                  <FaKey /> {errors.username}
                </div>
              )}
            </div>

            {/* Password Field */}
            <div className="input-group">
              <label htmlFor="password">
                <FaLock style={{ marginRight: '15px' }} />
                MASTER ACCESS KEY
              </label>
              <div className="input-icon-wrapper">
                <FaLock className="input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`input-field ${errors.password ? 'error' : ''}`}
                  placeholder="Enter master password"
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <div className="error-message">
                  <FaLock /> {errors.password}
                </div>
              )}
            </div>

            {/* General Error */}
            {errors.general && (
              <div className="error-message" style={{ marginBottom: '25px' }}>
                <FaShieldAlt /> {errors.general}
              </div>
            )}

            {/* Quick Fill Button */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center',
              marginBottom: '25px'
            }}>
              <button
                type="button"
                onClick={() => handleQuickFill('admin')}
                className="forgot-password"
                style={{ 
                  fontSize: '1rem',
                  padding: '12px 24px',
                  background: 'rgba(79, 70, 229, 0.15)'
                }}
              >
                <FaKey style={{ marginRight: '10px' }} /> 
                USE DEMO CREDENTIALS
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="loading-spinner"></div>
                  AUTHENTICATING...
                </>
              ) : (
                <>
                  <FaLockOpen /> GRANT SYSTEM ACCESS <FaChevronRight />
                </>
              )}
            </button>

            {/* Form Footer */}
            <div className="form-footer">
              <a href="/forgot-password" className="forgot-password">
                <FaKey style={{ marginRight: '12px' }} /> 
                RECOVER ADMIN ACCESS
              </a>
              
              {/* Security Features */}
              <div className="security-features">
                <span><FaShieldAlt /> AES-256 ENCRYPTION</span>
                <span><FaNetworkWired /> SECURE VPN TUNNEL</span>
                <span><FaFingerprint /> BIOMETRIC VERIFICATION</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;