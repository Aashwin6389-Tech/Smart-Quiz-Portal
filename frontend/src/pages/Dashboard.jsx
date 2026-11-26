
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">STUDENT DASHBOARD</span>
          <h1>Welcome back, {user.name || "Student"}! 👋</h1>
          <p>Ready to learn something new today?</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout ↗
        </button>
      </div>

      <div className="dashboard-welcome">
        <h2>Your Learning Space</h2>
        <p>
          Practice your knowledge, take quizzes and track your
          learning progress — all in one place.
        </p>
      </div>

      <h2 className="dashboard-section-title">Explore Your Portal</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <div className="card-icon">📝</div>
          <h2>Available Quizzes</h2>
          <p>
            Challenge yourself with interactive quizzes and
            improve your knowledge.
          </p>
          <button onClick={() => navigate("/quizzes")}>
            Explore Quizzes →
          </button>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">🏆</div>
          <h2>My Results</h2>
          <p>
            Review your previous attempts and check your
            quiz performance.
          </p>
          <button onClick={() => navigate("/results")}>
            View Results →
          </button>
        </div>
      </div>

      <div className="dashboard-footer">
        Keep learning. Keep growing. 🚀
      </div>
    </div>
  );
}

export default Dashboard;
