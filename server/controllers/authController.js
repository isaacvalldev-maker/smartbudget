const jwt = require('jsonwebtoken');
const { User, Category } = require('../models');

// Default categories for new users
const defaultCategories = [
  { name: 'Salary', type: 'income', color: '#10b981', icon: '💰' },
  { name: 'Freelance', type: 'income', color: '#3b82f6', icon: '💼' },
  { name: 'Investment', type: 'income', color: '#8b5cf6', icon: '📈' },
  { name: 'Food & Dining', type: 'expense', color: '#ef4444', icon: '🍔' },
  { name: 'Transportation', type: 'expense', color: '#f59e0b', icon: '🚗' },
  { name: 'Shopping', type: 'expense', color: '#ec4899', icon: '🛍️' },
  { name: 'Entertainment', type: 'expense', color: '#6366f1', icon: '🎮' },
  { name: 'Bills & Utilities', type: 'expense', color: '#0ea5e9', icon: '💡' },
  { name: 'Healthcare', type: 'expense', color: '#14b8a6', icon: '🏥' },
  { name: 'Education', type: 'expense', color: '#8b5cf6', icon: '📚' }
];

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

// Register user
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({ name, email, password });

    // Create default categories for user
    await Promise.all(
      defaultCategories.map(cat =>
        Category.create({ ...cat, userId: user.id, isDefault: true })
      )
    );

    // Generate token
    const token = generateToken(user.id);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        currency: user.currency
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user.id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        currency: user.currency
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get current user
exports.getMe = async (req, res) => {
  try {
    res.json({
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        currency: req.user.currency
      }
    });
  } catch (error) {
    console.error('Get me error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
