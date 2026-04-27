import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import "./Layout.css"; // reuse blog styles

function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:8000/add/myblogs", {
          withCredentials: true,
        });
        setBlogs(res.data.blogs || []);
      } catch (err) {
        console.error("Failed to load your blogs:", err);
        if (err.response && err.response.status === 401) {
          alert("⚠️ You must log in first!");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchMyBlogs();
  }, [navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm("🗑️ Are you sure you want to delete this blog?")) return;
    try {
      await axios.delete(`http://localhost:8000/add/delete/${id}`, {
        withCredentials: true,
      });
      setBlogs((prev) => prev.filter((b) => b._id !== id));
      alert("✅ Blog deleted successfully!");
    } catch (err) {
      console.error("Error deleting blog:", err);
      alert("⚠️ Failed to delete blog.");
    }
  };

  if (loading) return <p style={{ margin: 32 }}>Loading your blogs...</p>;

  return (
    <>
      <h2 style={{ width: "100%", textAlign: "center", marginBottom: "1rem" }}>
        🧑‍💻 Your Dashboard
      </h2>

      <div className="blog-grid">
        {blogs.length === 0 ? (
          <p style={{ margin: 32 }}>You haven’t added any blogs yet.</p>
        ) : (
          blogs.map((blog) => (
            <div key={blog._id} className="blog-card">
              {blog.image && (
                <img
                  src={blog.image}
                  alt={blog.blogName}
                  className="blog-image"
                />
              )}
              <div className="blog-header">
                <h3>{blog.blogName}</h3>
                <small>
                  Created by <b>You</b>
                </small>
              </div>
              <p>
                {blog.content.length > 150
                  ? blog.content.slice(0, 150) + "..."
                  : blog.content}
              </p>

              <Link to={`/blog/${blog._id}`} style={{ display: "inline-block", marginTop: 8 }}>
                Read More
              </Link>

              <div className="blog-actions">
                <button onClick={() => navigate(`/edit/${blog._id}`)} className="edit-btn">
                  <FaEdit color="blue" /> Edit
                </button>
                <button onClick={() => handleDelete(blog._id)} className="delete-btn">
                  <FaTrash color="red" /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Dashboard;
