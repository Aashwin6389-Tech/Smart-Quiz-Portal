
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Quizzes from "./pages/Quizzes";
import QuizAttempt from "./pages/QuizAttempt";
import Result from "./pages/Result";
import Results from "./pages/Results";
import AdminPanel from "./pages/AdminPanel";

import "./App.css";

function Home() {
  return (
    <>
      <main className="home-hero" id="home">
        <div className="hero-content">
          <span className="tag">
            WELCOME TO SMART QUIZ PORTAL
          </span>

          <h1>
            Test Your Knowledge.
            <span>Challenge Yourself.</span>
          </h1>

          <p>
            Learn, practice and improve your skills with
            interactive online quizzes.
          </p>

          <Link to="/register" className="hero-link">
            Get Started <span>→</span>
          </Link>
        </div>

        <div className="home-stats">
          <div className="stat-item">
            <h2>100+</h2>
            <p>Practice Questions</p>
          </div>

          <div className="stat-item">
            <h2>50+</h2>
            <p>Quiz Topics</p>
          </div>

          <div className="stat-item">
            <h2>24/7</h2>
            <p>Learn Anytime</p>
          </div>
        </div>
      </main>

      <section className="home-features" id="features">
        <span className="tag">OUR FEATURES</span>
        <h2>Why Choose Smart Quiz Portal?</h2>
        <p>
          Everything you need to test and improve your knowledge.
        </p>

        <div className="feature-cards">
          <div className="feature-card">
            <div>📝</div>
            <h3>Interactive Quizzes</h3>
            <p>Test your knowledge with engaging quizzes.</p>
          </div>

          <div className="feature-card">
            <div>🏆</div>
            <h3>Track Your Progress</h3>
            <p>Check your scores and review your performance.</p>
          </div>

          <div className="feature-card">
            <div>📚</div>
            <h3>Learn Anytime</h3>
            <p>Practice different topics at your own pace.</p>
          </div>
        </div>
      </section>

      <footer className="home-footer" id="about">
        <h2>Smart Quiz Portal</h2>
        <p>Learn. Practice. Improve. 🚀</p>
        <span>© 2026 Smart Quiz Portal. All rights reserved.</span>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navbar">
          <Link to="/" className="navbar-brand">
            🧠 Smart Quiz Portal
          </Link>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <a href="/#features">Features</a>
            <a href="/#about">About</a>
          </div>

          <div className="navbar-actions">
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="signup-btn">
              Sign Up
            </Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/quiz/:id" element={<QuizAttempt />} />
          <Route path="/result" element={<Result />} />
          <Route path="/results" element={<Results />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
