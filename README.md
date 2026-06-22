# ✈️ Airport Booking Portal

A fully functional frontend Airport Booking System built with React.js and Tailwind CSS.

## 🔗 Live Demo
> Coming soon

---

## 📌 Features

- 🔐 Role-based Authentication (Passenger, Employee, Admin)
- 🧳 Passenger: Search flights, book tickets, seat selection, cancel bookings
- 👷 Employee: View and update booking statuses
- 🛡️ Admin: Manage flights (add/edit/delete), manage users, dashboard overview
- 🌙 Dark / Light mode toggle
- 🔔 Toast notifications
- 💾 Local Storage for data persistence
- 📱 Fully responsive design

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend framework |
| React Router DOM | Page navigation |
| Tailwind CSS v3 | Styling |
| React Icons | Icons |
| React Hot Toast | Notifications |
| Local Storage | Data persistence |

---

## 👤 Demo Accounts

| Role | Email | Password |
|---|---|---|
| Passenger | passenger@demo.com | 123456 |
| Employee | employee@demo.com | 123456 |
| Admin | admin@demo.com | 123456 |

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/ArooJ-fatima0301/airport-booking-portal.git
```

2. **Go into the project folder**
```bash
   cd airport-booking-portal
```

3. **Install dependencies**
```bash
   npm install
```

4. **Start the development server**
```bash
   npm start
```

5. **Open in browser**
http://localhost:3000

---

## 📁 Folder Structure

src/

├── assets/

├── components/

│   ├── Layout.jsx

│   ├── Navbar.jsx

│   ├── Sidebar.jsx

│   ├── StatCard.jsx

│   ├── SeatSelector.jsx

│   └── ProtectedRoute.jsx

├── context/

│   └── AuthContext.jsx

├── data/

│   └── dummyData.js

├── pages/

│   ├── auth/

│   │   ├── Login.jsx

│   │   └── Register.jsx

│   ├── passenger/

│   │   ├── SearchFlights.jsx

│   │   └── MyBookings.jsx

│   ├── employee/

│   │   └── ManageBookings.jsx

│   ├── admin/

│   │   ├── AdminDashboard.jsx

│   │   ├── ManageFlights.jsx

│   │   └── ManageUsers.jsx

│   ├── Dashboard.jsx

│   ├── Profile.jsx

│   └── Contact.jsx

├── routes/

│   └── AppRoutes.jsx

├── App.jsx

└── index.css

---

## 📸 Screenshots

> ### Login Page
![Login](src/assets/screenshots/login.png)

### Dashboard
![Dashboard](src/assets/screenshots/dashboard.png)

### Search Flights
![Flights](src/assets/screenshots/flights.png)

### Seat Selection
![Seat Selector](src/assets/screenshots/seat-selector.png)

### Admin Dashboard
![Admin](src/assets/screenshots/admin.png)

### Dark Mode
![Dark Mode](src/assets/screenshots/dark-mode.png)

---

## 👨‍💻 Developer

**Arooj Fatima**  
Submitted for: Airport Booking Portal Task  
Assigned by: Usama Aslam