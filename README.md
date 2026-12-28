# ♻️ FoodBridge – Smart Food Sharing Platform

**Share Food. Spread Hope.**

🌐 **Live Website:** https://foodbridge-webapp.netlify.app

📂 **GitHub Repository:** https://github.com/PRIYA-SHARMA-STAR/FoodBridge

## 🌟 About the Project

FoodBridge is a web-based food-sharing platform designed to connect food donors with recipient organisations and communities. It aims to reduce food wastage by making surplus food easier to discover, claim and manage.

## ✨ Features

### 👤 Donor Dashboard
- Add surplus food donations.
- View and manage food listings.
- Track donation and pickup status.
- Receive notifications when food is claimed.

### 🤝 Recipient Dashboard
- Browse available food donations.
- Search by food name and location.
- Filter donations by category.
- Claim available food.
- Track pickup requests.

### 🛡️ Admin Dashboard
- View all food donations.
- Monitor donation statistics.
- Track available and claimed donations.
- Delete food listings.
- Receive administrative notifications.

### 🔔 Notification System
- Role-based notifications.
- Unread notification counter.
- Mark notifications as read.
- Clear all notifications.

### 📊 Impact Statistics
- Total donations.
- Available food.
- Claimed donations.
- Completed pickups.

## 🛠️ Tech Stack

- **Frontend:** React.js
- **Build Tool:** Vite
- **Languages:** JavaScript, HTML5, CSS3
- **Version Control:** Git & GitHub
- **Deployment:** Netlify

## 🚀 Run Locally

### Prerequisites
- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/PRIYA-SHARMA-STAR/FoodBridge.git
   ```

2. Navigate to the project directory:

   ```bash
   cd FoodBridge
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## 📁 Project Structure

```text
FoodBridge/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── Auth.jsx
│   ├── Auth.css
│   ├── DonorDashboard.jsx
│   ├── DonorDashboard.css
│   ├── RecipientDashboard.jsx
│   ├── RecipientDashboard.css
│   ├── AdminDashboard.jsx
│   ├── AdminDashboard.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## ⚠️ Project Status

FoodBridge is currently a **frontend prototype**.

- Uses React state and demonstration data.
- Authentication is simulated for demonstration purposes.
- Food data and notifications are stored in application memory.
- No production backend or persistent database is currently connected.

## 🎯 Project Objective

To use technology to encourage responsible food sharing, reduce food wastage and connect surplus food with communities that need it.

## 👩‍💻 Developer

**Priya Sharma**

GitHub: [PRIYA-SHARMA-STAR](https://github.com/PRIYA-SHARMA-STAR)

## 📜 License

Developed for educational and demonstration purposes.
The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
