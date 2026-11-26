# 🧠 Smart Quiz Portal

A full-stack online quiz application where students can test their knowledge and track their performance.

## 🚀 Features

### Student Features
- User Registration and Login
- Secure JWT Authentication
- View Available Quizzes
- Attempt Questions One by One
- Automatic Score Calculation
- View Quiz Results
- Track Previous Attempts

### Admin Features
- Admin Dashboard
- Create New Quizzes
- Add Multiple Questions
- Select Correct Answers
- Edit Existing Quizzes
- Delete Quizzes

## 💻 Technologies Used

**Frontend:** React.js, Vite, CSS, Axios, React Router DOM

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Authentication:** JWT, bcryptjs

## 📁 Project Structure

```text
Smart-Quiz-Portal/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── pages/
│       ├── App.jsx
│       └── App.css
└── README.md
```

## ⚙️ How to Run

### Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:

```bash
node server.js
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## 🎯 Project Objective

To provide an interactive platform for online learning and assessment where students can practice quizzes and administrators can manage quiz content.

## 👨‍💻 Developer

**Aashwin Tripathi**

B.Tech – Computer Science Engineering  
(Data Science & Artificial Intelligence)

GitHub: https://github.com/Aashwin6389-Tech

---

⭐ Smart Quiz Portal – Learn. Practice. Improve.