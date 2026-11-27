
import { useEffect, useState } from "react";
import axios from "axios";

function Results() {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "https://smart-quiz-portal-1-atkg.onrender.com/api/attempts",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setAttempts(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your results."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  return (
    <div className="dashboard">
      <h1>My Quiz Results 🏆</h1>
      <p>Track your quiz performance and learning progress.</p>

      {loading && <p>Loading your results...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && attempts.length === 0 && (
        <p>You have not attempted any quizzes yet.</p>
      )}

      <div className="dashboard-cards">
        {attempts.map((attempt) => (
          <div className="dashboard-card" key={attempt._id}>
            <div className="card-icon">🏆</div>

            <h2>{attempt.quiz?.title || "Quiz"}</h2>

            <p>
              Score: {attempt.score}/{attempt.totalQuestions}
            </p>

            <p>
              Percentage: {Number(attempt.percentage).toFixed(2)}%
            </p>

            <p>
              Attempt Date:{" "}
              {new Date(attempt.createdAt).toLocaleDateString("en-IN")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Results;
