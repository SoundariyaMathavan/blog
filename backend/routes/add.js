const express = require("express");
const router = express.Router();
const Blog = require("../models/blogs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const verifyToken = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "You must log in" });

  try {
    const decoded = jwt.verify(token, "secretKey");
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};


router.post("/", verifyToken, async (req, res) => {
  try {
    const { blogName, content, image, category } = req.body;
    if (!blogName || !content || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const blog = new Blog({
      blogName,
      blogAuthor: req.userId,
      content,
      category,
      image: image || "",
    });

    await blog.save();

    res.status(201).json({
      message: "✅ Blog added successfully",
      blog,
    });
  } catch (err) {
    console.error("Error adding blog:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find().populate("blogAuthor", "gmail");
    res.status(200).json(blogs);
  } catch (err) {
    console.error("Error fetching blogs:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.get("/blogs/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("blogAuthor", "gmail");
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.status(200).json(blog);
  } catch (err) {
    console.error("Error fetching blog:", err);
    res.status(500).json({ message: "Failed to load blog" });
  }
});

router.get("/myblogs", verifyToken, async (req, res) => {
  try {
    const blogs = await Blog.find({ blogAuthor: req.userId });
    res.status(200).json({ blogs });
  } catch (err) {
    console.error("Error fetching user blogs:", err);
    res.status(500).json({ message: "Failed to fetch user blogs" });
  }
});


router.put("/update/:id", verifyToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.blogAuthor.toString() !== req.userId) {
      return res.status(403).json({ message: "You can only edit your own blogs" });
    }

    const { blogName, content, image, category } = req.body;

    blog.blogName = blogName || blog.blogName;
    blog.content = content || blog.content;
    blog.category = category || blog.category;
    blog.image = image || blog.image; 

    await blog.save();

    res.status(200).json({ message: "✅ Blog updated successfully", blog });
  } catch (err) {
    console.error("Error updating blog:", err);
    res.status(500).json({ message: "Failed to update blog" });
  }
});

router.delete("/delete/:id", verifyToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.blogAuthor.toString() !== req.userId) {
      return res.status(403).json({ message: "You can only delete your own blogs" });
    }

    await Blog.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "✅ Blog deleted successfully" });
  } catch (err) {
    console.error("Error deleting blog:", err);
    res.status(500).json({ message: "Failed to delete blog" });
  }
});
router.get("/author/:id", async (req, res) => {
  try {
    const authorId = req.params.id;

    
    const author = await User.findById(authorId).select("name gmail");
    if (!author) return res.status(404).json({ message: "Author not found" });

    const blogs = await Blog.find({ blogAuthor: authorId }).sort({ createdAt: -1 });

    res.json({ author, blogs });
  } catch (err) {
    console.error("Error fetching author blogs:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
router.post("/subscribe", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Login required" });

    const decoded = jwt.verify(token, "secretKey");
    const { authorId } = req.body;

    if (!authorId) return res.status(400).json({ message: "Author ID required" });
    if (decoded.userId === authorId)
      return res.status(400).json({ message: "You can’t subscribe to yourself" });

    // here you could later store subscriptions in DB
    res.json({ message: "✅ Subscribed successfully!" });
  } catch (err) {
    console.error("Subscribe error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
