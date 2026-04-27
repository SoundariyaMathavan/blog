import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaBookmark, FaRegBookmark } from "react-icons/fa";
import axios from "axios";
import "./AuthorPage.css";

function AuthorPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [author, setAuthor] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [likedBlogs, setLikedBlogs] = useState([]);
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [userId, setUserId] = useState(null);
  const [toasts, setToasts] = useState([]); // for floating notifications

  axios.defaults.withCredentials = true;

  // ✅ Fetch author, blogs, and subscription state
  useEffect(() => {
    const fetchAuthorData = async () => {
      try {
        // Step 1: Check login
        const loginRes = await axios.get("http://localhost:8000/login/check");
        setLoggedIn(loginRes.data.loggedIn);
        if (loginRes.data.loggedIn) setUserId(loginRes.data.userId);

        // Step 2: Get author and their blogs
        const res = await axios.get(`http://localhost:8000/add/author/${id}`);
        setAuthor(res.data.author);
        setBlogs(res.data.blogs);

        // Step 3: Check if user is already subscribed
        if (loginRes.data.loggedIn) {
          const subsRes = await axios.get(
            "http://localhost:8000/add/author/my/subscriptions"
          );
          const subscriptions = subsRes.data.subscriptions || [];
          const isSubscribed = subscriptions.some(
            (s) => s.authorId._id === id
          );
          setSubscribed(isSubscribed);

          // Step 4: Fetch saved blogs
          const savedRes = await axios.get("http://localhost:8000/save");
          setSavedBlogs(
            (savedRes.data.savedBlogs || [])
              .filter((item) => item.blogId && item.blogId._id)
              .map((item) => item.blogId._id)
          );
        }
      } catch (err) {
        console.error("Failed to load author data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAuthorData();
  }, [id]);

  // ✅ Small floating alert (custom toast)
  const showToast = (message, type = "info") => {
    const newToast = { id: Date.now(), message, type };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== newToast.id)),
      2500
    );
  };

  // ✅ Subscribe or Unsubscribe
  const handleSubscribe = async () => {
    if (!loggedIn) {
      showToast("Please log in to subscribe!", "error");
      navigate(`/login?redirect=/author/${id}`);
      return;
    }

    try {
      if (subscribed) {
        // Unsubscribe
        await axios.delete("http://localhost:8000/add/author/unsubscribe", {
          data: { authorId: id },
        });
        showToast("Unsubscribed successfully!", "info");
        setSubscribed(false);
      } else {
        // Subscribe
        const res = await axios.post("http://localhost:8000/add/author/subscribe", {
          authorId: id,
        });
        showToast(res.data.message || "Subscribed successfully!", "success");
        setSubscribed(true);
      }
    } catch (err) {
      showToast(err.response?.data?.message || "Subscription failed!", "error");
      console.error(err);
    }
  };

  // ✅ Like a blog (local UI only)
  const toggleLike = (blogId) => {
    setLikedBlogs((prev) => {
      const isLiked = prev.includes(blogId);
      const updated = isLiked
        ? prev.filter((id) => id !== blogId)
        : [...prev, blogId];
      showToast(isLiked ? "Like removed!" : "Blog liked!", "success");
      return updated;
    });
  };

  // ✅ Save or Unsave a blog
  const toggleSave = async (blogId) => {
    if (!userId) {
      showToast("Please log in to save blogs!", "error");
      return navigate("/login");
    }

    try {
      const isSaved = savedBlogs.includes(blogId);
      if (isSaved) {
        await axios.delete("http://localhost:8000/save/delete", {
          data: { blogId },
        });
        setSavedBlogs((prev) => prev.filter((id) => id !== blogId));
        showToast("Removed from saved!", "info");
      } else {
        await axios.post("http://localhost:8000/save", { blogId });
        setSavedBlogs((prev) => [...prev, blogId]);
        showToast("Saved successfully!", "success");
      }
    } catch (err) {
      showToast("Failed to save blog!", "error");
      console.error(err);
    }
  };

  if (loading) return <p className="status-message">Loading author...</p>;
  if (!author) return <p className="status-message">Author not found.</p>;

  return (
    <div className="author-view">
      {/* ✅ Custom Floating Toasts */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            {toast.message}
          </div>
        ))}
      </div>

      {/* ✅ Author Info Section */}
      <div className="author-banner">
        <div className="author-photo">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Author"
          />
        </div>
        <div className="author-text">
          <h2>{author.name}</h2>
          <p>{author.gmail}</p>
          <p>Total Blogs: {blogs.length}</p>

          {/* ✅ Subscribe / Unsubscribe Button */}
          <button onClick={handleSubscribe} className="subscribe-btn">
            {loggedIn ? (
              subscribed ? (
                "Unsubscribe ❌"
              ) : (
                "Subscribe ➕"
              )
            ) : (
              "Login to Subscribe"
            )}
          </button>
        </div>
      </div>

      {/* ✅ Blogs Section */}
      <h3 className="author-section-title">Blogs by {author.name}</h3>
      <div className="author-blogs-grid">
        {blogs.length === 0 ? (
          <p>No blogs by this author yet.</p>
        ) : (
          blogs.map((blog) => (
            <article key={blog._id} className="author-blog-card">
              {blog.image && (
                <img src={blog.image} alt={blog.blogName} loading="lazy" />
              )}
              <span className="badge">{blog.category}</span>
              <h3>{blog.blogName}</h3>
              <p>
                {blog.content.length > 150
                  ? blog.content.slice(0, 150) + "..."
                  : blog.content}
              </p>

              <div className="author-blog-footer">
                <Link to={`/blog/${blog._id}`}>Read More →</Link>
                <div className="author-actions">
                  <button onClick={() => toggleLike(blog._id)} aria-label="Like">
                    {likedBlogs.includes(blog._id) ? (
                      <FaHeart color="#ff6b6b" />
                    ) : (
                      <FaRegHeart />
                    )}
                  </button>
                  <button onClick={() => toggleSave(blog._id)} aria-label="Save">
                    {savedBlogs.includes(blog._id) ? (
                      <FaBookmark color="#51cf66" />
                    ) : (
                      <FaRegBookmark />
                    )}
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

export default AuthorPage;
