const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');

class FinanceService {
  async getDashboardStats(userId) {
    const transactions = await Transaction.find({ user: userId });
    
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
      
    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      balance: totalIncome - totalExpense,
      totalIncome,
      totalExpense,
      transactionCount: transactions.length
    };
  }

  async checkBudgetExceeded(userId, category, amount) {
    const budget = await Budget.findOne({ 
      user: userId, 
      category, 
      isActive: true 
    });
    
    if (!budget) return false;

    // Sum transactions for this month and category
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0,0,0,0);

    const totalSpent = await Transaction.aggregate([
      { 
        $match: { 
          user: userId, 
          category, 
          type: 'expense',
          date: { $gte: startOfMonth }
        } 
      },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const currentSpent = totalSpent[0]?.total || 0;
    return (currentSpent + amount) > budget.amount;
  }
}

module.exports = new FinanceService();
