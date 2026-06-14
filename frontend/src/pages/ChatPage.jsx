import {
  useEffect,
  useState,
} from "react";

import api from "../api/api";

import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";

function ChatPage() {
  const [conversations,
    setConversations] =
    useState([]);

  const [
    selectedConversation,
    setSelectedConversation,
  ] = useState(null);

  useEffect(() => {
    loadConversations();
  }, []);

  async function loadConversations() {
    const res =
      await api.get(
        "/conversations"
      );

    setConversations(res.data);
  }

  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <Sidebar
        conversations={
          conversations
        }
        setSelectedConversation={
          setSelectedConversation
        }
      />

      <ChatWindow
        conversation={
          selectedConversation
        }
      />
    </div>
  );
}

export default ChatPage;