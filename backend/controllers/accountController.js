const Account = require('../models/Account');

exports.createAccount = async (req, res) => {
  try {
    const account = new Account({ ...req.body, user: req.userId });
    await account.save();
    res.status(201).json(account);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({ user: req.userId });
    res.json(accounts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateBalance = async (req, res) => {
  try {
    const { amount, type } = req.body; // type: 'add' or 'subtract'
    const account = await Account.findOne({ _id: req.params.id, user: req.userId });
    if (!account) return res.status(404).json({ message: 'Account not found' });

    account.balance = type === 'add' ? account.balance + amount : account.balance - amount;
    await account.save();
    res.json(account);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
