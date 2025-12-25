const { GoogleGenerativeAI } = require("@google/generative-ai");
const prompts = require("../prompts");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const runAI = async (prompt, text) => {
  try {
    const fullPrompt = `${prompt}\n\nUser Input: ${text}`;
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error running AI model:", error);
    throw error;
  }
};

const extractData = async (text) => {
  // Implement logic to call the LLM with the extraction prompt
  // and parse the response into JSON
  const prompt = prompts.extractionPrompt;
  const rawResponse = await runAI(prompt, text);
  try {
    // Attempt to parse JSON, handle cases where LLM might not return perfect JSON
    return JSON.parse(rawResponse);
  } catch (e) {
    console.warn(
      "AI response was not perfect JSON, attempting to clean:",
      rawResponse
    );
    // Simple attempt to extract JSON block, can be improved
    const jsonMatch = rawResponse.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch && jsonMatch[1]) {
      return JSON.parse(jsonMatch[1]);
    }
    // Fallback if cleaning fails
    throw new Error("Could not parse AI extraction response into JSON");
  }
};

const getGiftRecommendations = async (extractedData) => {
  // Implement logic to call the LLM with the gift recommendation prompt
  const prompt = prompts.giftRecommendationPrompt;
  const dataString = JSON.stringify(extractedData);
  return await runAI(prompt, dataString);
};

const generateMessage = async (extractedData) => {
  // Implement logic to call the LLM with the message generation prompt
  const prompt = prompts.messageGeneratorPrompt;
  const dataString = JSON.stringify(extractedData);
  return await runAI(prompt, dataString);
};

const chat = async (message, conversationHistory = []) => {
  try {
    const systemContext = `You are ApexGift AI, a friendly and helpful assistant that specializes in helping people find the perfect gift for their loved ones. 
You are warm, creative, and thoughtful. You ask insightful questions to understand the recipient's personality, interests, and the occasion.
You provide personalized gift recommendations with explanations of why each gift would be meaningful.
You can also help craft heartfelt personalized messages to accompany gifts.
Keep your responses concise but helpful. Use emojis occasionally to be friendly 🎁✨`;

    let fullPrompt = systemContext + "\n\n";

    // Add conversation history for context
    if (conversationHistory.length > 0) {
      fullPrompt += "Previous conversation:\n";
      conversationHistory.forEach((msg) => {
        const role = msg.sender === "user" ? "User" : "Assistant";
        fullPrompt += `${role}: ${msg.text}\n`;
      });
      fullPrompt += "\n";
    }

    fullPrompt += `User: ${message}\n\nAssistant:`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error in chat:", error);
    throw error;
  }
};

module.exports = {
  extractData,
  getGiftRecommendations,
  generateMessage,
  chat,
};
