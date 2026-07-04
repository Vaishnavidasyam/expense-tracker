const Transaction = require('../models/Transaction');
const FinanceService = require('../services/FinanceService');

exports.createTransaction = async (req, res) => {
  try {
    const transaction = new Transaction({ ...req.body, user: req.userId });
    
    // Check budget limit if it's an expense
    if (transaction.type === 'expense') {
      const exceeded = await FinanceService.checkBudgetExceeded(
        req.userId, 
        transaction.category, 
        transaction.amount
      );
      if (exceeded) {
        // We could send a notification here
        console.log('Budget exceeded for category:', transaction.category);
      }
    }

    await transaction.save();
    res.status(201).json(transaction);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const { page = 1, limit = 10, type, category, search } = req.query;
    const query = { user: req.userId };

    if (type) query.type = type;
    if (category) query.category = category;
    if (search) query.description = { $regex: search, $options: 'i' };

    const transactions = await Transaction.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const count = await Transaction.countDocuments(query);

    res.json({
      transactions,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const stats = await FinanceService.getDashboardStats(req.userId);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
