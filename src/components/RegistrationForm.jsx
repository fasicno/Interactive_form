import React, { useState } from 'react';

export default function RegistrationForm({ onSuccess, isSuccess }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shakeFlags, setShakeFlags] = useState({});

  const patterns = {
    username: /^[a-zA-Z0-9]{3,20}$/,
    email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
  };

  const validateField = (name, value) => {
    if (value.trim() === '') {
      return 'This field is required';
    }
    
    if (name === 'username' && !patterns.username.test(value)) {
      return 'Username must be 3-20 alphanumeric characters';
    }
    
    if (name === 'email' && !patterns.email.test(value)) {
      return 'Please enter a valid email address';
    }

    if (name === 'password') {
      if (value.length < 8) return 'Password must be at least 8 characters';
    }

    if (name === 'confirmPassword') {
      if (value !== formData.password) return 'Passwords do not match';
    }

    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    const errorMsg = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: errorMsg }));

    if (name === 'password') {
      checkPasswordStrength(value);
      if (formData.confirmPassword) {
        setErrors(prev => ({ ...prev, confirmPassword: value !== formData.confirmPassword ? 'Passwords do not match' : (value !== formData.confirmPassword && formData.confirmPassword ? 'Passwords do not match' : '') }));
      }
    }
    
    if (name === 'confirmPassword') {
        setErrors(prev => ({...prev, confirmPassword: value !== formData.password ? 'Passwords do not match' : ''}))
    }
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (password.match(/[a-z]+/)) strength += 1;
    if (password.match(/[A-Z]+/)) strength += 1;
    if (password.match(/[0-9]+/)) strength += 1;
    if (password.match(/[$@#&!]+/)) strength += 1;
    setPasswordStrength(password.length === 0 ? 0 : strength);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      newErrors[key] = validateField(key, formData[key]);
    });

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(err => err !== '');
    
    if (!hasErrors) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        onSuccess();
      }, 1500);
    } else {
      const newShakeFlags = {};
      Object.keys(newErrors).forEach(key => {
        if (newErrors[key]) newShakeFlags[key] = true;
      });
      setShakeFlags(newShakeFlags);
      
      setTimeout(() => setShakeFlags({}), 500);
    }
  };

  const getStrengthClass = () => {
    if (passwordStrength === 0) return '';
    if (passwordStrength <= 2) return 'strength-weak';
    if (passwordStrength <= 4) return 'strength-medium';
    return 'strength-strong';
  };

  const getInputClass = (fieldName) => {
    let className = 'input-group';
    if (errors[fieldName]) className += ' error';
    else if (formData[fieldName] && !errors[fieldName]) className += ' success';
    
    if (shakeFlags[fieldName]) className += ' shake-active';
    
    return className;
  };

  return (
    <form id="registrationForm" noValidate onSubmit={handleSubmit} style={isSuccess ? { opacity: 0, pointerEvents: 'none', transform: 'scale(0.95)', transition: 'all 0.4s ease' } : {}}>
      <div className="form-header">
        <h2>Create Account</h2>
        <p>Join our premium platform today.</p>
      </div>

      <div className={getInputClass('username')}>
        <label htmlFor="username">Username</label>
        <input type="text" id="username" name="username" placeholder="Choose a username" autoComplete="off" value={formData.username} onChange={handleChange} />
        <div className="error-message">{errors.username}</div>
      </div>

      <div className={getInputClass('email')}>
        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" name="email" placeholder="name@example.com" autoComplete="off" value={formData.email} onChange={handleChange} />
        <div className="error-message">{errors.email}</div>
      </div>

      <div className={getInputClass('password')}>
        <label htmlFor="password">Password</label>
        <input type={showPassword ? "text" : "password"} id="password" name="password" placeholder="Minimum 8 characters" value={formData.password} onChange={handleChange} />
        <div className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
          ) : (
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
          )}
        </div>
        <div className="error-message">{errors.password}</div>
        <div className="password-strength" style={{ opacity: formData.password ? 1 : 0 }}>
          <div className={`strength-bar ${getStrengthClass()}`} style={{ width: passwordStrength === 0 ? '0%' : passwordStrength <= 2 ? '33%' : passwordStrength <= 4 ? '66%' : '100%' }}></div>
        </div>
      </div>

      <div className={getInputClass('confirmPassword')}>
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Confirm your password" value={formData.confirmPassword} onChange={handleChange} />
        <div className="error-message">{errors.confirmPassword}</div>
      </div>

      <button type="submit" className={`submit-btn ${isSubmitting ? 'loading' : ''}`} disabled={isSubmitting}>
        <span className="btn-text">Register Now</span>
        <span className="btn-loader"></span>
      </button>
    </form>
  );
}
