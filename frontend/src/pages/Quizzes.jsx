
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "https://smart-quiz-portal-1-atkg.onrender.com/api/quizzes",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setQuizzes(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load quizzes."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);

  return (
    <div className="dashboard">
      <h1>Available Quizzes 📝</h1>
      <p>Choose a quiz and test your knowledge.</p>

      {loading && <p>Loading quizzes...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && quizzes.length === 0 && (
        <p>No quizzes available yet.</p>
      )}

      <div className="dashboard-cards">
        {quizzes.map((quiz) => (
          <div className="dashboard-card" key={quiz._id}>
            <div className="card-icon">📚</div>
            <h2>{quiz.title}</h2>
            <p>{quiz.description || "Test your knowledge with this quiz."}</p>
            <p>Total Questions: {quiz.questions?.length || 0}</p>

            <button
              onClick={() => navigate(`/quiz/${quiz._id}`)}
            >
              Start Quiz →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Quizzes;
