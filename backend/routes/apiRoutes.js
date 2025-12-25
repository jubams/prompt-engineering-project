const express = require("express");
const router = express.Router();
const apiController = require("../controllers/apiController");

// Route for text extraction
router.post("/extract", apiController.extractText);

// Route for gift recommendation
router.post("/gift", apiController.getGiftRecommendations);

// Route for message generation
router.post("/message", apiController.generateMessage);

// Route for chat with Gemini AI
router.post("/chat", apiController.chat);

// Route for file upload and processing
router.post("/upload", apiController.uploadFile);

// Route for listing chat sessions
router.get("/sessions", apiController.listChatSessions);

// Route for getting details of a specific chat session
router.get("/sessions/:id", apiController.getChatSessionDetails);

module.exports = router;
