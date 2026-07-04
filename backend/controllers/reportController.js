const ReportingService = require('../services/ReportingService');
const Transaction = require('../models/Transaction');
const User = require('../models/User');

exports.downloadPDF = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.userId }).sort({ date: -1 });
    const user = await User.findById(req.userId);
    
    const buffer = await ReportingService.generatePDF(transactions, user);
    
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename=report.pdf',
      'Content-Length': buffer.length
    });
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.downloadExcel = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.userId }).sort({ date: -1 });
    const buffer = await ReportingService.generateExcel(transactions);
    
    res.set({
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename=report.xlsx',
      'Content-Length': buffer.length
    });
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
