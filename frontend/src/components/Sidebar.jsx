import React from "react";

const SidebarItem = ({ chat, isActive, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`p-3 rounded-lg cursor-pointer transition-all duration-200 mb-2 ${
        isActive
          ? "bg-primary text-white shadow-lg shadow-primary/20"
          : "hover:bg-white/5 text-gray-400 hover:text-white"
      }`}
    >
      <div className="font-medium text-sm truncate">
        {chat.title || "New Chat"}
      </div>
      <div className="text-xs opacity-60 truncate mt-1">
        {chat.messages?.[0]?.content?.substring(0, 30) || "No messages yet"}
      </div>
    </div>
  );
};

const Sidebar = ({
  chats,
  activeChat,
  onChatSelect,
  onNewChat,
  onSettingsOpen,
}) => {
  return (
    <div className="w-72 bg-dark-sidebar border-r border-white/5 flex flex-col h-full">
      {/* Header */}
      <div className="p-5 border-b border-white/5">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
              <i className="fa-solid fa-gift text-white text-sm"></i>
            </div>
            <span className="font-bold text-xl text-white tracking-tight">
              ApexGift
            </span>
          </div>
          <i className="fa-solid fa-moon text-gray-500 text-sm"></i>
        </div>

        <button
          onClick={onNewChat}
          className="w-full bg-primary hover:bg-primary-hover text-white py-3 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 transform hover:-translate-y-0.5"
        >
          <i className="fa-solid fa-plus text-sm"></i>
          <span>New Chat</span>
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
          Recent Chats
        </div>
        {chats.length === 0 ? (
          <div className="text-center text-gray-600 py-10">
            <i className="fa-solid fa-comments text-2xl mb-3 opacity-50"></i>
            <p className="text-sm">No chats yet</p>
          </div>
        ) : (
          chats.map((chat) => (
            <SidebarItem
              key={chat.id}
              chat={chat}
              isActive={activeChat?.id === chat.id}
              onClick={() => onChatSelect(chat)}
            />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/5">
        <button
          onClick={onSettingsOpen}
          className="w-full p-3 text-left hover:bg-white/5 rounded-xl transition-colors flex items-center space-x-3 text-gray-400 hover:text-white"
        >
          <i className="fa-solid fa-gear"></i>
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
