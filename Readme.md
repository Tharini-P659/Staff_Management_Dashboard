# 📋 Staff Management System

A full-stack Staff Management web application built with **React.js** (frontend) and **Node.js + Express** (backend), using a **JSON file** as the database.

---

## 🚀 Features

- 🔐 Admin Login with role-based access
- 👤 Staff Login
- ➕ Add new Staff
- 📋 View all Staff list
- ✏️ Update Staff details
- 🗑️ Delete Staff
- 🚗 Car Image Marking (Dent / Broken / Scratch)
- 💾 Save marked car image as PNG

---

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React.js, React Router  |
| Backend   | Node.js, Express.js     |
| Database  | JSON file (staff_data.json) |
| HTTP Client | Axios               |
| Styling   | Inline CSS              |

---

## 📁 Folder Structure

```
Staff-Management/
│
├── backend/                        # Node.js + Express server
│   ├── data/
│   │   └── staff_data.json         # JSON database (passwords stored here)
│   ├── server.js                   # Express API routes
│   └── package.json
│
├── frontend/                       # React.js app
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── staffApi.js         # All Axios API call functions
│   │   │
│   │   ├── assets/
│   │   │   └── car.svg             # Car image for marking
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Auth state (login/logout/user)
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminLogin.jsx      # Admin login page
│   │   │   ├── StaffLogin.jsx      # Staff login page
│   │   │   ├── Dashboard.jsx       # Admin dashboard
│   │   │   ├── AddStaff.jsx        # Add new staff form
│   │   │   ├── StaffList.jsx       # View all staff table
│   │   │   └── ImageMarking.jsx    # Car damage marking canvas
│   │   │
│   │   ├── components/
│   │   │   └── Layout.jsx          # Sidebar + header layout wrapper
│   │   │
│   │   ├── App.jsx                 # Routes defined here
│   │   └── index.js                # React entry point
│   │
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🗂️ JSON Data Structure

The `staff_data.json` file acts as the database and holds two sections — `admin` and `staff`.

```json
{
  "admin": {
    "ad_id": "001",
    "role": "admin",
    "name": "Admin",
    "email": "admin@gmail.com",
    "password": "Admin@123"
  },
  "staff": [
    {
      "st_id": "001",
      "name": "John Doe",
      "email": "john@gmail.com",
      "phone": "9876543210",
      "role": "Manager",
      "username": "john123",
      "password": "John@123"
    },
    {
      "st_id": "002",
      "name": "Priya Sharma",
      "email": "priya@gmail.com",
      "phone": "9123456780",
      "role": "HR",
      "username": "priya123",
      "password": "Priya@123"
    }
  ]
}
```
---

## 🔐 Role-Based Access

| Feature       | Admin | Staff |
|---------------|-------|-------|
| Dashboard     | ✅    | ❌    |
| Add Staff     | ✅    | ❌    |
| Staff List    | ✅    | ✅    |
| Car Marking   | ❌    | ✅    |

---

## 🧑‍💻 Getting Started

### Prerequisites

Make sure you have these installed:
- [Node.js](https://nodejs.org/) (v16 or above)
- npm

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/staff-management.git
cd staff-management
```

---

### 2️⃣ Set Up the Backend

```bash
cd backend
npm install
```

Create the data file from the sample:

```bash
cp data/staff_data.example.json data/staff_data.json
```

Start the backend server:

```bash
node server.js
# or with auto-restart:
npx nodemon server.js
```

Backend runs at: `http://localhost:5000`

---

### 3️⃣ Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🔑 Default Login Credentials

### Admin
| Field    | Value             |
|----------|-------------------|
| Email    | admin@gmail.com   |
| Password | Admin@123         |

### Staff (example)
| Field    | Value             |
|----------|-------------------|
| Username | john123           |
| Password | John@123          |

---

## 🚗 Car Image Marking

- Select damage type: **Dent** (yellow), **Broken** (red), **Scratch** (green)
- Draw on the car image to mark damage
- **Undo** removes the last stroke (image stays)
- **Clear** removes all drawings (image stays)
- **Save** downloads the marked image as `car-marked.png`

---

## 📦 Dependencies

### Backend
```bash
npm install express cors fs path
```

### Frontend
```bash
npm install axios react-router-dom
```

---

## ⚠️ Important Notes

- `staff_data.json` is listed in `.gitignore` as it contains passwords
- Always restart `node server.js` after making changes to the backend
- Both backend (port `5000`) and frontend (port `3000`) must be running simultaneously

---

## 📄 License

This project is for educational purposes.
