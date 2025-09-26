const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  Name: String,
  Phone: String,
  Email: { type: String, unique: true },
  Password: String,
  userType: { type: String, enum: ["admin", "user"], default: "user" },
});

module.exports = mongoose.model("User", userSchema);
