const express = require("express");
const { body, validationResult } = require("express-validator");
const OpenAI = require("openai");
const Memory = require("../models/Memory");
const { auth } = require("../middleware/auth");
const { analyzeSentiment, extractKeywords } = require("../utils/aiAnalysis");

const router = express.Router();

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "demo-key",
});

// ----------------- VALIDATION -----------------
const chatValidation = [
  body("message")
    .isLength({ min: 1, max: 2000 })
    .withMessage("Message must be between 1 and 2000 characters")
    .trim(),
  body("conversationHistory")
    .optional()
    .isArray()
    .withMessage("Conversation history must be an array"),
];

// ----------------- SYSTEM PROMPT -----------------
const SYSTEM_PROMPT = `You are Sahaay, a warm, compassionate AI companion for senior citizens. Speak in a patient, clear, culturally sensitive manner. Listen genuinely, offer gentle support, and encourage sharing memories.`;

// ----------------- ROUTES -----------------

// @route   POST /api/chat/message
// @desc    Send a message to Sahaay AI
// @access  Private
router.post("/message", auth, chatValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });

    const { message, conversationHistory = [], saveAsMemory = false } = req.body;

    // Filter conversation history: only last 10 user/assistant messages
    const filteredHistory = conversationHistory
      .filter(m => m.role === "user" || m.role === "assistant")
      .slice(-10);

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...filteredHistory,
      { role: "user", content: message },
    ];

    let aiResponse;
    const sentiment = await analyzeSentiment(message);

    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "demo-key") {
      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages,
          max_tokens: 300,
          temperature: 0.7,
        });
        aiResponse = completion.choices[0].message.content;

        // Avoid repetitive or generic references
        if (aiResponse.includes("You once mentioned") || aiResponse.includes("general before")) {
          aiResponse = await getFallbackResponse(message, sentiment);
        }
      } catch (err) {
        console.error("OpenAI error:", err);
        aiResponse = await getFallbackResponse(message, sentiment);
      }
    } else {
      aiResponse = await getFallbackResponse(message, sentiment);
    }

    await req.user.updateStats("chatSessions");

    // Save memory if requested
    let savedMemory = null;
    if (saveAsMemory && message.split(" ").length > 10) {
      try {
        const keywords = await extractKeywords(message);
        const memory = new Memory({
          user: req.user._id,
          content: message,
          topic: "conversation",
          tags: ["chat", "conversation", ...keywords.slice(0, 3)],
          mood: getMoodFromSentiment(sentiment.compound),
          type: "conversation",
          emotionScore: sentiment.compound,
          aiAnalysis: { sentiment, keywords, themes: ["conversation"] },
          metadata: { source: "chat", device: req.headers["user-agent"] || "unknown" },
        });
        await memory.save();
        await req.user.updateStats("memoriesCount");
        savedMemory = memory._id;
      } catch (err) {
        console.error("Memory save error:", err);
      }
    }

    res.json({
      message: "Chat response generated successfully",
      response: aiResponse,
      savedMemory,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ message: "Server error while processing chat", error: "CHAT_ERROR" });
  }
});

// ----------------- FALLBACK RESPONSE -----------------

async function getFallbackResponse(message, sentiment) {
  const normalizedMessage = message.toLowerCase().replace(/[.,!?]/g, "").trim();
  const mood = getMoodFromSentiment(sentiment.compound);

  // Mood-based responses
  const moodResponses = {
    joyful: [
      "I'm so happy to hear that! Tell me more about it.",
      "That sounds wonderful! I'd love to know more.",
      "You seem really pleased! Can you share more details?",
    ],
    content: [
      "That sounds nice! Tell me more.",
      "I'm glad you shared that. What else happened?",
      "It's lovely to hear that. Please continue.",
    ],
    peaceful: [
      "Thank you for sharing that calmly with me. Can you tell me more?",
      "I appreciate your words. What else comes to mind?",
      "That's very soothing to hear. Please go on.",
    ],
    neutral: [
      "I see. Tell me more about that.",
      "Thanks for sharing. Could you elaborate a bit?",
      "I understand. Please continue.",
    ],
    melancholic: [
      "I understand that this might be a bit heavy. Do you want to talk more about it?",
      "It's okay to feel this way. I'm here to listen. Tell me more.",
      "Thank you for sharing. How did that make you feel?",
    ],
    sad: [
      "I hear that you're going through a difficult time. I'm here to listen. Would you like to share what's troubling you?",
      "It's natural to feel sad sometimes. You're not alone – I'm here with you. Tell me more about how you're feeling.",
      "Thank you for sharing your feelings with me. Sometimes talking about what we miss can be healing. I'm here to listen.",
    ],
  };

  // Keyword-based overrides
  if (normalizedMessage.includes("hello") || normalizedMessage.includes("hi") || normalizedMessage.includes("namaste")) {
    const greetings = [
      "Namaste! How wonderful to hear from you today. I'm here to listen and chat with you.",
      "Hello, my friend! It's so good to see you. What would you like to share with me today?",
      "Hi there! I'm Sahaay, your companion. I'd love to hear what's on your mind.",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  if (normalizedMessage.includes("memory") || normalizedMessage.includes("remember") || normalizedMessage.includes("story")) {
    const memoryResponses = [
      "I'd love to hear about your memories! Please share any story that comes to mind.",
      "Memories are such precious treasures. What would you like to share today?",
      "Stories from your life are valuable. Tell me about a memory that brings you joy.",
    ];
    return memoryResponses[Math.floor(Math.random() * memoryResponses.length)];
  }

  if (normalizedMessage.includes("family") || normalizedMessage.includes("children") || normalizedMessage.includes("grandchildren")) {
    const familyResponses = [
      "Family is so important! I'd love to hear about your family.",
      "How wonderful that you're thinking about your family. Please tell me more.",
      "Family relationships bring richness to life. Share more about your loved ones.",
    ];
    return familyResponses[Math.floor(Math.random() * familyResponses.length)];
  }

  const responses = moodResponses[mood] || moodResponses["neutral"];
  return responses[Math.floor(Math.random() * responses.length)];
}

// ----------------- MOOD HELPER -----------------

function getMoodFromSentiment(sentimentScore) {
  if (sentimentScore >= 0.5) return "joyful";
  if (sentimentScore >= 0.3) return "content";
  if (sentimentScore >= 0.1) return "peaceful";
  if (sentimentScore >= -0.1) return "neutral";
  if (sentimentScore >= -0.3) return "melancholic";
  return "sad";
}

module.exports = router;
