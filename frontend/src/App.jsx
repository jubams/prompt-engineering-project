import React, { useState, useEffect, createContext } from "react";
import Sidebar from "./components/Sidebar";
import ChatContainer from "./components/ChatContainer";
import SettingsModal from "./components/SettingsModal";
import apiService from "./services/apiService";

export const ThemeContext = createContext();

function App() {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load chats from localStorage
  useEffect(() => {
    const savedChats = localStorage.getItem("apexgift-chats");
    if (savedChats) {
      const parsedChats = JSON.parse(savedChats);
      setChats(parsedChats);
    }
  }, []);

  const saveChats = (newChats) => {
    localStorage.setItem("apexgift-chats", JSON.stringify(newChats));
    setChats(newChats);
  };

  const handleNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: "New Chat",
      messages: [],
      createdAt: new Date().toISOString(),
    };
    const updatedChats = [newChat, ...chats];
    saveChats(updatedChats);
    setActiveChat(newChat);
  };

  const handleChatSelect = (chat) => {
    setActiveChat(chat);
  };

  const handleSendMessage = async (content) => {
    let currentChat = activeChat;
    if (!currentChat) {
      currentChat = {
        id: Date.now().toString(),
        title: content.substring(0, 30) + "...",
        messages: [],
        createdAt: new Date().toISOString(),
      };
    }

    const userMessage = {
      content,
      isUser: true,
      timestamp: new Date().toISOString(),
    };

    const updatedChat = {
      ...currentChat,
      messages: [...(currentChat.messages || []), userMessage],
      title:
        currentChat.messages?.length === 0
          ? content.substring(0, 30) + "..."
          : currentChat.title,
    };

    const chatExists = chats.find((c) => c.id === currentChat.id);
    let updatedChats = chatExists
      ? chats.map((c) => (c.id === currentChat.id ? updatedChat : c))
      : [updatedChat, ...chats];

    saveChats(updatedChats);
    setActiveChat(updatedChat);
    setIsLoading(true);

    try {
      const response = await apiService.sendMessage(
        content,
        updatedChat.messages
      );
      const aiMessage = {
        content: response.response,
        isUser: false,
        timestamp: new Date().toISOString(),
      };

      const finalChat = {
        ...updatedChat,
        messages: [...updatedChat.messages, aiMessage],
      };

      const finalChats = updatedChats.map((c) =>
        c.id === finalChat.id ? finalChat : c
      );
      saveChats(finalChats);
      setActiveChat(finalChat);
    } catch (error) {
      console.error("Error:", error);
      const errorMessage = {
        content: "Sorry, I couldn't process your request. Please try again.",
        isUser: false,
        timestamp: new Date().toISOString(),
      };
      const finalChat = {
        ...updatedChat,
        messages: [...updatedChat.messages, errorMessage],
      };
      const finalChats = updatedChats.map((c) =>
        c.id === finalChat.id ? finalChat : c
      );
      saveChats(finalChats);
      setActiveChat(finalChat);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileSelect = async (file) => {
    // File upload logic (simplified for brevity, same as before)
    let currentChat = activeChat;
    if (!currentChat) {
      currentChat = {
        id: Date.now().toString(),
        title: `File: ${file.name}`,
        messages: [],
        createdAt: new Date().toISOString(),
      };
    }
    const fileMessage = {
      type: "file",
      fileName: file.name,
      content: `Uploaded file: ${file.name}`,
      isUser: true,
      timestamp: new Date().toISOString(),
    };
    const updatedChat = {
      ...currentChat,
      messages: [...(currentChat.messages || []), fileMessage],
    };
    const chatExists = chats.find((c) => c.id === currentChat.id);
    let updatedChats = chatExists
      ? chats.map((c) => (c.id === currentChat.id ? updatedChat : c))
      : [updatedChat, ...chats];

    saveChats(updatedChats);
    setActiveChat(updatedChat);
    setIsLoading(true);

    try {
      const response = await apiService.uploadFile(file);
      const aiMessage = {
        content:
          "I've analyzed the uploaded file and generated personalized recommendations.",
        isUser: false,
        aiResponse: {
          extractedInfo: response.extractedData,
          recommendations: response.giftIdeas,
          personalizedMessage: response.personalizedMessage,
        },
        timestamp: new Date().toISOString(),
      };
      const finalChat = {
        ...updatedChat,
        messages: [...updatedChat.messages, aiMessage],
      };
      const finalChats = updatedChats.map((c) =>
        c.id === finalChat.id ? finalChat : c
      );
      saveChats(finalChats);
      setActiveChat(finalChat);
    } catch (error) {
      console.error("Error:", error);
      const errorMessage = {
        content: "Sorry, I couldn't process the file. Please try again.",
        isUser: false,
        timestamp: new Date().toISOString(),
      };
      const finalChat = {
        ...updatedChat,
        messages: [...updatedChat.messages, errorMessage],
      };
      const finalChats = updatedChats.map((c) =>
        c.id === finalChat.id ? finalChat : c
      );
      saveChats(finalChats);
      setActiveChat(finalChat);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemeContext.Provider value={{ isDark: true }}>
      <div className="flex h-screen bg-dark-bg text-white overflow-hidden">
        <Sidebar
          chats={chats}
          activeChat={activeChat}
          onChatSelect={handleChatSelect}
          onNewChat={handleNewChat}
          onSettingsOpen={() => setIsSettingsOpen(true)}
        />
        <ChatContainer
          chat={activeChat}
          onSendMessage={handleSendMessage}
          onFileSelect={handleFileSelect}
          isLoading={isLoading}
        />
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
