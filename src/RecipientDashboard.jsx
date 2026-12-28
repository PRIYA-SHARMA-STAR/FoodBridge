
import { useState } from 'react'
import './RecipientDashboard.css'

function RecipientDashboard({
  onBack,
  foods,
  claimFood,
  notifications,
  markNotificationRead,
  clearNotifications
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showNotifications, setShowNotifications] = useState(false)

  const unreadCount = notifications.filter(
    item => !item.read
  ).length

  const claimedFoods = foods.filter(
    food => food.claimedBy === 'Demo NGO'
  )

  const availableFoods = foods.filter(
    food => food.status === 'Available'
  )

  const filteredFoods = availableFoods.filter(food => {
    const matchesSearch =
      (food.foodName || food.name || '')
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (food.location || '')
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      food.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="recipient-dashboard">

      <aside className="recipient-sidebar">
        <h2>♻ FoodBridge</h2>

        <nav>
          <a className="active" href="#recipient-home">▦ Dashboard</a>
          <a href="#available-food">🍱 Available Food</a>
          <a href="#my-requests">▤ My Requests</a>
        </nav>

        <button className="recipient-back" onClick={onBack}>
          ← Back to Home
        </button>
      </aside>

      <main className="recipient-main">

        <header className="recipient-header" id="recipient-home">
          <div>
            <span className="recipient-small">RECIPIENT DASHBOARD</span>
            <h1>Welcome, Food Partner! 👋</h1>
            <p>Discover available food and make a difference.</p>
          </div>

          <div className="recipient-header-actions">

            <div className="notification-wrapper">
              <button
                className="notification-bell"
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Toggle notifications"
              >
                🔔
                {unreadCount > 0 && (
                  <span className="notification-count">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="notification-panel">
                  <div className="notification-heading">
                    <h3>Notifications</h3>
                    <button onClick={clearNotifications}>
                      Clear All
                    </button>
                  </div>

                  {notifications.length === 0 ? (
                    <p className="no-notifications">
                      No notifications yet.
                    </p>
                  ) : (
                    notifications.map(item => (
                      <div
                        key={item.id}
                        className={`notification-item ${item.read ? 'read' : 'unread'}`}
                        onClick={() => markNotificationRead(item.id)}
                      >
                        <p>{item.message}</p>
                        <small>{item.time}</small>
                        {!item.read && <span>New</span>}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="recipient-profile">🤝 NGO</div>

          </div>
        </header>

        <section className="recipient-stats">

          <div className="recipient-stat-card">
            <span>🍱</span>
            <p>Available Food</p>
            <h2>{availableFoods.length}</h2>
          </div>

          <div className="recipient-stat-card">
            <span>🤝</span>
            <p>My Claims</p>
            <h2>{claimedFoods.length}</h2>
          </div>

          <div className="recipient-stat-card">
            <span>💚</span>
            <p>Food Partners</p>
            <h2>03</h2>
          </div>

        </section>

        <section className="available-food-section" id="available-food">

          <div className="recipient-section-heading">
            <div>
              <span className="recipient-small">EXPLORE DONATIONS</span>
              <h2>Available Food</h2>
              <p>Find food donations shared by our community.</p>
            </div>
          </div>

          <div className="food-search-filter">

            <input
              type="text"
              placeholder="🔍 Search food by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Cooked Meals">Cooked Meals</option>
              <option value="Fruits & Vegetables">Fruits & Vegetables</option>
              <option value="Bakery Items">Bakery Items</option>
              <option value="Packaged Food">Packaged Food</option>
              <option value="Other">Other</option>
            </select>

          </div>

          {filteredFoods.length === 0 ? (
            <div className="recipient-empty">
              <span>🔍</span>
              <h3>No matching food found</h3>
              <p>Try changing your search or category filter.</p>
            </div>
          ) : (
            <div className="available-food-grid">

              {filteredFoods.map(food => (
                <article className="available-food-card" key={food.id}>

                  <div className="available-food-icon">🍱</div>

                  <span className="available-category">
                    {food.category}
                  </span>

                  <h3>{food.foodName || food.name}</h3>
                  <p>{food.description}</p>

                  <div className="food-info">
                    <span>📦 {food.quantity}</span>
                    <span>📍 {food.location}</span>
                    <span>
                      🕒 {food.expiry
                        ? new Date(food.expiry).toLocaleString()
                        : 'Not specified'}
                    </span>
                  </div>

                  <button
                    className="claim-food-btn"
                    onClick={() => claimFood(food)}
                  >
                    Claim Food →
                  </button>

                </article>
              ))}

            </div>
          )}

        </section>

        <section className="my-requests-section" id="my-requests">

          <div className="recipient-section-heading">
            <div>
              <span className="recipient-small">YOUR ACTIVITY</span>
              <h2>My Food Requests</h2>
            </div>
          </div>

          {claimedFoods.length === 0 ? (
            <div className="recipient-empty">
              <span>🤝</span>
              <h3>No food claims yet</h3>
              <p>Food you claim will appear here.</p>
            </div>
          ) : (
            <div className="claimed-food-list">

              {claimedFoods.map(food => (
                <div className="claimed-food-item" key={food.id}>

                  <div className="claimed-icon">🍱</div>

                  <div className="claimed-details">
                    <h3>{food.foodName || food.name}</h3>
                    <p>{food.quantity} · {food.location}</p>
                    <p>Pickup Status: {food.pickupStatus || 'Pending'}</p>
                  </div>

                  <span className="claimed-status">
                    {food.pickupStatus || 'Pending'}
                  </span>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  )
}

export default RecipientDashboard
