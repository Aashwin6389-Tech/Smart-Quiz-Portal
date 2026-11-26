
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state?.result;
  const quizTitle = location.state?.quizTitle || "Quiz";

  if (!result) {
    return (
      <div className="dashboard">
        <h1>Result Not Found</h1>
        <p>Please attempt a quiz first.</p>
        <button onClick={() => navigate("/quizzes")}>
          Explore Quizzes
        </button>
      </div>
    );
  }

  const percentage = Number(result.percentage);
  const passed = percentage >= 40;

  return (
    <div className="result-container">
      <div className="result-card">
        <div className="result-icon">
          {passed ? "🏆" : "📚"}
        </div>

        <span className="dashboard-tag">QUIZ COMPLETED</span>

        <h1>{passed ? "Congratulations!" : "Keep Practicing!"}</h1>

        <p className="result-subtitle">
          You have completed {quizTitle}.
        </p>

        <div className="result-score">
          <h2>{result.score}/{result.totalQuestions}</h2>
          <p>Your Score</p>
        </div>

        <div className="result-percentage">
          <h2>{percentage}%</h2>
          <p>Overall Percentage</p>
        </div>

        <p className="result-message">
          {passed
            ? "Great work! Keep learning and improving."
            : "Don't give up! Practice more and try again."}
        </p>

        <button onClick={() => navigate("/quizzes")}>
          Try Another Quiz →
        </button>

        <button
          className="result-home-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Result;
