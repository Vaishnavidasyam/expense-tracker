const SavingsGoal = require('../models/SavingsGoal');
const NotificationService = require('../services/NotificationService');

exports.createGoal = async (req, res) => {
  try {
    const goal = new SavingsGoal({ ...req.body, user: req.userId });
    await goal.save();
    res.status(201).json(goal);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getGoals = async (req, res) => {
  try {
    const goals = await SavingsGoal.find({ user: req.userId });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const { amount } = req.body;
    const goal = await SavingsGoal.findOne({ _id: req.params.id, user: req.userId });
    if (!goal) return res.status(404).json({ message: 'Goal not found' });

    goal.currentAmount += amount;
    goal.milestones.push({ amount, date: new Date() });

    if (goal.currentAmount >= goal.targetAmount && !goal.isCompleted) {
      goal.isCompleted = true;
      await NotificationService.createNotification(
        req.userId,
        'Goal Achieved! 🎉',
        `Congratulations! You've reached your target for "${goal.name}".`,
        'goal_reached'
      );
    }

    await goal.save();
    res.json(goal);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
