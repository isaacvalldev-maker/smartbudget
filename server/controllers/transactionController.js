const { Transaction, Category } = require('../models');
const { Op } = require('sequelize');

// Get all transactions
exports.getTransactions = async (req, res) => {
  try {
    const { startDate, endDate, type, categoryId } = req.query;

    const where = { userId: req.user.id };

    // Filter by date range
    if (startDate && endDate) {
      where.date = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    // Filter by type
    if (type) {
      where.type = type;
    }

    // Filter by category
    if (categoryId) {
      where.categoryId = categoryId;
    }

    const transactions = await Transaction.findAll({
      where,
      include: [{ model: Category, as: 'category' }],
      order: [['date', 'DESC']]
    });

    res.json({ transactions });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get transaction by ID
exports.getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [{ model: Category, as: 'category' }]
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.json({ transaction });
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create transaction
exports.createTransaction = async (req, res) => {
  try {
    const { description, amount, type, categoryId, date, notes, isRecurring } = req.body;

    // Validate input
    if (!description || !amount || !type || !categoryId) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Verify category belongs to user
    const category = await Category.findOne({
      where: { id: categoryId, userId: req.user.id }
    });

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Create transaction
    const transaction = await Transaction.create({
      description,
      amount,
      type,
      categoryId,
      userId: req.user.id,
      date: date || new Date(),
      notes,
      isRecurring: isRecurring || false
    });

    // Fetch with category
    const fullTransaction = await Transaction.findOne({
      where: { id: transaction.id },
      include: [{ model: Category, as: 'category' }]
    });

    res.status(201).json({
      message: 'Transaction created successfully',
      transaction: fullTransaction
    });
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update transaction
exports.updateTransaction = async (req, res) => {
  try {
    const { description, amount, type, categoryId, date, notes, isRecurring } = req.body;

    const transaction = await Transaction.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Verify category if provided
    if (categoryId) {
      const category = await Category.findOne({
        where: { id: categoryId, userId: req.user.id }
      });

      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
    }

    // Update fields
    await transaction.update({
      description: description || transaction.description,
      amount: amount || transaction.amount,
      type: type || transaction.type,
      categoryId: categoryId || transaction.categoryId,
      date: date || transaction.date,
      notes: notes !== undefined ? notes : transaction.notes,
      isRecurring: isRecurring !== undefined ? isRecurring : transaction.isRecurring
    });

    // Fetch updated transaction with category
    const updatedTransaction = await Transaction.findOne({
      where: { id: transaction.id },
      include: [{ model: Category, as: 'category' }]
    });

    res.json({
      message: 'Transaction updated successfully',
      transaction: updatedTransaction
    });
  } catch (error) {
    console.error('Update transaction error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    await transaction.destroy();

    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Delete transaction error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get summary statistics
exports.getSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const where = { userId: req.user.id };

    if (startDate && endDate) {
      where.date = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const transactions = await Transaction.findAll({
      where,
      include: [{ model: Category, as: 'category' }]
    });

    // Calculate totals
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const balance = totalIncome - totalExpenses;

    // Category breakdown
    const categoryBreakdown = {};
    transactions.forEach(t => {
      const catName = t.category?.name || 'Uncategorized';
      if (!categoryBreakdown[catName]) {
        categoryBreakdown[catName] = {
          name: catName,
          amount: 0,
          count: 0,
          type: t.type,
          color: t.category?.color || '#gray'
        };
      }
      categoryBreakdown[catName].amount += parseFloat(t.amount);
      categoryBreakdown[catName].count += 1;
    });

    res.json({
      summary: {
        totalIncome,
        totalExpenses,
        balance,
        transactionCount: transactions.length,
        categoryBreakdown: Object.values(categoryBreakdown)
      }
    });
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
