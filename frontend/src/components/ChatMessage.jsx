import React from "react";

const ChatMessage = ({ message }) => {
  const isUser = message.isUser;

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-6`}>
      <div
        className={`max-w-3xl px-5 py-3.5 rounded-2xl ${
          isUser
            ? "bg-primary text-white rounded-tr-none shadow-lg shadow-primary/10"
            : "bg-dark-card border border-white/5 text-gray-200 rounded-tl-none"
        }`}
      >
        {message.type === "file" ? (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-file-lines text-xl"></i>
            </div>
            <div>
              <div className="font-medium text-sm">{message.fileName}</div>
              <div className="text-xs opacity-70">Document</div>
            </div>
          </div>
        ) : (
          <div className="whitespace-pre-wrap text-[15px] leading-relaxed">
            {message.content}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
