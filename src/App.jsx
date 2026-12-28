
import { useState } from 'react'
import Auth from './Auth'
import './App.css'
import AdminDashboard from './AdminDashboard'
import DonorDashboard from './DonorDashboard'
import RecipientDashboard from './RecipientDashboard'

function App() {
  const [showDashboard, setShowDashboard] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [showRecipientDashboard, setShowRecipientDashboard] = useState(false)
  const [showAdminDashboard, setShowAdminDashboard] = useState(false)

  const [foods, setFoods] = useState([])
  const [notifications, setNotifications] = useState([])

  const [selectedRole, setSelectedRole] = useState('donor')

  const openAuth = (role) => {
    setSelectedRole(role)
    setShowAuth(true)
  }

  // Add notification
  const addNotification = (role, message, type = 'info') => {
    const notification = {
      id: Date.now() + Math.random(),
      role,
      message,
      type,
      read: false,
      time: new Date().toLocaleTimeString()
    }

    setNotifications(prev => [notification, ...prev])
  }

  // Mark notification as read
  const markNotificationRead = (id) => {
    setNotifications(prev =>
      prev.map(item =>
        item.id === id ? { ...item, read: true } : item
      )
    )
  }

  // Clear notifications for a role
  const clearNotifications = (role) => {
    setNotifications(prev =>
      prev.filter(item => item.role !== role)
    )
  }

  // Add new food donation
  const addFood = (food) => {
    setFoods(prev => [...prev, food])

    addNotification(
      'admin',
      `New food donation added: ${food.foodName}`,
      'success'
    )
  }

  // Claim food
  const claimFood = (food) => {
    setFoods(prev =>
      prev.map(item =>
        item.id === food.id
          ? {
              ...item,
              status: 'Claimed',
              claimedBy: 'Demo NGO',
              pickupStatus: 'Pending'
            }
          : item
      )
    )

    addNotification(
      'donor',
      `${food.foodName} has been claimed by Demo NGO.`,
      'success'
    )

    addNotification(
      'recipient',
      `Your request for ${food.foodName} has been submitted.`,
      'success'
    )
  }

  // Update pickup status
  const updateFoodStatus = (food) => {
    const nextStatus =
      food.pickupStatus === 'Pending'
        ? 'Picked Up'
        : 'Completed'

    setFoods(prev =>
      prev.map(item =>
        item.id === food.id
          ? { ...item, pickupStatus: nextStatus }
          : item
      )
    )

    addNotification(
      'recipient',
      `Pickup status for ${food.foodName} updated to ${nextStatus}.`,
      'info'
    )
  }

  // Delete donation
  const deleteFood = (id) => {
    const food = foods.find(item => item.id === id)

    setFoods(prev => prev.filter(item => item.id !== id))

    if (food) {
      addNotification(
        'admin',
        `Donation "${food.foodName}" was deleted.`,
        'warning'
      )
    }
  }

  const handleLogout = () => {
    setShowDashboard(false)
    setShowRecipientDashboard(false)
    setShowAdminDashboard(false)
    setShowAuth(false)
    setSelectedRole('donor')
  }

  const totalDonations = foods.length

  const availableFood = foods.filter(
    food => food.status === 'Available'
  ).length

  const completedPickups = foods.filter(
    food => food.pickupStatus === 'Completed'
  ).length

  const claimedDonations = foods.filter(
    food => food.status === 'Claimed'
  ).length

  if (showDashboard) {
    return (
      <DonorDashboard
        onBack={handleLogout}
        foods={foods}
        addFood={addFood}
        updateFoodStatus={updateFoodStatus}
        notifications={notifications.filter(n => n.role === 'donor')}
        markNotificationRead={markNotificationRead}
        clearNotifications={() => clearNotifications('donor')}
      />
    )
  }

  if (showRecipientDashboard) {
    return (
      <RecipientDashboard
        onBack={handleLogout}
        foods={foods}
        claimFood={claimFood}
        notifications={notifications.filter(n => n.role === 'recipient')}
        markNotificationRead={markNotificationRead}
        clearNotifications={() => clearNotifications('recipient')}
      />
    )
  }

  if (showAdminDashboard) {
    return (
      <AdminDashboard
        onBack={handleLogout}
        foods={foods}
        deleteFood={deleteFood}
        notifications={notifications.filter(n => n.role === 'admin')}
        markNotificationRead={markNotificationRead}
        clearNotifications={() => clearNotifications('admin')}
      />
    )
  }

  if (showAuth) {
    return (
      <Auth
        onBack={() => setShowAuth(false)}
        onLogin={(role) => {
          setShowAuth(false)

          if (role === 'admin') {
            setShowAdminDashboard(true)
          } else if (role === 'recipient') {
            setShowRecipientDashboard(true)
          } else {
            setShowDashboard(true)
          }
        }}
        initialRole={selectedRole}
      />
    )
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">♻</span>
          FoodBridge
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#how">How It Works</a>
          <a href="#impact">Our Impact</a>
        </div>

        <div className="nav-buttons">
          <button
            className="login-btn"
            onClick={() => openAuth('donor')}
          >
            Login
          </button>

          <button
            className="nav-donate"
            onClick={() => openAuth('donor')}
          >
            Donate Food
          </button>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="tagline">
              ✨ SHARE FOOD. SPREAD HOPE.
            </span>

            <h1>
              Turning Surplus Food
              <br />
              Into <span>Smiles.</span>
            </h1>

            <p>
              FoodBridge connects people and organisations with surplus food
              to those who need it. Together, we can reduce food waste and
              build a hunger-free community.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => openAuth('donor')}
              >
                Donate Food →
              </button>

              <button
                className="secondary-btn"
                onClick={() => openAuth('recipient')}
              >
                Find Food
              </button>
            </div>

            <div className="trust-text">
              ❤️ Connecting communities • Reducing food waste
            </div>
          </div>

          <div className="hero-visual">
            <div className="food-circle">
              <span>🥗</span>
            </div>

            <div className="floating-card card-one">
              <span>🍱</span>
              <div>
                <strong>Fresh Food</strong>
                <small>Ready to share</small>
              </div>
            </div>

            <div className="floating-card card-two">
              <span>💚</span>
              <div>
                <strong>Less Waste</strong>
                <small>More Smiles</small>
              </div>
            </div>

            <div className="sparkle sparkle-one">✦</div>
            <div className="sparkle sparkle-two">✧</div>
          </div>
        </section>

        <section className="stats-section" id="impact">
          <div>
            <h2>Our Impact</h2>
            <p>Every donation makes a difference.</p>
          </div>

          <div className="stat">
            <strong>{totalDonations}</strong>
            <span>Total Donations</span>
          </div>

          <div className="stat">
            <strong>{availableFood}</strong>
            <span>Available Food</span>
          </div>

          <div className="stat">
            <strong>{claimedDonations}</strong>
            <span>Claimed Donations</span>
          </div>

          <div className="stat">
            <strong>{completedPickups}</strong>
            <span>Completed Pickups</span>
          </div>
        </section>

        <section className="how-section" id="how">
          <span className="tagline">SIMPLE. SMART. IMPACTFUL.</span>
          <h2>How FoodBridge Works</h2>

          <p className="section-description">
            Three simple steps can make a meaningful difference.
          </p>

          <div className="steps">
            <div className="step-card">
              <div className="step-icon">🍲</div>
              <h3>1. Donate Food</h3>
              <p>
                Donors list their available surplus food with quantity
                and pickup details.
              </p>
            </div>

            <div className="step-card">
              <div className="step-icon">🤝</div>
              <h3>2. Connect</h3>
              <p>
                Recipients discover available donations and request
                a suitable pickup.
              </p>
            </div>

            <div className="step-card">
              <div className="step-icon">💚</div>
              <h3>3. Make an Impact</h3>
              <p>
                Coordinate collection and help good food reach
                people who need it.
              </p>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div>
            <span className="tagline">OUR PURPOSE</span>
            <h2>Good Food Deserves a Better Destination.</h2>
          </div>

          <p>
            FoodBridge is a smart food-sharing platform designed to connect
            food donors, recipient organisations and communities through
            technology. Our goal is to make surplus food easier to discover,
            coordinate and share responsibly.
          </p>
        </section>
      </main>

      <footer>
        <div className="logo">
          <span className="logo-icon">♻</span>
          FoodBridge
        </div>

        <p>
          Bridging the gap between surplus food and those in need.
        </p>

        <span>© 2026 FoodBridge. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default App
