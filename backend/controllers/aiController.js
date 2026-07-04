const AIService = require('../services/AIService');
const Transaction = require('../models/Transaction');
const FinanceService = require('../services/FinanceService');

exports.getInsights = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.userId }).limit(50).sort({ date: -1 });
    const stats = await FinanceService.getDashboardStats(req.userId);
    
    const insights = await AIService.generateFinancialAdvice(transactions, stats.balance);
    res.json(insights);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
