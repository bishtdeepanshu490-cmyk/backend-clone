const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  imageText: {
    type: String
  },
  image: {
    type: String
  },
  likes: {
    type: Array,
    default: []
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);