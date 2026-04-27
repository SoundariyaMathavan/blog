const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Comment = require("../models/comment");


router.post("/:blogId", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "You must log in" });

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.id;
    const { text } = req.body;
    const { blogId } = req.params;

    if (!text) return res.status(400).json({ message: "Comment cannot be empty" });

    const comment = new Comment({ blogId, userId, text });
    await comment.save();

    res.status(201).json({ message: "Comment added", comment });
  } catch (err) {
    console.error("Error posting comment:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.get("/:blogId", async (req, res) => {
  try {
    const { blogId } = req.params;
    const comments = await Comment.find({ blogId })
      .populate("userId", "gmail") 
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (err) {
    console.error("Error loading comments:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
