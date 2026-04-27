import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    gmail: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation(); // ✅ get current URL info
  const { setIsLoggedIn } = useContext(AuthContext);

  axios.defaults.withCredentials = true;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/login", formData);

      if (res.status === 200) {
        window.alert("✅ Login successful!");
        setFormData({ gmail: "", password: "" });
        setIsLoggedIn(true);

        // ✅ redirect logic
        const params = new URLSearchParams(location.search);
        const redirectTo = params.get("redirect") || "/add"; // fallback to /add
        navigate(redirectTo);
      }
    } catch (err) {
      console.error(err);
      if (err.response) {
        setMessage(`❌ Login Failed: ${err.response.data.message}`);
      } else {
        setMessage("⚠️ Login Failed: Network error.");
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <form className="login-box" onSubmit={handleSubmit}>
          <h2>Welcome Back</h2>
          <p className="subtitle">Login to continue to your account</p>

          <label>Email</label>
          <input
            type="email"
            name="gmail"
            value={formData.gmail}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <button type="submit">Login</button>

          {message && <p className="message">{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default Login;
