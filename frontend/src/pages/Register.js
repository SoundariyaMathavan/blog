import React, { useState } from "react";
import axios from "axios";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    userId: "",
    name: "",
    gmail: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = { ...formData };

      const res = await axios.post("http://localhost:8000/register", dataToSend);
      setMessage(res.data.message);
      setFormData({ userId: "", name: "", gmail: "", password: "" });
    } catch (err) {
      console.error(err);
      if (err.response) {
        setMessage(`Registration Failed: ${err.response.data.message}`);
      } else {
        setMessage("Registration Failed: Network error.");
      }
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <form className="register-box" onSubmit={handleSubmit}>
          <h2>Create Account</h2>
          <p className="subtitle">Join us and start your journey</p>

          <label>User ID:</label>
          <input
            type="text"
            name="userId"
            value={formData.userId}
            onChange={handleChange}
            placeholder="Enter your User ID"
            required
          />

          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email:</label>
          <input
            type="email"
            name="gmail"
            value={formData.gmail}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <button type="submit">Register</button>

          {message && <p className="message">{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default Register;
