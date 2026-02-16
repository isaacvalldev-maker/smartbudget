const { Transaction, Category } = require('../models');
const { Op } = require('sequelize');
const {
  categorizeTransaction,
  analyzeSpendingPatterns,
  getSavingsSuggestions,
  predictExpenses
} = require('../services/aiService');

// Auto-categorize transaction
exports.autoCategorize = async (req, res) => {
  try {
    const { description, amount } = req.body;

    if (!description) {
      return res.status(400).json({ message: 'Description is required' });
    }

    // Get user's categories
    const categories = await Category.findAll({
      where: { userId: req.user.id, type: 'expense' }
    });

    const suggestedCategory = await categorizeTransaction(
      description,
      amount,
      categories
    );

    // Find the category object
    const category = categories.find(
      cat => cat.name.toLowerCase() === suggestedCategory.toLowerCase()
    );

    res.json({
      suggestedCategory: category || categories[0]
    });
  } catch (error) {
    console.error('Auto-categorize error:', error);
    res.status(500).json({ message: 'Error categorizing transaction' });
  }
};

// Analyze spending patterns
exports.analyzeSpending = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const where = {
      userId: req.user.id,
      type: 'expense'
    };

    if (startDate && endDate) {
      where.date = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    } else {
      // Default to last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      where.date = {
        [Op.gte]: thirtyDaysAgo
      };
    }

    const transactions = await Transaction.findAll({
      where,
      include: [{ model: Category, as: 'category' }],
      order: [['date', 'DESC']]
    });

    if (transactions.length === 0) {
      return res.json({
        analysis: {
          patterns: 'Not enough data to analyze spending patterns.',
          topCategories: [],
          recommendations: ['Start tracking your expenses to get personalized insights.']
        }
      });
    }

    const analysis = await analyzeSpendingPatterns(transactions);

    res.json({ analysis });
  } catch (error) {
    console.error('Analyze spending error:', error);
    res.status(500).json({ message: 'Error analyzing spending' });
  }
};

// Get savings suggestions
exports.getSavingsSuggestions = async (req, res) => {
  try {
    const { period = 30 } = req.query; // Default 30 days

    const dateLimit = new Date();
    dateLimit.setDate(dateLimit.getDate() - period);

    const transactions = await Transaction.findAll({
      where: {
        userId: req.user.id,
        date: { [Op.gte]: dateLimit }
      },
      include: [{ model: Category, as: 'category' }]
    });

    // Calculate income and expenses
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    // Category breakdown
    const categoryBreakdown = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const catName = t.category?.name || 'Uncategorized';
        if (!categoryBreakdown[catName]) {
          categoryBreakdown[catName] = 0;
        }
        categoryBreakdown[catName] += parseFloat(t.amount);
      });

    const suggestions = await getSavingsSuggestions(
      income,
      expenses,
      categoryBreakdown
    );

    res.json({
      suggestions,
      stats: {
        income,
        expenses,
        savings: income - expenses,
        savingsRate: income > 0 ? ((income - expenses) / income * 100).toFixed(1) : 0
      }
    });
  } catch (error) {
    console.error('Get savings suggestions error:', error);
    res.status(500).json({ message: 'Error generating suggestions' });
  }
};

// Predict expenses
exports.predictExpenses = async (req, res) => {
  try {
    // Get last 3 months of expense data
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

    const transactions = await Transaction.findAll({
      where: {
        userId: req.user.id,
        type: 'expense',
        date: { [Op.gte]: threeMonthsAgo }
      },
      include: [{ model: Category, as: 'category' }],
      order: [['date', 'ASC']]
    });

    if (transactions.length < 10) {
      return res.json({
        prediction: {
          predictedAmount: 0,
          reasoning: 'Not enough historical data for accurate predictions. Keep tracking your expenses!'
        }
      });
    }

    // Group by month
    const monthlyData = {};
    transactions.forEach(t => {
      const month = new Date(t.date).toISOString().slice(0, 7); // YYYY-MM
      if (!monthlyData[month]) {
        monthlyData[month] = { total: 0, count: 0, categories: {} };
      }
      monthlyData[month].total += parseFloat(t.amount);
      monthlyData[month].count += 1;

      const catName = t.category?.name || 'Uncategorized';
      if (!monthlyData[month].categories[catName]) {
        monthlyData[month].categories[catName] = 0;
      }
      monthlyData[month].categories[catName] += parseFloat(t.amount);
    });

    const prediction = await predictExpenses(monthlyData);

    res.json({ prediction });
  } catch (error) {
    console.error('Predict expenses error:', error);
    res.status(500).json({ message: 'Error predicting expenses' });
  }
};
