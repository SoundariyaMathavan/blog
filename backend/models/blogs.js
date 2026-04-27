const mongoose = require("mongoose");

const blogsSchema = new mongoose.Schema({
  blogName: {
    type: String,
    required: true,
  },
  blogAuthor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user", // reference to user collection
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  image: {
    type: String,
  },

  category: {
    type: String,
    enum: ["Technology", "Medical", "Fashion", "Education", "Sports", "Travel", "Food", "Lifestyle", "Entertainment", "Other"],
    default: "Other",
    required: true,
  },
}, { timestamps: true }); 

module.exports = mongoose.model("Blog", blogsSchema);
