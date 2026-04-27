const express = require("express");
const router = express.Router();
const Save = require("../models/saved");
const jwt = require("jsonwebtoken");
const Blog = require("../models/blogs"); // Make sure this is the Blog model


router.post("/", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "You must log in" });

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.id;
    const { blogId } = req.body;

    if (!blogId) return res.status(400).json({ message: "Blog ID required" });

    const existing = await Save.findOne({ blogId, userId });
    if (existing) return res.status(400).json({ message: "Blog already saved" });

    const saved = new Save({ blogId, userId });
    await saved.save();

    res.status(200).json({ message: "Saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save blog" });
  }
});

// Get saved blogs for logged-in user
router.get("/", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "You must log in" });

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.id;

    // Populate blog details
    const savedBlogs = await Save.find({ userId }).populate("blogId"); 
    res.status(200).json({ savedBlogs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load saved blogs" });
  }
});

// Delete a saved blog
router.delete("/delete", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "You must log in" });

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.id;
    const { blogId } = req.body;

    const deleted = await Save.findOneAndDelete({ blogId, userId });
    if (!deleted) return res.status(404).json({ message: "Blog not found in saved" });

    res.status(200).json({ message: "Removed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to remove blog" });
  }
});

module.exports = router;
