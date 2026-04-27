import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Add.css";

const Add = () => {
  const [blogData, setBlogData] = useState({
    blogName: "",
    content: "",
    image: "", // ✅ image URL
    category: "Uncategorized",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await axios.get("http://localhost:8000/login/check");
        if (!res.data.loggedIn) {
          alert("⚠️ Please login first!");
          navigate("/login");
        }
      } catch (err) {
        console.error("Login check failed:", err);
        navigate("/login");
      }
    };
    checkLogin();
  }, [navigate]);

  const handleChange = (e) => {
    setBlogData({ ...blogData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/add", blogData, {
        withCredentials: true,
      });
      alert("✅ Blog added successfully!");
      setMessage(res.data.message);
      setBlogData({ blogName: "", content: "", image: "", category: "Uncategorized" });
    } catch (err) {
      console.error(err);
      setMessage(
        err.response
          ? `❌ Error: ${err.response.data.message}`
          : "⚠️ Network error."
      );
    }
  };

  return (
    <div className="add-container">
      <h2>📝 Add New Blog</h2>

      <form onSubmit={handleSubmit}>
        <label>Blog Title:</label>
        <input
          type="text"
          name="blogName"
          value={blogData.blogName}
          onChange={handleChange}
          required
        />

        <label>Content:</label>
        <textarea
          name="content"
          value={blogData.content}
          onChange={handleChange}
          required
        />

        <label>Category:</label>
        <select name="category" value={blogData.category} onChange={handleChange}>
          <option value="Technology">Technology</option>
          <option value="Medical">Medical</option>
          <option value="Fashion">Fashion</option>
          <option value="Education">Education</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Uncategorized">Uncategorized</option>
        </select>

        <label>Image URL:</label>
        <input
          type="text"
          name="image"
          value={blogData.image}
          onChange={handleChange}
          placeholder="Paste image URL (optional)"
        />

        <button type="submit">Add Blog</button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default Add;
