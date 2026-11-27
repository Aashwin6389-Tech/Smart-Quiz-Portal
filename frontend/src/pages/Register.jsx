
import { useState } from "react";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://smart-quiz-portal-1-atkg.onrender.com/api/auth/register",
        {
          name,
          email,
          password
        }
      );

      setMessage(response.data.message || "Registration successful!");

      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.log("Registration Error:", error);
      console.log("Server Response:", error.response?.data);

      if (error.response) {
        setMessage(
          error.response.data.message ||
          `Server Error: ${error.response.status}`
        );
      } else if (error.request) {
        setMessage("Backend server se connection nahi ho raha. Server check karo.");
      } else {
        setMessage(error.message || "Registration failed");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleRegister}>
        <h1>Create Account</h1>
        <p>Join Smart Quiz Portal today!</p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Create password (minimum 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default Register;
