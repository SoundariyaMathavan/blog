const express = require("express");
const router = express.Router();
const Subscription = require("../models/Subscription");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

// ✅ Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Please log in first" });

  try {
    const decoded = jwt.verify(token, "secretKey");
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ Subscribe to an author
router.post("/", verifyToken, async (req, res) => {
  try {
    const { authorId } = req.body;
    const userId = req.userId;

    if (!authorId) return res.status(400).json({ message: "Author ID is required" });
    if (userId === authorId)
      return res.status(400).json({ message: "You can’t subscribe to yourself" });

    // Check if already subscribed
    const existing = await Subscription.findOne({ subscriberId: userId, authorId });
    if (existing) return res.status(400).json({ message: "Already subscribed!" });

    // Save new subscription
    const subscription = new Subscription({ subscriberId: userId, authorId });
    await subscription.save();

    res.status(201).json({ message: "✅ Subscribed successfully!" });
  } catch (err) {
    console.error("Subscription error:", err);
    res.status(500).json({ message: "Server error while subscribing" });
  }
});

// ✅ Get all authors the user subscribed to
router.get("/my/subscriptions", verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const subs = await Subscription.find({ subscriberId: userId }).populate("authorId", "name gmail");
    res.status(200).json({ subscriptions: subs });
  } catch (err) {
    console.error("Fetch subscriptions error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Optional: Unsubscribe
router.delete("/remove", verifyToken, async (req, res) => {
  try {
    const { authorId } = req.body;
    const userId = req.userId;

    await Subscription.findOneAndDelete({ subscriberId: userId, authorId });
    res.status(200).json({ message: "Unsubscribed successfully!" });
  } catch (err) {
    console.error("Unsubscribe error:", err);
    res.status(500).json({ message: "Server error while unsubscribing" });
  }
});

module.exports = router;
