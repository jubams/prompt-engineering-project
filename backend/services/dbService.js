const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const createChatSession = async (sessionData) => {
  const { data, error } = await supabase
    .from("chat_sessions")
    .insert([sessionData])
    .select();

  if (error) {
    console.error("Error creating chat session:", error);
    throw error;
  }
  return data[0];
};

const saveMessage = async (chatId, sender, message) => {
  const { data, error } = await supabase
    .from("messages")
    .insert([{ chat_id: chatId, sender, message }])
    .select();

  if (error) {
    console.error("Error saving message:", error);
    throw error;
  }
  return data[0];
};

const listChatSessions = async () => {
  const { data, error } = await supabase
    .from("chat_sessions")
    .select("id, created_at, extracted_data->personality_traits"); // Select relevant fields for history display

  if (error) {
    console.error("Error listing chat sessions:", error);
    throw error;
  }
  return data;
};

const getChatSession = async (chatId) => {
  const { data, error } = await supabase
    .from("chat_sessions")
    .select("*")
    .eq("id", chatId)
    .single();

  if (error) {
    console.error("Error fetching chat session:", error);
    throw error;
  }
  return data;
};

const getMessages = async (chatId) => {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("chat_id", chatId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching messages:", error);
    throw error;
  }
  return data;
};

module.exports = {
  createChatSession,
  saveMessage,
  listChatSessions,
  getChatSession,
  getMessages,
};
