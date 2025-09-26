// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../model/user');

// Signup
router.post('/signup', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send({ message: 'User signed up successfully' });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { Email, Password } = req.body;
  try {
    const user = await User.findOne({ Email, Password });
    if (!user) return res.send({ message: 'Invalid credentials' });

    res.send({
      message: 'Logged in successfully',
      Name: user.Name,
      Email: user.Email,
      userType: user.userType,
      userId: user._id,
    });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

module.exports = router;
