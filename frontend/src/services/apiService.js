import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

const apiService = {
  // Chat with Gemini AI
  sendMessage: async (message, conversationHistory = []) => {
    try {
      const response = await api.post("/chat", {
        message,
        conversationHistory,
      });
      return response.data;
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  },

  uploadFile: async (file) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error uploading file:", error);
      throw error;
    }
  },

  listChatSessions: async () => {
    try {
      const response = await api.get("/sessions");
      return response.data;
    } catch (error) {
      console.error("Error listing chat sessions:", error);
      throw error;
    }
  },

  getChatSessionDetails: async (chatId) => {
    try {
      const response = await api.get(`/sessions/${chatId}`);
      return response.data;
    } catch (error) {
      console.error("Error getting chat session details:", error);
      throw error;
    }
  },

  // You can add more specific API calls for extract, gift, message if needed separately
  // For now, the uploadFile handles the full pipeline.
};

export default apiService;
