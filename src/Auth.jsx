
import { useState } from 'react'
import './Auth.css'

function Auth({ onBack, onLogin, initialRole = 'donor' }) {
  const [isLogin, setIsLogin] = useState(true)
  const [role, setRole] = useState(initialRole)
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (role === 'admin' && !isLogin) {
      setMessage('Admin registration is not available.')
      return
    }

    onLogin(role)
  }

  return (
    <div className="auth-page">

      <div className="auth-left">
        <button className="back-home" onClick={onBack}>
          ← Back to Home
        </button>

        <div className="auth-brand">
          <span>♻</span> FoodBridge
        </div>

        <div className="auth-welcome">
          <span className="auth-tag">SHARE FOOD. SPREAD HOPE.</span>

          <h1>
            Small acts,
            <br />
            <span>Big impact.</span>
          </h1>

          <p>
            Join our community and help connect surplus food
            with people and organisations who need it.
          </p>

          <div className="auth-illustration">🥗 🤝 💚</div>

          <div className="auth-promise">
            Together, let's make food sharing easier.
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">

          <div className="auth-heading">
            <span className="auth-tag">
              {isLogin ? 'WELCOME BACK' : 'JOIN OUR COMMUNITY'}
            </span>

            <h2>
              {isLogin ? 'Login to FoodBridge' : 'Create your account'}
            </h2>

            <p>
              {isLogin
                ? 'Enter your details to continue.'
                : 'A few details to get you started.'}
            </p>
          </div>

          <div className="auth-switch">
            <button
              className={isLogin ? 'active' : ''}
              onClick={() => {
                setIsLogin(true)
                setMessage('')
                setRole(initialRole)
              }}
            >
              Login
            </button>

            <button
              className={!isLogin ? 'active' : ''}
              onClick={() => {
                setIsLogin(false)
                setMessage('')
                if (role === 'admin') setRole('donor')
              }}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <>
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                />
              </>
            )}

            <label>I want to continue as</label>

            <div className="role-options">

              <button
                type="button"
                className={role === 'donor' ? 'selected' : ''}
                onClick={() => setRole('donor')}
              >
                🍱 Food Donor
              </button>

              <button
                type="button"
                className={role === 'recipient' ? 'selected' : ''}
                onClick={() => setRole('recipient')}
              >
                🤝 NGO / Recipient
              </button>

              {isLogin && (
                <button
                  type="button"
                  className={role === 'admin' ? 'selected' : ''}
                  onClick={() => setRole('admin')}
                >
                  🛡️ Admin
                </button>
              )}

            </div>

            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              minLength="6"
              required
            />

            {!isLogin && (
              <>
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                />
              </>
            )}

            {isLogin && (
              <div className="auth-extra">
                <label className="remember-label">
                  <input type="checkbox" />
                  Remember me
                </label>

                <span>Forgot password?</span>
              </div>
            )}

            <button className="auth-submit" type="submit">
              {isLogin ? 'Login to Account →' : 'Create Account →'}
            </button>

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}

          </form>

          <div className="auth-bottom">
            {isLogin ? "Don't have an account?" : 'Already a member?'}

            <button
              onClick={() => {
                setIsLogin(!isLogin)
                setMessage('')
                if (role === 'admin') setRole('donor')
              }}
            >
              {isLogin ? 'Register here' : 'Login here'}
            </button>
          </div>

          <p className="auth-terms">
            By continuing, you agree to use FoodBridge responsibly.
          </p>

        </div>
      </div>

    </div>
  )
}

export default Auth
