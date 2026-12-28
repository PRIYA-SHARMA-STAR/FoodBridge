
import { useState } from 'react'
import './DonorDashboard.css'

function DonorDashboard({
  onBack,
  foods,
  addFood,
  updateFoodStatus,
  notifications,
  markNotificationRead,
  clearNotifications
}) {
  const [showForm, setShowForm] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const [form, setForm] = useState({
    foodName: '',
    category: 'Cooked Meals',
    quantity: '',
    location: '',
    expiry: '',
    description: ''
  })

  const unreadCount = notifications.filter(
    item => !item.read
  ).length

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newFood = {
      ...form,
      id: Date.now(),
      status: 'Available'
    }

    addFood(newFood)

    setForm({
      foodName: '',
      category: 'Cooked Meals',
      quantity: '',
      location: '',
      expiry: '',
      description: ''
    })

    setShowForm(false)
  }

  const availableCount = foods.filter(
    food => food.status === 'Available'
  ).length

  const claimedCount = foods.filter(
    food => food.status === 'Claimed'
  ).length

  return (
    <div className="donor-dashboard">

      <aside className="donor-sidebar">
        <h2>♻ FoodBridge</h2>

        <nav>
          <a className="active">▦ Dashboard</a>
          <a onClick={() => setShowForm(true)}>＋ Add Food</a>
          <a href="#my-food">▤ My Donations</a>
        </nav>

        <button className="sidebar-back" onClick={onBack}>
          ← Back to Home
        </button>
      </aside>

      <main className="donor-main">

        <header className="donor-header">
          <div>
            <span className="donor-small">DONOR DASHBOARD</span>
            <h1>Welcome, Food Donor! 👋</h1>
            <p>Make a difference by sharing surplus food.</p>
          </div>

          <div className="donor-header-actions">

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

            <button
              className="add-food-btn"
              onClick={() => setShowForm(!showForm)}
            >
              + Add New Food
            </button>

          </div>
        </header>

        <section className="donor-stats">

          <div className="donor-stat-card">
            <span>🍱</span>
            <p>Total Donations</p>
            <h2>{foods.length}</h2>
          </div>

          <div className="donor-stat-card">
            <span>🟢</span>
            <p>Available Food</p>
            <h2>{availableCount}</h2>
          </div>

          <div className="donor-stat-card">
            <span>🤝</span>
            <p>Claimed Donations</p>
            <h2>{claimedCount}</h2>
          </div>

        </section>

        {showForm && (
          <section className="food-form-section">
            <div className="section-heading">
              <div>
                <span className="donor-small">NEW DONATION</span>
                <h2>Add Food Details</h2>
              </div>

              <button
                className="close-form"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="food-form">

              <label>Food Name</label>
              <input
                name="foodName"
                value={form.foodName}
                onChange={handleChange}
                placeholder="e.g. Fresh Vegetable Meals"
                required
              />

              <label>Food Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option>Cooked Meals</option>
                <option>Fruits & Vegetables</option>
                <option>Bakery Items</option>
                <option>Packaged Food</option>
                <option>Other</option>
              </select>

              <label>Quantity</label>
              <input
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                placeholder="e.g. 20 meal portions"
                required
              />

              <label>Pickup Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Enter pickup location"
                required
              />

              <label>Best Before / Pickup Deadline</label>
              <input
                type="datetime-local"
                name="expiry"
                value={form.expiry}
                onChange={handleChange}
                required
              />

              <label>Additional Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Add food condition or pickup instructions..."
                rows="3"
              />

              <button type="submit" className="submit-food-btn">
                Publish Food Donation →
              </button>

            </form>
          </section>
        )}

        <section className="my-donations" id="my-food">

          <div className="section-heading">
            <div>
              <span className="donor-small">YOUR CONTRIBUTION</span>
              <h2>My Food Donations</h2>
            </div>
          </div>

          {foods.length === 0 ? (
            <div className="empty-donations">
              <div>🥗</div>
              <h3>No donations yet</h3>
              <p>Your food donations will appear here.</p>
              <button onClick={() => setShowForm(true)}>
                Add Your First Donation
              </button>
            </div>
          ) : (
            <div className="food-list">

              {foods.map(food => (
                <article className="food-item" key={food.id}>

                  <div className="food-item-icon">🍱</div>

                  <div className="food-item-details">
                    <h3>{food.foodName}</h3>
                    <p>{food.category} · {food.quantity}</p>
                    <p>📍 {food.location}</p>

                    <p>
                      Deadline: {food.expiry
                        ? new Date(food.expiry).toLocaleString()
                        : 'Not specified'}
                    </p>

                    {food.description && <p>{food.description}</p>}

                    {food.claimedBy && (
                      <p>Claimed By: {food.claimedBy}</p>
                    )}

                    {food.pickupStatus && (
                      <p>
                        Pickup Status: <strong>{food.pickupStatus}</strong>
                      </p>
                    )}
                  </div>

                  <span className="food-status">
                    {food.status}
                  </span>

                  {food.status === 'Claimed' &&
                    food.pickupStatus !== 'Completed' && (
                      <button
                        type="button"
                        className="pickup-status-btn"
                        onClick={() => updateFoodStatus(food)}
                      >
                        {food.pickupStatus === 'Pending'
                          ? 'Mark as Picked Up'
                          : 'Mark as Completed'}
                      </button>
                    )}

                </article>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  )
}

export default DonorDashboard
