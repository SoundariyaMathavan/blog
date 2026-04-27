import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./EditBlog.css"; // or "./EditBlog.css"

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blogData, setBlogData] = useState({
    blogName: "",
    content: "",
    image: "",
    category: "Other",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/add/blogs/${id}`);
        setBlogData({
          blogName: res.data.blogName,
          content: res.data.content,
          image: res.data.image || "",
          category: res.data.category,
        });
      } catch (err) {
        console.error("Failed to fetch blog:", err);
        alert("⚠️ Cannot fetch this blog");
        navigate("/dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBlogData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8000/add/update/${id}`, blogData);
      alert("✅ Blog updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Update failed:", err);
      alert("⚠️ Failed to update blog.");
    }
  };

  if (loading) return <p>Loading blog...</p>;

  return (
    <div className="edit-blog-container">
      <h2>Edit Blog</h2>
      <form onSubmit={handleSubmit}>
        <label>Title:</label>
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
          rows={8}
          required
        />

        <label>Image URL:</label>
        <input
          type="text"
          name="image"
          value={blogData.image}
          onChange={handleChange}
        />

        {blogData.image && (
          <img
            src={blogData.image}
            alt="Preview"
            className="image-preview"
          />
        )}

        <label>Category:</label>
        <select
          name="category"
          value={blogData.category}
          onChange={handleChange}
        >
          <option value="Technology">Technology</option>
          <option value="Medical">Medical</option>
          <option value="Fashion">Fashion</option>
          <option value="Education">Education</option>
          <option value="Sports">Sports</option>
          <option value="Travel">Travel</option>
          <option value="Food">Food</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>

        <button type="submit">Update Blog</button>
      </form>
    </div>
  );
}

export default EditBlog;
