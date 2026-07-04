const Notification = require('../models/Notification');

class NotificationService {
  async createNotification(userId, title, message, type = 'info') {
    const notification = new Notification({
      user: userId,
      title,
      message,
      type
    });
    await notification.save();
    return notification;
  }

  async getUnreadNotifications(userId) {
    return await Notification.find({ user: userId, isRead: false }).sort({ createdAt: -1 });
  }

  async markAsRead(notificationId) {
    return await Notification.findByIdAndUpdate(notificationId, { isRead: true }, { new: true });
  }
}

module.exports = new NotificationService();
