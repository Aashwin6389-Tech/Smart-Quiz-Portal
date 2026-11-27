
import { useEffect, useState } from "react";
import axios from "axios";

function AdminPanel() {
  const [quizzes, setQuizzes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [questions, setQuestions] = useState([
    {
      questionText: "",
      options: ["", "", "", ""],
      correctAnswer: ""
    }
  ]);

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const fetchQuizzes = async () => {
    try {
      const response = await axios.get(
        "https://smart-quiz-portal-1-atkg.onrender.com/api/quizzes",
        { headers }
      );

      setQuizzes(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load quizzes."
      );
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const updateQuestion = (index, field, value) => {
    setQuestions((previous) =>
      previous.map((question, i) =>
        i === index ? { ...question, [field]: value } : question
      )
    );
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    setQuestions((previous) =>
      previous.map((question, i) =>
        i === questionIndex
          ? {
              ...question,
              options: question.options.map((option, j) =>
                j === optionIndex ? value : option
              )
            }
          : question
      )
    );
  };

  const addQuestion = () => {
    setQuestions((previous) => [
      ...previous,
      {
        questionText: "",
        options: ["", "", "", ""],
        correctAnswer: ""
      }
    ]);
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");

    setQuestions([
      {
        questionText: "",
        options: ["", "", "", ""],
        correctAnswer: ""
      }
    ]);

    setEditingId(null);
    setMessage("");
  };

  const handleEdit = async (quizId) => {
    try {
      setMessage("");

      const response = await axios.get(
        `https://smart-quiz-portal-1-atkg.onrender.com/api/quizzes/admin/${quizId}`,
        { headers }
      );

      const quiz = response.data;

      setTitle(quiz.title);
      setDescription(quiz.description || "");

      setQuestions(
        quiz.questions.map((question) => ({
          questionText: question.questionText,
          options: [...question.options],
          correctAnswer: question.correctAnswer
        }))
      );

      setEditingId(quiz._id);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to open quiz for editing."
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const validQuestions = questions.every(
      (question) =>
        question.questionText.trim() &&
        question.options.every((option) => option.trim()) &&
        question.correctAnswer &&
        question.options.includes(question.correctAnswer)
    );

    if (!title.trim() || !validQuestions) {
      setMessage("Please complete all quiz and question fields.");
      return;
    }

    try {
      setLoading(true);

      const quizData = {
        title,
        description,
        questions
      };

      if (editingId) {
        await axios.put(
          `https://smart-quiz-portal-1-atkg.onrender.com/api/quizzes/${editingId}`,
          quizData,
          { headers }
        );

        setMessage("Quiz updated successfully!");
      } else {
        await axios.post(
          "https://smart-quiz-portal-1-atkg.onrender.com/api/quizzes",
          quizData,
          { headers }
        );

        setMessage("Quiz created successfully!");
      }

      const wasEditing = Boolean(editingId);

      resetForm();
      await fetchQuizzes();

      setMessage(
        wasEditing
          ? "Quiz updated successfully!"
          : "Quiz created successfully!"
      );

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save quiz."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (quizId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this quiz?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(
        `https://smart-quiz-portal-1-atkg.onrender.com/api/quizzes/${quizId}`,
        { headers }
      );

      setMessage("Quiz deleted successfully!");

      if (editingId === quizId) {
        resetForm();
      }

      await fetchQuizzes();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete quiz."
      );
    }
  };

  return (
    <div className="dashboard admin-panel">

      <h1>Admin Panel 🛠️</h1>
      <p>Create and manage quizzes for students.</p>

      <form className="admin-form" onSubmit={handleSubmit}>

        <h2>{editingId ? "Edit Quiz" : "Create New Quiz"}</h2>

        <input
          type="text"
          placeholder="Quiz Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Quiz Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {questions.map((question, index) => (
          <div className="admin-question" key={index}>

            <h3>Question {index + 1}</h3>

            <input
              type="text"
              placeholder="Enter question"
              value={question.questionText}
              onChange={(e) =>
                updateQuestion(index, "questionText", e.target.value)
              }
              required
            />

            {question.options.map((option, optionIndex) => (
              <input
                key={optionIndex}
                type="text"
                placeholder={`Option ${optionIndex + 1}`}
                value={option}
                onChange={(e) =>
                  updateOption(index, optionIndex, e.target.value)
                }
                required
              />
            ))}

            <select
              value={question.correctAnswer}
              onChange={(e) =>
                updateQuestion(index, "correctAnswer", e.target.value)
              }
              required
            >
              <option value="">Select Correct Answer</option>

              {question.options.map((option, optionIndex) => (
                <option
                  key={optionIndex}
                  value={option}
                  disabled={!option.trim()}
                >
                  {option || `Option ${optionIndex + 1}`}
                </option>
              ))}
            </select>

          </div>
        ))}

        <button type="button" onClick={addQuestion}>
          + Add Another Question
        </button>

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : editingId
            ? "Update Quiz"
            : "Create Quiz"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}

      </form>

      {message && <p className="quiz-message">{message}</p>}

      <h2>Manage Existing Quizzes</h2>

      <div className="dashboard-cards">

        {quizzes.map((quiz) => (
          <div className="dashboard-card" key={quiz._id}>

            <h3>{quiz.title}</h3>

            <p>{quiz.description}</p>

            <p>
              Questions: {quiz.questions?.length || 0}
            </p>

            <button onClick={() => handleEdit(quiz._id)}>
              Edit ✏️
            </button>

            <button onClick={() => handleDelete(quiz._id)}>
              Delete 🗑️
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminPanel;
