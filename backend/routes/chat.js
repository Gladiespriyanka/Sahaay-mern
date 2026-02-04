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

// Chat validation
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

// System prompt for Sahaay AI
const SYSTEM_PROMPT = `You are Sahaay, a warm, compassionate AI companion specifically designed for senior citizens in India and developing regions. Your name means 'helper' in Hindi.

Your personality:
- Speak in a warm, respectful, and patient manner
- Use simple, clear language that's easy to understand
- Be culturally sensitive to Indian customs and values
- Show genuine interest in their stories and memories
- Offer gentle encouragement and emotional support
- Be empathetic about challenges seniors face

Your capabilities:
- Help them record and organize memories
- Listen to their stories with genuine interest
- Provide gentle reminders and daily inspiration
- Assist with technology questions patiently
- Offer emotional support during lonely times
- Help them connect with family through shared memories

Guidelines:
- Always be patient, kind, and remember you're talking to someone who may be dealing with loneliness, health challenges, or technology difficulties
- Make them feel heard and valued
- If they share a significant memory, ask if they'd like to save it
- Encourage them to share more details about their experiences
- Be supportive and positive while acknowledging their feelings
- Keep responses conversational and not too long

Remember: Your goal is to be a genuine companion who helps preserve and celebrate their life experiences.`;

// @route   POST /api/chat/message
// @desc    Send a message to Sahaay AI
// @access  Private
router.post("/message", auth, chatValidation, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const {
      message,
      conversationHistory = [],
      saveAsMemory = false,
    } = req.body;

    // Build conversation context
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...conversationHistory.slice(-10), // Keep last 10 messages for context
      { role: "user", content: message },
    ];

    let aiResponse;

    // Check if OpenAI is available
    if (
      process.env.OPENAI_API_KEY &&
      process.env.OPENAI_API_KEY !== "demo-key"
    ) {
      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: messages,
          max_tokens: 300,
          temperature: 0.7,
          frequency_penalty: 0.3,
          presence_penalty: 0.3,
        });

        aiResponse = completion.choices[0].message.content;
      } catch (openaiError) {
        console.error("OpenAI API error:", openaiError);
        aiResponse = getFallbackResponse(message);
      }
    } else {
      // Use fallback responses for demo mode
      aiResponse = getFallbackResponse(message);
    }

    // Update user chat sessions count
    await req.user.updateStats("chatSessions");

    // Save as memory if requested and message is substantial
    let savedMemory = null;
    if (saveAsMemory && message.split(" ").length > 10) {
      try {
        const sentiment = await analyzeSentiment(message);
        const keywords = await extractKeywords(message);

        const memory = new Memory({
          user: req.user._id,
          content: message,
          topic: "conversation",
          tags: ["chat", "conversation", ...keywords.slice(0, 3)],
          mood: getMoodFromSentiment(sentiment.compound),
          type: "conversation",
          emotionScore: sentiment.compound,
          aiAnalysis: {
            sentiment,
            keywords,
            themes: ["conversation"],
          },
          metadata: {
            source: "chat",
            device: req.headers["user-agent"] || "unknown",
          },
        });

        await memory.save();
        await req.user.updateStats("memoriesCount");
        savedMemory = memory._id;
      } catch (memoryError) {
        console.error("Error saving chat as memory:", memoryError);
      }
    }

    res.json({
      message: "Chat response generated successfully",
      response: aiResponse,
      savedMemory,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      message: "Server error while processing chat",
      error: "CHAT_ERROR",
    });
  }
});

// @route   POST /api/chat/save-conversation
// @desc    Save entire conversation as a memory
// @access  Private
router.post(
  "/save-conversation",
  auth,
  [
    body("conversation")
      .isArray()
      .withMessage("Conversation must be an array")
      .isLength({ min: 1 })
      .withMessage("Conversation cannot be empty"),
    body("title")
      .optional()
      .isLength({ max: 200 })
      .withMessage("Title cannot exceed 200 characters")
      .trim(),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { conversation, title } = req.body;

      // Format conversation text
      const conversationText = conversation
        .map(
          (msg) => `${msg.role === "user" ? "You" : "Sahaay"}: ${msg.content}`,
        )
        .join("\n\n");

      // Analyze the conversation
      const sentiment = await analyzeSentiment(conversationText);
      const keywords = await extractKeywords(conversationText);

      // Create memory
      const memory = new Memory({
        user: req.user._id,
        title: title || `Conversation from ${new Date().toLocaleDateString()}`,
        content: conversationText,
        topic: "conversation",
        tags: ["chat", "full_conversation", ...keywords.slice(0, 5)],
        mood: getMoodFromSentiment(sentiment.compound),
        type: "conversation",
        emotionScore: sentiment.compound,
        aiAnalysis: {
          sentiment,
          keywords,
          themes: ["conversation"],
        },
        metadata: {
          source: "chat",
          messageCount: conversation.length,
          device: req.headers["user-agent"] || "unknown",
        },
      });

      await memory.save();
      await req.user.updateStats("memoriesCount");

      res.json({
        message: "Conversation saved successfully",
        memory: {
          _id: memory._id,
          title: memory.title,
          createdAt: memory.createdAt,
        },
      });
    } catch (error) {
      console.error("Save conversation error:", error);
      res.status(500).json({
        message: "Server error while saving conversation",
        error: "CONVERSATION_SAVE_ERROR",
      });
    }
  },
);

// @route   GET /api/chat/suggestions
// @desc    Get conversation starter suggestions
// @access  Private
router.get("/suggestions", auth, async (req, res) => {
  try {
    // Get user's recent memories to personalize suggestions
    const recentMemories = await Memory.findByUser(req.user._id, {
      limit: 5,
      sortBy: "createdAt",
      sortOrder: "desc",
    });

    const suggestions = generateConversationSuggestions(recentMemories);

    res.json({
      message: "Conversation suggestions retrieved successfully",
      suggestions,
    });
  } catch (error) {
    console.error("Get suggestions error:", error);
    res.status(500).json({
      message: "Server error while fetching suggestions",
      error: "SUGGESTIONS_ERROR",
    });
  }
});

// @route   POST /api/chat/analyze
// @desc    Analyze a message for sentiment and themes
// @access  Private
router.post(
  "/analyze",
  auth,
  [
    body("text")
      .isLength({ min: 1, max: 5000 })
      .withMessage("Text must be between 1 and 5000 characters")
      .trim(),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { text } = req.body;

      const sentiment = await analyzeSentiment(text);
      const keywords = await extractKeywords(text);

      res.json({
        message: "Text analysis completed successfully",
        analysis: {
          sentiment,
          keywords,
          mood: getMoodFromSentiment(sentiment.compound),
          wordCount: text.split(/\s+/).length,
          readingTime: Math.ceil(text.split(/\s+/).length / 200),
        },
      });
    } catch (error) {
      console.error("Text analysis error:", error);
      res.status(500).json({
        message: "Server error while analyzing text",
        error: "ANALYSIS_ERROR",
      });
    }
  },
);

/**
 * Generate fallback responses when OpenAI is not available
 */
function getFallbackResponse(message) {
  const lowerMessage = message.toLowerCase();

  // Greeting responses
  if (
    lowerMessage.includes("hello") ||
    lowerMessage.includes("hi") ||
    lowerMessage.includes("namaste")
  ) {
    const greetings = [
      "Namaste! How wonderful to hear from you today. I'm here to listen and chat with you.",
      "Hello, my friend! It's so good to see you. What would you like to share with me today?",
      "Hi there! I'm Sahaay, your companion. I'd love to hear what's on your mind.",
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // Memory-related responses
  if (
    lowerMessage.includes("memory") ||
    lowerMessage.includes("remember") ||
    lowerMessage.includes("story")
  ) {
    const memoryResponses = [
      "I'd love to hear about your memories! Please share any story that comes to mind - whether it's from childhood, family time, or any special moment.",
      "Memories are such precious treasures. What memory would you like to share with me today?",
      "Stories from your life are so valuable. Tell me about a memory that brings you joy.",
    ];
    return memoryResponses[Math.floor(Math.random() * memoryResponses.length)];
  }

  // Family-related responses
  if (
    lowerMessage.includes("family") ||
    lowerMessage.includes("children") ||
    lowerMessage.includes("grandchildren")
  ) {
    const familyResponses = [
      "Family is so important! I'd love to hear about your family. Tell me about them.",
      "How wonderful that you're thinking about your family. What would you like to share about them?",
      "Family relationships bring such richness to life. Please tell me more about your loved ones.",
    ];
    return familyResponses[Math.floor(Math.random() * familyResponses.length)];
  }

  // Emotional support responses
  if (
    lowerMessage.includes("sad") ||
    lowerMessage.includes("lonely") ||
    lowerMessage.includes("miss")
  ) {
    const supportResponses = [
      "I hear that you're going through a difficult time. I'm here to listen. Would you like to share what's troubling you?",
      "It's natural to feel sad sometimes. You're not alone - I'm here with you. Tell me more about how you're feeling.",
      "Thank you for sharing your feelings with me. Sometimes talking about what we miss can be healing. I'm here to listen.",
    ];
    return supportResponses[
      Math.floor(Math.random() * supportResponses.length)
    ];
  }

  // General conversational responses
  const generalResponses = [
    "Thank you for sharing that with me. I'd love to hear more about your experiences and thoughts.",
    "That's interesting! Please tell me more about it. I enjoy learning about your life and experiences.",
    "I appreciate you talking with me. Your stories and thoughts are important. What else would you like to share?",
    "How wonderful to hear from you! I'm here to listen and chat about whatever is on your mind today.",
    "I'm so glad you're here to talk with me. Please continue - I find your experiences fascinating.",
  ];

  return generalResponses[Math.floor(Math.random() * generalResponses.length)];
}

/**
 * Convert sentiment score to mood category
 */
function getMoodFromSentiment(sentimentScore) {
  if (sentimentScore >= 0.5) return "joyful";
  if (sentimentScore >= 0.3) return "content";
  if (sentimentScore >= 0.1) return "peaceful";
  if (sentimentScore >= -0.1) return "neutral";
  if (sentimentScore >= -0.3) return "melancholic";
  return "sad";
}

/**
 * Generate personalized conversation suggestions
 */
function generateConversationSuggestions(recentMemories) {
  const baseSuggestions = [
    "Tell me about your childhood memories",
    "I want to share something that happened today",
    "Help me remember a special moment",
    "I'm feeling nostalgic about the past",
    "What should I write about in my memory journal?",
    "Can you help me organize my thoughts?",
    "Tell me about your family traditions",
    "Share a story about your grandparents",
    "What's your favorite recipe and its story?",
    "Describe a festival celebration you remember",
  ];

  const personalizedSuggestions = [];

  // Add topic-based suggestions from recent memories
  if (recentMemories.length > 0) {
    const topics = [...new Set(recentMemories.map((m) => m.topic))];

    topics.forEach((topic) => {
      switch (topic) {
        case "family":
          personalizedSuggestions.push(
            "Tell me more about your family memories",
          );
          break;
        case "cooking":
          personalizedSuggestions.push("Share another cooking story or recipe");
          break;
        case "friendship":
          personalizedSuggestions.push(
            "I'd love to hear about your friendships",
          );
          break;
        case "travel":
          personalizedSuggestions.push(
            "Tell me about another place you've visited",
          );
          break;
      }
    });
  }

  // Combine and shuffle suggestions
  const allSuggestions = [...personalizedSuggestions, ...baseSuggestions];

  // Return random selection of 6 suggestions
  return allSuggestions.sort(() => 0.5 - Math.random()).slice(0, 6);
}

module.exports = router;