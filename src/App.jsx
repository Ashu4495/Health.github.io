import { useState } from 'react'
import './App.css'

function App() {
  const [userType, setUserType] = useState('patient')
  const [showSignUp, setShowSignUp] = useState(false)
  const [showSignIn, setShowSignIn] = useState(false)
  const [signInAadhaar, setSignInAadhaar] = useState('')
  const [signInPassword, setSignInPassword] = useState('')
  
  // Create account form states
  const [signUpUserType, setSignUpUserType] = useState('patient')
  const [signUpData, setSignUpData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    aadhaar: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  })

  // Form validation errors
  const [formErrors, setFormErrors] = useState({})

  // Password visibility states
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const validateForm = () => {
    const errors = {}
    
    // Check all required fields
    if (!signUpData.firstName.trim()) {
      errors.firstName = 'Please fill this field'
    }
    if (!signUpData.lastName.trim()) {
      errors.lastName = 'Please fill this field'
    }
    if (!signUpData.email.trim()) {
      errors.email = 'Please fill this field'
    } else if (!/\S+@\S+\.\S+/.test(signUpData.email)) {
      errors.email = 'Please enter a valid email address'
    }
    if (!signUpData.phone.trim()) {
      errors.phone = 'Please fill this field'
    } else if (!/^\d{10}$/.test(signUpData.phone.replace(/\D/g, ''))) {
      errors.phone = 'Please enter a valid 10-digit phone number'
    }
    if (!signUpData.aadhaar.trim()) {
      errors.aadhaar = 'Please fill this field'
    } else if (signUpData.aadhaar.length !== 12) {
      errors.aadhaar = 'Please enter a valid 12-digit Aadhaar number'
    }
    if (!signUpData.dateOfBirth) {
      errors.dateOfBirth = 'Please fill this field'
    }
    if (!signUpData.gender) {
      errors.gender = 'Please fill this field'
    }
    if (!signUpData.address.trim()) {
      errors.address = 'Please fill this field'
    }
    if (!signUpData.city.trim()) {
      errors.city = 'Please fill this field'
    }
    if (!signUpData.state.trim()) {
      errors.state = 'Please fill this field'
    }
    if (!signUpData.pincode.trim()) {
      errors.pincode = 'Please fill this field'
    } else if (!/^\d{6}$/.test(signUpData.pincode)) {
      errors.pincode = 'Please enter a valid 6-digit pincode'
    }
    if (!signUpData.password) {
      errors.password = 'Please fill this field'
    } else if (!allRequirementsMet) {
      errors.password = 'Password does not meet all requirements'
    }
    if (!signUpData.confirmPassword) {
      errors.confirmPassword = 'Please fill this field'
    } else if (!passwordsMatch) {
      errors.confirmPassword = 'Passwords do not match'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      console.log(`${signUpUserType} sign up:`, { userType: signUpUserType, ...signUpData })
      // Add your registration logic here
      alert('Account created successfully!')
    } else {
      // Scroll to first error
      const firstErrorField = Object.keys(formErrors)[0]
      const errorElement = document.getElementById(firstErrorField)
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }

  const handleSignIn = (e) => {
    e.preventDefault()
    console.log(`${userType} sign in with Aadhaar:`, { userType, aadhaar: signInAadhaar, password: signInPassword })
    // Add your authentication logic here
  }

  const handleLogoClick = (type) => {
    setUserType(type)
    setShowSignIn(true)
    setShowSignUp(false)
  }

  const handleAadhaarChange = (e) => {
    const value = e.target.value.replace(/\D/g, '') // Remove non-digits
    if (value.length <= 12) {
      setSignInAadhaar(value)
    }
  }

  const formatAadhaar = (aadhaar) => {
    if (aadhaar.length <= 4) return aadhaar
    if (aadhaar.length <= 8) return `${aadhaar.slice(0, 4)}-${aadhaar.slice(4)}`
    return `${aadhaar.slice(0, 4)}-${aadhaar.slice(4, 8)}-${aadhaar.slice(8)}`
  }

  const handleSignUpAadhaarChange = (e) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 12) {
      setSignUpData({ ...signUpData, aadhaar: value })
      // Clear error when user starts typing
      if (formErrors.aadhaar) {
        setFormErrors({ ...formErrors, aadhaar: '' })
      }
    }
  }

  const handleSignUpInputChange = (field, value) => {
    setSignUpData({ ...signUpData, [field]: value })
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors({ ...formErrors, [field]: '' })
    }
  }

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)
    const hasNumber = /\d/.test(password)
    const isLongEnough = password.length >= 8
    
    return { hasUpperCase, hasLowerCase, hasSpecialChar, hasNumber, isLongEnough }
  }

  const passwordValidation = validatePassword(signUpData.password)
  const allRequirementsMet = Object.values(passwordValidation).every(Boolean)
  const passwordsMatch = signUpData.password === signUpData.confirmPassword && signUpData.password !== ''

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1 className="logo">🏥 HealthCare</h1>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="user-selection">
          <h2 className="title">Choose Your Account Type</h2>
          
          {/* Big Patient and Doctor Logos */}
          <div className="logo-container">
            <div 
              className={`logo-option ${userType === 'patient' ? 'active' : ''}`}
              onClick={() => handleLogoClick('patient')}
            >
              <div className="big-logo">👤</div>
              <h3>Patient</h3>
              <p>Access your medical records and appointments</p>
            </div>
            
            <div 
              className={`logo-option ${userType === 'doctor' ? 'active' : ''}`}
              onClick={() => handleLogoClick('doctor')}
            >
              <div className="big-logo">👨‍⚕️</div>
              <h3>Doctor</h3>
              <p>Manage patients and medical services</p>
            </div>
          </div>

          {/* Sign In Dropdown */}
          {showSignIn && (
            <div className="signin-dropdown">
              <div className="dropdown-header">
                <h3>Sign In as {userType === 'patient' ? 'Patient' : 'Doctor'}</h3>
                <button 
                  className="close-btn"
                  onClick={() => setShowSignIn(false)}
                >
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleSignIn} className="signin-form">
                <div className="form-group">
                  <label htmlFor="signin-aadhaar" className="form-label">Aadhaar Number</label>
                  <input
                    type="text"
                    id="signin-aadhaar"
                    value={formatAadhaar(signInAadhaar)}
                    onChange={handleAadhaarChange}
                    placeholder="XXXX-XXXX-XXXX"
                    maxLength="14"
                    required
                    className="form-input"
                  />
                  <small className="input-hint">Enter 12-digit Aadhaar number</small>
                </div>
                
                <div className="form-group">
                  <label htmlFor="signin-password" className="form-label">Password</label>
                  <input
                    type="password"
                    id="signin-password"
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-options">
                  <label className="checkbox-container">
                    <input type="checkbox" />
                    <span className="checkmark"></span>
                    Remember me
                  </label>
                  <a href="#forgot" className="forgot-link">Forgot Password?</a>
                </div>

                <button type="submit" className="signin-submit-btn">
                  Sign In
                </button>
              </form>
            </div>
          )}

          {/* Create Account Section */}
          <div className="create-account-section">
            <button 
              className="create-account-btn"
              onClick={() => {
                setShowSignUp(!showSignUp)
                setShowSignIn(false)
                // Clear errors when opening form
                setFormErrors({})
              }}
            >
              {showSignUp ? 'Hide Form' : 'Create New Account'}
            </button>

            {showSignUp && (
              <form onSubmit={handleSignUp} className="signup-form">
                {/* User Type Selection */}
                <div className="form-group">
                  <label className="form-label">Account Type</label>
                  <div className="user-type-buttons">
                    <button
                      type="button"
                      className={`type-select-btn ${signUpUserType === 'patient' ? 'active' : ''}`}
                      onClick={() => setSignUpUserType('patient')}
                    >
                      👤 Patient
                    </button>
                    <button
                      type="button"
                      className={`type-select-btn ${signUpUserType === 'doctor' ? 'active' : ''}`}
                      onClick={() => setSignUpUserType('doctor')}
                    >
                      👨‍⚕️ Doctor
                    </button>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      value={signUpData.firstName}
                      onChange={(e) => handleSignUpInputChange('firstName', e.target.value)}
                      placeholder="Enter first name"
                      className={`form-input ${formErrors.firstName ? 'error' : ''}`}
                    />
                    {formErrors.firstName && (
                      <div className="error-message">{formErrors.firstName}</div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      value={signUpData.lastName}
                      onChange={(e) => handleSignUpInputChange('lastName', e.target.value)}
                      placeholder="Enter last name"
                      className={`form-input ${formErrors.lastName ? 'error' : ''}`}
                    />
                    {formErrors.lastName && (
                      <div className="error-message">{formErrors.lastName}</div>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      value={signUpData.email}
                      onChange={(e) => handleSignUpInputChange('email', e.target.value)}
                      placeholder="Enter email address"
                      className={`form-input ${formErrors.email ? 'error' : ''}`}
                    />
                    {formErrors.email && (
                      <div className="error-message">{formErrors.email}</div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      value={signUpData.phone}
                      onChange={(e) => handleSignUpInputChange('phone', e.target.value)}
                      placeholder="Enter phone number"
                      className={`form-input ${formErrors.phone ? 'error' : ''}`}
                    />
                    {formErrors.phone && (
                      <div className="error-message">{formErrors.phone}</div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="signup-aadhaar" className="form-label">Aadhaar Number</label>
                  <input
                    type="text"
                    id="signup-aadhaar"
                    value={formatAadhaar(signUpData.aadhaar)}
                    onChange={handleSignUpAadhaarChange}
                    placeholder="XXXX-XXXX-XXXX"
                    maxLength="14"
                    className={`form-input ${formErrors.aadhaar ? 'error' : ''}`}
                  />
                  <small className="input-hint">Enter 12-digit Aadhaar number</small>
                  {formErrors.aadhaar && (
                    <div className="error-message">{formErrors.aadhaar}</div>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="dateOfBirth" className="form-label">Date of Birth</label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      value={signUpData.dateOfBirth}
                      onChange={(e) => handleSignUpInputChange('dateOfBirth', e.target.value)}
                      className={`form-input ${formErrors.dateOfBirth ? 'error' : ''}`}
                    />
                    {formErrors.dateOfBirth && (
                      <div className="error-message">{formErrors.dateOfBirth}</div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="gender" className="form-label">Gender</label>
                    <select
                      id="gender"
                      value={signUpData.gender}
                      onChange={(e) => handleSignUpInputChange('gender', e.target.value)}
                      className={`form-input ${formErrors.gender ? 'error' : ''}`}
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {formErrors.gender && (
                      <div className="error-message">{formErrors.gender}</div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address" className="form-label">Address</label>
                  <textarea
                    id="address"
                    value={signUpData.address}
                    onChange={(e) => handleSignUpInputChange('address', e.target.value)}
                    placeholder="Enter your address"
                    className={`form-input ${formErrors.address ? 'error' : ''}`}
                    rows="3"
                  />
                  {formErrors.address && (
                    <div className="error-message">{formErrors.address}</div>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city" className="form-label">City</label>
                    <input
                      type="text"
                      id="city"
                      value={signUpData.city}
                      onChange={(e) => handleSignUpInputChange('city', e.target.value)}
                      placeholder="Enter city"
                      className={`form-input ${formErrors.city ? 'error' : ''}`}
                    />
                    {formErrors.city && (
                      <div className="error-message">{formErrors.city}</div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="state" className="form-label">State</label>
                    <input
                      type="text"
                      id="state"
                      value={signUpData.state}
                      onChange={(e) => handleSignUpInputChange('state', e.target.value)}
                      placeholder="Enter state"
                      className={`form-input ${formErrors.state ? 'error' : ''}`}
                    />
                    {formErrors.state && (
                      <div className="error-message">{formErrors.state}</div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="pincode" className="form-label">Pincode</label>
                    <input
                      type="text"
                      id="pincode"
                      value={signUpData.pincode}
                      onChange={(e) => handleSignUpInputChange('pincode', e.target.value)}
                      placeholder="Enter pincode"
                      className={`form-input ${formErrors.pincode ? 'error' : ''}`}
                    />
                    {formErrors.pincode && (
                      <div className="error-message">{formErrors.pincode}</div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="signup-password" className="form-label">Password</label>
                  <div className="password-input-container">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="signup-password"
                      value={signUpData.password}
                      onChange={(e) => handleSignUpInputChange('password', e.target.value)}
                      placeholder="Create a password"
                      className={`form-input ${formErrors.password ? 'error' : ''}`}
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "🔒" : "🔓"}
                    </button>
                  </div>
                  
                  {/* Password Requirements - Only show if not all met */}
                  {!allRequirementsMet && (
                    <div className="password-requirements">
                      <h4>Password Requirements:</h4>
                      <div className="requirement-item">
                        <span className={`requirement ${passwordValidation.hasUpperCase ? 'valid' : 'invalid'}`}>
                          {passwordValidation.hasUpperCase ? '✓' : '✗'}
                        </span>
                        At least one uppercase letter (A-Z)
                      </div>
                      <div className="requirement-item">
                        <span className={`requirement ${passwordValidation.hasLowerCase ? 'valid' : 'invalid'}`}>
                          {passwordValidation.hasLowerCase ? '✓' : '✗'}
                        </span>
                        At least one lowercase letter (a-z)
                      </div>
                      <div className="requirement-item">
                        <span className={`requirement ${passwordValidation.hasSpecialChar ? 'valid' : 'invalid'}`}>
                          {passwordValidation.hasSpecialChar ? '✓' : '✗'}
                        </span>
                        At least one special character (!@#$%^&*)
                      </div>
                      <div className="requirement-item">
                        <span className={`requirement ${passwordValidation.hasNumber ? 'valid' : 'invalid'}`}>
                          {passwordValidation.hasNumber ? '✓' : '✗'}
                        </span>
                        At least one number (0-9)
                      </div>
                      <div className="requirement-item">
                        <span className={`requirement ${passwordValidation.isLongEnough ? 'valid' : 'invalid'}`}>
                          {passwordValidation.isLongEnough ? '✓' : '✗'}
                        </span>
                        Minimum 8 characters long
                      </div>
                    </div>
                  )}

                  {/* Success Message when all requirements met */}
                  {allRequirementsMet && (
                    <div className="password-success">
                      <span className="success-icon">✅</span>
                      <span className="success-text">Password meets all requirements!</span>
                    </div>
                  )}

                  {formErrors.password && (
                    <div className="error-message">{formErrors.password}</div>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="confirm-password" className="form-label">Confirm Password</label>
                  <div className="password-input-container">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirm-password"
                      value={signUpData.confirmPassword}
                      onChange={(e) => handleSignUpInputChange('confirmPassword', e.target.value)}
                      placeholder="Confirm your password"
                      className={`form-input ${formErrors.confirmPassword ? 'error' : ''}`}
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? "🔒" : "🔓"}
                    </button>
                  </div>
                  
                  {/* Password Match Validation */}
                  {signUpData.confirmPassword && !formErrors.confirmPassword && (
                    <div className={`password-match ${passwordsMatch ? 'match' : 'no-match'}`}>
                      <span className="match-icon">
                        {passwordsMatch ? '✅' : '❌'}
                      </span>
                      <span className="match-text">
                        {passwordsMatch ? 'Passwords match!' : 'Passwords do not match'}
                      </span>
                    </div>
                  )}

                  {formErrors.confirmPassword && (
                    <div className="error-message">{formErrors.confirmPassword}</div>
                  )}
                </div>

                <button type="submit" className="signup-submit-btn">
                  Create {signUpUserType === 'patient' ? 'Patient' : 'Doctor'} Account
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
