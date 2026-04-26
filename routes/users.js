const mongoose = require("mongoose");
const plm = require("passport-local-mongoose");

// Database Connection
mongoose.connect("mongodb://127.0.0.1:27017/appclone1");

// User Schema
const userSchema = new mongoose.Schema(
{
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    minlength: 3,
    maxlength: 30
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },

  fullname: {
    type: String,
    required: true,
    trim: true
  },

  dp: {
    type: String,
    default: ""
  },

  posts: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post"
    }
  ]
},
{ timestamps: true }
);

// Passport Local Mongoose Plugin
userSchema.plugin(plm);

// Export Model
module.exports = mongoose.model("User", userSchema);