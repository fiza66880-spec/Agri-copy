
import React, { useEffect, useState } from "react";
import apiRequest from "../services/api";
import "./Notifications.css";




function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const data = await apiRequest("/notifications");
      setNotifications(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      const updated = await apiRequest(`/notifications/${id}/read`, {
        method: "PUT",
      });

      setNotifications((old) =>
        old.map((item) => item._id === id ? updated : item)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  if (loading) return <p>Loading notifications...</p>;

  return (
    <div className="notifications-page">
      <h2>Notifications</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {notifications.length === 0 && !error && (
        <p>No notifications available.</p>
      )}

      {notifications.map((item) => (
    <div
          key={item._id}
        className={`notification-card ${item.isRead ? "" : "unread"}`}
    
        >
        
          <h3>{item.title}</h3>
          <p>{item.message}</p>
          <small>{item.type}</small>

          {!item.isRead && (
            <button onClick={() => markAsRead(item._id)}>
              Mark as Read
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Notifications;
