import "./Register.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('jobseeker');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const resetForm = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setRole('jobseeker');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, email, password, role })
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || "Registration successful ✅");

        // Redirect to login page after successful registration
        navigate("/Login");
      } else {
        setError(data.message || "Registration failed. Please try again.");

        // Reset form on error
        resetForm();
      }
    } catch (err) {
      console.error("Registration failed:", err);
      setError("Unable to connect to server. Please try again later.");

      // Reset form on error
      resetForm();
    }
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}

        <div className="input-group">
          <i className="fas fa-envelope"></i>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <i className="fas fa-user"></i>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <i className="fas fa-lock"></i>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
             <i className="fas fa-user-tag"></i>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="jobseeker">Job Seeker</option>
            <option value="employer">Employer</option>
          </select>
        </div>

        <button type="submit">Register</button>
        <p>Already have an account? <Link to="/Login">Login</Link></p>
      </form>
    </div>
  );
}

export default Register;
