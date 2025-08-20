const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registerUser = async (req, res) => {
  const { username, email, password, role } = req.body;

  try {
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({
        message: 'This email is already registered. Please use a different one or log in.'
      });
    }

    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      return res.status(400).json({
        message: 'This username is already taken. Please choose another one.'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: role || 'jobseeker'
    });

    await newUser.save();

    return res.status(201).json({
      message: 'Your account has been created successfully ✅'
    });

  } catch (error) {
    console.error("Registration Error:", error.message);
    return res.status(500).json({
      message: 'Something went wrong during registration. Please try again later.'
    });
  }
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: 'No account found with this email address.'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: 'Incorrect password. Please try again.'
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    return res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      },
      message: 'Login successful ✅'
    });

  } catch (error) {
    console.error("Login Error:", error.message);
    return res.status(500).json({
      message: 'An unexpected error occurred during login. Please try again later.'
    });
  }
};
