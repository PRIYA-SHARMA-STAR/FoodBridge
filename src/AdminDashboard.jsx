
import { useState } from 'react'
import './AdminDashboard.css'

function AdminDashboard({
  onBack,
  foods,
  deleteFood,
  notifications,
  markNotificationRead,
  clearNotifications
}) {
  const [showNotifications, setShowNotifications] = useState(false)

  const unreadCount = notifications.filter(
    item => !item.read
  ).length

  const totalDonations = foods.length

  const availableDonations = foods.filter(
    food => food.status === 'Available'
  ).length

  const claimedDonations = foods.filter(
    food => food.status === 'Claimed'
  ).length

  const completedPickups = foods.filter(
    food => food.pickupStatus === 'Completed'
  ).length

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this donation?'
    )

    if (!confirmDelete) return

    deleteFood(id)
  }

  return (
    <div className="admin-dashboard">

      <header className="admin-header">
        <div>
          <h1>♻ FoodBridge Admin</h1>
          <p>Monitor food donations and pickup activity.</p>
        </div>

        <div className="admin-header-actions">

          <div className="admin-notification-wrapper">
            <button
              className="admin-notification-bell"
              onClick={() => setShowNotifications(!showNotifications)}
              aria-label="Toggle notifications"
            >
              🔔
              {unreadCount > 0 && (
                <span className="admin-notification-count">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="admin-notification-panel">

                <div className="admin-notification-heading">
                  <h3>Notifications</h3>
                  <button onClick={clearNotifications}>
                    Clear All
                  </button>
                </div>

                {notifications.length === 0 ? (
                  <p className="admin-no-notifications">
                    No notifications yet.
                  </p>
                ) : (
                  notifications.map(item => (
                    <div
                      key={item.id}
                      className={`admin-notification-item ${item.read ? 'read' : 'unread'}`}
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
            onClick={onBack}
            className="admin-back-btn"
          >
            ← Back to Home
          </button>

        </div>
      </header>

      <section className="admin-welcome">
        <h2>Admin Dashboard</h2>
        <p>
          Here's an overview of all activity on FoodBridge.
        </p>
      </section>

      <section className="admin-stats">

        <div className="admin-stat-card">
          <h3>Total Donations</h3>
          <strong>{totalDonations}</strong>
        </div>

        <div className="admin-stat-card">
          <h3>Available Donations</h3>
          <strong>{availableDonations}</strong>
        </div>

        <div className="admin-stat-card">
          <h3>Claimed Donations</h3>
          <strong>{claimedDonations}</strong>
        </div>

        <div className="admin-stat-card">
          <h3>Completed Pickups</h3>
          <strong>{completedPickups}</strong>
        </div>

      </section>

      <section className="admin-donations">

        <div className="admin-section-heading">
          <div>
            <h2>All Food Donations</h2>
            <p>Manage and monitor all food listings.</p>
          </div>

          <span className="admin-total">
            {totalDonations} Donations
          </span>
        </div>

        {foods.length === 0 ? (
          <div className="admin-empty">
            <h3>No donations yet</h3>
            <p>
              Food donations added by donors will appear here.
            </p>
          </div>
        ) : (
          <div className="admin-table-wrapper">

            <table className="admin-table">

              <thead>
                <tr>
                  <th>Food Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Location</th>
                  <th>Donation Status</th>
                  <th>Claimed By</th>
                  <th>Pickup Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {foods.map(food => (
                  <tr key={food.id}>

                    <td>
                      {food.foodName || food.name || 'N/A'}
                    </td>

                    <td>{food.category || 'N/A'}</td>
                    <td>{food.quantity || 'N/A'}</td>
                    <td>{food.location || 'N/A'}</td>

                    <td>
                      <span
                        className={`admin-status ${
                          food.status === 'Claimed'
                            ? 'claimed'
                            : 'available'
                        }`}
                      >
                        {food.status || 'Available'}
                      </span>
                    </td>

                    <td>{food.claimedBy || '—'}</td>
                    <td>{food.pickupStatus || '—'}</td>

                    <td>
                      <button
                        className="admin-delete-btn"
                        onClick={() => handleDelete(food.id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

      </section>

      <footer className="admin-footer">
        <p>FoodBridge © 2026 | Admin Management Panel</p>
      </footer>

    </div>
  )
}

export default AdminDashboard
