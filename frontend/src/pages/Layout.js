// Layout.js
import React, { useEffect, useState } from "react";
import { FaHeart, FaRegHeart, FaBookmark, FaRegBookmark } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Layout.css";

function Layout() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likedBlogs, setLikedBlogs] = useState([]);
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [userId, setUserId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  axios.defaults.withCredentials = true;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogsRes, loginRes] = await Promise.all([
          axios.get("http://localhost:8000/add/blogs"),
          axios.get("http://localhost:8000/login/check"),
        ]);

        const blogsArray = Array.isArray(blogsRes.data)
          ? blogsRes.data
          : blogsRes.data.blogs || [];

        const blogsWithImages = blogsArray
          .filter((blog) => blog && blog._id)
          .map((blog) => ({
            ...blog,
            image: blog.image?.trim() || "",
          }));

        setBlogs(blogsWithImages);

        if (loginRes.data.loggedIn) {
          setUserId(loginRes.data.userId);
          const savedRes = await axios.get("http://localhost:8000/save");
          setSavedBlogs(
            (savedRes.data.savedBlogs || [])
              .filter((item) => item.blogId && item.blogId._id)
              .map((item) => item.blogId._id)
          );
        }
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError("Failed to load blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const toggleLike = (blogId) => {
    setLikedBlogs((prev) =>
      prev.includes(blogId)
        ? prev.filter((id) => id !== blogId)
        : [...prev, blogId]
    );
  };

  const toggleSave = async (blogId) => {
    if (!userId) return alert("⚠️ You must log in to save blogs!");
    try {
      const isSaved = savedBlogs.includes(blogId);

      if (isSaved) {
        await axios.delete("http://localhost:8000/save/delete", {
          data: { blogId },
        });
        setSavedBlogs((prev) => prev.filter((id) => id !== blogId));
        alert("✅ Blog removed from saved!");
      } else {
        await axios.post("http://localhost:8000/save", { blogId });
        setSavedBlogs((prev) => [...prev, blogId]);
        alert("✅ Blog saved successfully!");
      }
    } catch (err) {
      alert("⚠️ Failed to save/remove blog.");
    }
  };

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.blogName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.blogAuthor?.gmail
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      blog.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading)
    return (
      <div className="blog-grid skeleton-grid">
        {[...Array(6)].map((_, idx) => (
          <div key={idx} className="blog-card skeleton">
            <div className="image-skeleton" />
            <div className="text-skeleton short" />
            <div className="text-skeleton long" />
            <div className="text-skeleton medium" />
          </div>
        ))}
      </div>
    );

  if (error) return <p className="status-message error">{error}</p>;

  return (
    <>
      {/* 🔍 Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search blogs by title, author, or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* 📰 Blog Cards Grid */}
      <div className="blog-grid">
        {filteredBlogs.length === 0 ? (
          <p>No blogs found.</p>
        ) : (
          filteredBlogs
            .filter((blog) => blog && blog._id)
            .map((blog) => (
              <article key={blog._id} className="blog-card">
                {blog.image && (
                  <img
                    src={blog.image}
                    alt={blog.blogName}
                    className="blog-image"
                    loading="lazy"
                  />
                )}

                <span className="category-badge">
                  {blog.category || "Uncategorized"}
                </span>

                <h3>{blog.blogName}</h3>

                {/* 👇 Clickable author link */}
                <small>
                  by{" "}
                  <Link
                    to={`/author/${blog.blogAuthor?._id}`}
                    className="author-link"
                  >
                    {blog.blogAuthor?.gmail || "Unknown"}
                  </Link>
                </small>

                <p>
                  {blog.content.length > 150
                    ? blog.content.slice(0, 150) + "..."
                    : blog.content}
                </p>

                <footer>
                  <Link to={`/blog/${blog._id}`}>Read More →</Link>
                  <div className="actions">
                    <button
                      onClick={() => toggleLike(blog._id)}
                      aria-label="Like"
                    >
                      {likedBlogs.includes(blog._id) ? (
                        <FaHeart color="#ff6b6b" />
                      ) : (
                        <FaRegHeart />
                      )}
                    </button>

                    <button
                      onClick={() => toggleSave(blog._id)}
                      aria-label="Save"
                    >
                      {savedBlogs.includes(blog._id) ? (
                        <FaBookmark color="#51cf66" />
                      ) : (
                        <FaRegBookmark />
                      )}
                    </button>
                  </div>
                </footer>
              </article>
            ))
        )}
      </div>
    </>
  );
}

export default Layout;
