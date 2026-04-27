const express = require('express');
const router = express.Router();
const Like = require('../models/like');


router.post('/like', async (req, res) => {
    try {
        const { blogId, userId } = req.body;

        const existingLike = await Like.findOne({ blogId, userId });
        if (existingLike) {
            return res.status(400).json({ message: "You already liked this blog" });
        }

        const like = new Like({ blogId, userId });
        await like.save();
        console.log(`User ${userId} liked blog ${blogId}`);
        res.status(200).json({ message: "Liked Successfully" });
    } catch (err) {
        console.error("Failed to like:", err);
        res.status(500).json({ message: "Failed to like blog" });
    }
});


router.get('/like/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const likedBlogs = await Like.find({ userId }).populate('blogId');

        if (likedBlogs.length === 0) {
            return res.status(404).json({ message: "No liked blogs" });
        }

        res.status(200).json({ likedBlogs });
    } catch (err) {
        console.error("Error loading liked blogs:", err);
        res.status(500).json({ message: "Failed to load liked blogs" });
    }
});


router.delete('/like', async (req, res) => {
    try {
        const { userId, blogId } = req.body;
        const deleted = await Like.findOneAndDelete({ blogId, userId });

        if (!deleted) {
            return res.status(404).json({ message: "Like not found" });
        }

        res.status(200).json({ message: "Removed like" });
    } catch (err) {
        console.error("Error deleting like:", err);
        res.status(500).json({ message: "Cannot remove like" });
    }
});

module.exports = router;
