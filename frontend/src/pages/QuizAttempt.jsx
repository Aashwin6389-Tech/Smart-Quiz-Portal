
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `https://smart-quiz-portal-1-atkg.onrender.com/api/quizzes/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setQuiz(response.data);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load quiz."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [id]);

  const handleAnswer = (questionId, selectedAnswer) => {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: selectedAnswer
    }));

    setMessage("");
  };

  const handleNext = () => {
    if (!quiz) return;

    const question = quiz.questions[currentQuestion];

    if (!answers[question._id]) {
      setMessage("Please select an answer before continuing.");
      return;
    }

    setMessage("");
    setCurrentQuestion((previous) => previous + 1);
  };

  const handlePrevious = () => {
    setMessage("");
    setCurrentQuestion((previous) => previous - 1);
  };

  const handleSubmit = async () => {
    if (!quiz) return;

    if (Object.keys(answers).length !== quiz.questions.length) {
      setMessage("Please answer all questions before submitting.");
      return;
    }

    try {
      setSubmitting(true);
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "https://smart-quiz-portal-1-atkg.onrender.com/api/attempts/submit",
        {
          quizId: id,
          answers: quiz.questions.map((question) => ({
            questionId: question._id,
            selectedAnswer: answers[question._id]
          }))
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      navigate("/result", {
        state: {
          result: response.data.result,
          quizTitle: quiz.title
        }
      });

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Quiz submission failed."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="dashboard">Loading quiz...</div>;
  }

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className="dashboard">
        {message || "Quiz not found or no questions available."}
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const totalQuestions = quiz.questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  return (
    <div className="dashboard quiz-page">

      <h1>{quiz.title}</h1>

      <p>{quiz.description}</p>

      <div className="quiz-progress">
        <div className="quiz-progress-info">
          <span>Question {currentQuestion + 1} of {totalQuestions}</span>
          <span>{Math.round(progress)}% Completed</span>
        </div>

        <div className="quiz-progress-track">
          <div
            className="quiz-progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="quiz-questions">
        <div className="dashboard-card" key={question._id}>
          <h2>Question {currentQuestion + 1}</h2>

          <p>{question.questionText}</p>

          {question.options.map((option, optionIndex) => (
            <label
              key={optionIndex}
              className={`quiz-option ${
                answers[question._id] === option ? "selected" : ""
              }`}
            >
              <input
                type="radio"
                name={question._id}
                value={option}
                checked={answers[question._id] === option}
                onChange={() =>
                  handleAnswer(question._id, option)
                }
              />

              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      {message && (
        <p className="quiz-message">{message}</p>
      )}

      <div className="quiz-navigation">
        <button
          className="quiz-previous-btn"
          onClick={handlePrevious}
          disabled={currentQuestion === 0 || submitting}
        >
          ← Previous
        </button>

        {!isLastQuestion ? (
          <button
            className="quiz-next-btn"
            onClick={handleNext}
            disabled={submitting}
          >
            Next →
          </button>
        ) : (
          <button
            className="quiz-submit-btn"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Quiz ✓"}
          </button>
        )}
      </div>

    </div>
  );
}

export default QuizAttempt;
