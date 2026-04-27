import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaBookmark } from "react-icons/fa";
import "./Layout.css";

function Saved() {
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  axios.defaults.withCredentials = true;

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    try {
      const res = await axios.get("http://localhost:8000/login/check");
      if (res.data.loggedIn) {
        setUserId(res.data.userId);
        fetchSavedBlogs();
      } else {
        setUserId(null);
        alert("⚠️ You must be logged in to view saved blogs!");
        setLoading(false);
      }
    } catch (err) {
      console.error("Login check failed:", err);
      setUserId(null);
      alert("⚠️ You must be logged in to view saved blogs!");
      setLoading(false);
    }
  };
const fetchSavedBlogs = async () => {
  try {
    const res = await axios.get("http://localhost:8000/save");

    // ✅ Filter out null blogId
    const blogsWithImages = res.data.savedBlogs
      .filter((item) => item.blogId) // only keep items with valid blogId
      .map((item) => {
        const blog = item.blogId;
        return {
          _id: blog._id,
          blogName: blog.blogName,
          blogAuthor: blog.blogAuthor,
          category: blog.category,
          content: blog.content,
          image: blog.image?.trim() || "",
        };
      });

    setSavedBlogs(blogsWithImages);
  } catch (err) {
    console.error("Failed to load saved blogs:", err);
  } finally {
    setLoading(false);
  }
};

  const toggleSave = async (blogId) => {
    if (!userId) return alert("⚠️ You must log in to remove saved blogs!");
    try {
      await axios.delete("http://localhost:8000/save/delete", { data: { blogId } });
      setSavedBlogs((prev) => prev.filter((blog) => blog._id !== blogId));
      alert("✅ Blog removed from saved!");
    } catch (err) {
      console.error("Failed to unsave blog:", err);
      alert("⚠️ Could not remove blog.");
    }
  };

  if (loading) return <p className="status-message">Loading saved blogs...</p>;
  if (!savedBlogs.length) return <p className="status-message">No saved blogs.</p>;

  return (
    <div className="blog-grid">
      {savedBlogs.map((blog) => (
        <article key={blog._id} className="blog-card">
          {blog.image && <img src={blog.image} alt={blog.blogName} className="blog-image" loading="lazy" />}
          
          <span className="category-badge">{blog.category || "Uncategorized"}</span>

          <h3>{blog.blogName}</h3>
          <small>by {blog.blogAuthor?.gmail || "Unknown"}</small>
          <p>{blog.content.length > 150 ? blog.content.slice(0, 150) + "..." : blog.content}</p>

          <footer>
            <Link to={`/blog/${blog._id}`}>Read More →</Link>
            <div className="actions">
              <button onClick={() => toggleSave(blog._id)} aria-label="Remove from saved">
                <FaBookmark color="#51cf66" /> Saved
              </button>
            </div>
          </footer>
        </article>
      ))}
    </div>
  );
}

export default Saved;
