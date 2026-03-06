export const addNotification = (userId, message, type = "GENERAL") => {
  const key = `notifications_${userId}`;

  const existing = JSON.parse(localStorage.getItem(key)) || [];

  const newNotification = {
    id: Date.now(),
    message,
    type,
    isRead: false,
    createdAt: new Date().toISOString()
  };

  existing.unshift(newNotification);

  localStorage.setItem(key, JSON.stringify(existing));
};

export const getNotifications = (userId) => {
  return JSON.parse(localStorage.getItem(`notifications_${userId}`)) || [];
};

export const markAsRead = (userId, id) => {
  const key = `notifications_${userId}`;
  const list = JSON.parse(localStorage.getItem(key)) || [];

  const updated = list.map(n =>
    n.id === id ? { ...n, isRead: true } : n
  );

  localStorage.setItem(key, JSON.stringify(updated));
};

export const getUnreadCount = (userId) => {
  const list = getNotifications(userId);
  return list.filter(n => !n.isRead).length;
};