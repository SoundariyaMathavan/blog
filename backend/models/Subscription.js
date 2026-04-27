const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
  subscriberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user", // refers to your existing user model
    required: true,
  },
  authorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user", // since authors are also users
    required: true,
  },
  subscribedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Subscription", subscriptionSchema);
