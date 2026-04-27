const mongoose = require('mongoose');

const savedSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
  blogId: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog' } 
});

module.exports = mongoose.model('Save', savedSchema);
