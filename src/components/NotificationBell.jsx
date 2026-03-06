import { useEffect, useState } from "react";
import {
  getNotifications,
  markAsRead,
  getUnreadCount
} from "../utils/notificationService";

export default function NotificationBell() {

  const userId = localStorage.getItem("userId");
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);

  const loadData = () => {
    setNotifications(getNotifications(userId));
    setUnread(getUnreadCount(userId));
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleRead = (id) => {
    markAsRead(userId, id);
    loadData();
  };

  return (
    <div style={{ position: "relative" }}>
      <button
        className="btn btn-light position-relative"
        onClick={() => setOpen(!open)}
      >
        🔔
        {unread > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div
          className="card shadow"
          style={{
            position: "absolute",
            right: 0,
            width: "350px",
            zIndex: 999
          }}
        >
          <div
            className="card-body"
            style={{ maxHeight: "400px", overflowY: "auto" }}
          >
            {notifications.length === 0 ? (
              <p className="text-muted">No notifications</p>
            ) : (
              notifications.map(n => (
                <div
                  key={n.id}
                  className={`p-2 mb-2 rounded ${
                    !n.isRead ? "bg-light fw-bold" : ""
                  }`}
                  style={{ cursor: "pointer" }}
                  onClick={() => handleRead(n.id)}
                >
                  <small>{n.message}</small>
                  <br />
                  <small className="text-muted">
                    {new Date(n.createdAt).toLocaleString()}
                  </small>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}