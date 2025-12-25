import React, { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import AIResponse from "./AIResponse";

const WelcomeScreen = () => {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center max-w-lg">
        <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/20">
          <i className="fa-solid fa-gift text-primary text-3xl"></i>
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">
          Welcome to ApexGift
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          I can help you find the perfect gift based on personality, interests,
          and relationship. Just describe the person or upload a document to get
          started.
        </p>
      </div>
    </div>
  );
};

const TopBar = ({ title }) => {
  return (
    <div className="h-16 border-b border-white/5 flex items-center px-6 bg-dark-bg/50 backdrop-blur-sm sticky top-0 z-10">
      <h1 className="text-lg font-semibold text-white truncate">{title}</h1>
    </div>
  );
};

const FileUpload = ({ onFileSelect }) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.pdf,.docx"
        onChange={handleFileSelect}
        className="hidden"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className="p-2.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
        title="Upload file"
      >
        <i className="fa-solid fa-paperclip text-lg"></i>
      </button>
    </>
  );
};

const ChatInputBar = ({ onSendMessage, onFileSelect, disabled }) => {
  const [message, setMessage] = useState("");
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message);
      setMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="p-6 bg-dark-bg">
      <div className="max-w-4xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-end bg-dark-input rounded-xl border border-white/5 focus-within:border-primary/50 transition-colors"
        >
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me to help you find the perfect gift..."
            disabled={disabled}
            className="w-full p-4 bg-transparent text-white placeholder-gray-500 resize-none focus:outline-none min-h-[60px] max-h-[200px]"
            rows={1}
            style={{ height: "auto" }}
          />
          <div className="flex items-center space-x-2 p-2 pb-3">
            <FileUpload onFileSelect={onFileSelect} />
            <button
              type="submit"
              disabled={!message.trim() || disabled}
              className={`p-2.5 rounded-lg transition-all ${
                message.trim() && !disabled
                  ? "bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/20"
                  : "bg-white/5 text-gray-500 cursor-not-allowed"
              }`}
            >
              <i className="fa-solid fa-paper-plane text-sm"></i>
            </button>
          </div>
        </form>
        <p className="text-center text-xs text-gray-600 mt-3">
          ApexGift AI can make mistakes. Consider checking important
          information.
        </p>
      </div>
    </div>
  );
};

const TypingIndicator = () => {
  return (
    <div className="flex justify-start mb-6">
      <div className="bg-dark-card border border-white/5 px-4 py-3 rounded-2xl rounded-tl-none">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full typing-dots"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full typing-dots"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full typing-dots"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatContainer = ({ chat, onSendMessage, onFileSelect, isLoading }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat?.messages, isLoading]);

  if (!chat) {
    return (
      <div className="flex-1 flex flex-col bg-dark-bg">
        <TopBar title="New Chat" />
        <WelcomeScreen />
        <ChatInputBar
          onSendMessage={onSendMessage}
          onFileSelect={onFileSelect}
          disabled={isLoading}
        />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-dark-bg h-full">
      <TopBar title={chat.title || "Chat"} />
      <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
        <div className="max-w-4xl mx-auto">
          {chat.messages?.map((message, idx) => (
            <div key={idx}>
              <ChatMessage message={message} />
              {message.aiResponse && (
                <AIResponse response={message.aiResponse} />
              )}
            </div>
          ))}
          {isLoading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <ChatInputBar
        onSendMessage={onSendMessage}
        onFileSelect={onFileSelect}
        disabled={isLoading}
      />
    </div>
  );
};

export default ChatContainer;
