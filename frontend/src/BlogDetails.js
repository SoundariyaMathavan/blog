import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./BlogDetails.css";

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  axios.defaults.withCredentials = true;

  useEffect(() => {
    fetchBlog();
    fetchComments();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/add/blogs/${id}`);
      setBlog(res.data);
    } catch (err) {
      console.error("Failed to load blog:", err);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/comment/${id}`);
      setComments(res.data);
    } catch (err) {
      console.error("Failed to load comments:", err);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return alert("Please type something!");
    try {
      await axios.post(
        `http://localhost:8000/comment/${id}`,
        { text: newComment },
        { withCredentials: true }
      );
      setNewComment("");
      fetchComments(); // reload comments
    } catch (err) {
      console.error("Error adding comment:", err);
      alert("⚠️ You must be logged in to comment.");
    }
  };

  if (!blog) return <p>Loading blog...</p>;

  return (
    <div className="blog-details">
      <span className="category-badge">{blog.category || "Uncategorized"}</span>
      <h2>{blog.blogName}</h2>
      <p>
        <strong>Author:</strong> {blog.blogAuthor?.gmail || "Unknown"}
      </p>
      <p>{blog.content}</p>
      {blog.image && (
        <img src={blog.image} alt={blog.blogName} className="blog-image" />
      )}

      <hr />

      <h3>Comments</h3>

      <div className="comment-section">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((c, index) => (
            <div
              key={c._id}
              className={`chat-bubble ${
                index % 2 === 0 ? "left" : "right"
              }`}
            >
              <div className="comment-user">
                {c.userId?.gmail || "Anonymous"}
              </div>
              <div className="comment-text">{c.text}</div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleCommentSubmit} className="comment-form">
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}

export default BlogDetails;
