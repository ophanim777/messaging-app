import {
  useEffect,
  useState,
} from "react";

import api from "../api/api";

import MessageBubble from "./MessageBubble";

function ChatWindow({
  conversation,
}) {
  const [messages, setMessages] =
    useState([]);

  const [content, setContent] =
    useState("");

  useEffect(() => {
    if (!conversation) return;

    loadMessages();
  }, [conversation]);

  async function loadMessages() {
    const res = await api.get(
      `/messages/${conversation.id}`
    );

    setMessages(res.data);
  }

  async function sendMessage() {
    await api.post(
      `/messages/${conversation.id}`,
      {
        content,
      }
    );

    setContent("");

    loadMessages();
  }

  if (!conversation) {
    return (
      <h2>
        Select a conversation
      </h2>
    );
  }

  return (
    <div>
      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          message={msg}
        />
      ))}

      <input
        value={content}
        onChange={(e) =>
          setContent(
            e.target.value
          )
        }
      />

      <button
        onClick={sendMessage}
      >
        Send
      </button>
    </div>
  );
}

export default ChatWindow;