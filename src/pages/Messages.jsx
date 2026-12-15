
import React, { useState } from "react";
import apiRequest from "../services/api";
import "./Messages.css";

function Messages() {
  const [userId, setUserId] = useState("");
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadMessages = async () => {
    if (!userId.trim()) {
      setError("Please enter the receiver's User ID.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const data = await apiRequest(`/messages/${userId}`);
      setMessages(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!userId.trim() || !text.trim()) {
      setError("Enter User ID and message.");
      return;
    }

    try {
      setError("");

      await apiRequest("/messages", {
        method: "POST",
        body: JSON.stringify({
          receiver: userId,
          text: text,
        }),
      });

      setText("");
      await loadMessages();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="messages-page">
      <h2>Messages</h2>

      <div className="messages-search">
        <input
          type="text"
          placeholder="Enter receiver User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button onClick={loadMessages}>Load Messages</button>
      </div>

      {error && <p className="message-error">{error}</p>}

      <div className="messages-list">
        {loading ? (
          <p>Loading messages...</p>
        ) : messages.length === 0 ? (
          <p>No messages available.</p>
        ) : (
          messages.map((item) => (
            <div className="message-card" key={item._id}>
              <p>{item.text}</p>
              <small>
                {new Date(item.createdAt).toLocaleString()}
              </small>
            </div>
          ))
        )}
      </div>

      <form onSubmit={sendMessage} className="send-message-form">
        <input
          type="text"
          placeholder="Write your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Messages;
