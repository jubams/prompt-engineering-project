const fileService = require("../services/fileService");
const aiService = require("../services/aiService");
const dbService = require("../services/dbService");

exports.extractText = async (req, res) => {
  try {
    const { text } = req.body;
    const extractedData = await aiService.extractData(text);
    res.status(200).json(extractedData);
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ error: "Failed to extract text" });
  }
};

exports.getGiftRecommendations = async (req, res) => {
  try {
    const { extractedData } = req.body;
    const giftIdeas = await aiService.getGiftRecommendations(extractedData);
    res.status(200).json(giftIdeas);
  } catch (error) {
    console.error("Error getting gift recommendations:", error);
    res.status(500).json({ error: "Failed to get gift recommendations" });
  }
};

exports.generateMessage = async (req, res) => {
  try {
    const { extractedData } = req.body;
    const message = await aiService.generateMessage(extractedData);
    res.status(200).json(message);
  } catch (error) {
    console.error("Error generating message:", error);
    res.status(500).json({ error: "Failed to generate message" });
  }
};

exports.chat = async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await aiService.chat(message, conversationHistory || []);
    res.status(200).json({ response });
  } catch (error) {
    console.error("Error in chat:", error);
    res.status(500).json({ error: "Failed to get AI response" });
  }
};

exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const fileContent = await fileService.parseFile(req.file);

    const extractedData = await aiService.extractData(fileContent);
    const giftIdeas = await aiService.getGiftRecommendations(extractedData);
    const personalizedMessage = await aiService.generateMessage(extractedData);

    // Save chat session to DB
    const chatSession = await dbService.createChatSession({
      file_content: fileContent,
      extracted_data: extractedData,
      gift_ideas: giftIdeas,
      personalized_message: personalizedMessage,
      messages: [
        { sender: "user", message: `File uploaded: ${req.file.originalname}` },
      ],
    });

    // Save AI's initial response as a message
    await dbService.saveMessage(
      chatSession.id,
      "ai",
      JSON.stringify({ extractedData, giftIdeas, personalizedMessage })
    );

    res.status(200).json({
      extractedData,
      giftIdeas,
      personalizedMessage,
      chatId: chatSession.id,
    });
  } catch (error) {
    console.error("Error uploading file:", error);
    res.status(500).json({ error: "Failed to upload and process file" });
  }
};

exports.listChatSessions = async (req, res) => {
  try {
    const sessions = await dbService.listChatSessions();
    res.status(200).json(sessions);
  } catch (error) {
    console.error("Error listing chat sessions:", error);
    res.status(500).json({ error: "Failed to list chat sessions" });
  }
};

exports.getChatSessionDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const session = await dbService.getChatSession(id);
    const messages = await dbService.getMessages(id);
    res.status(200).json({ ...session, messages });
  } catch (error) {
    console.error("Error getting chat session details:", error);
    res.status(500).json({ error: "Failed to get chat session details" });
  }
};
