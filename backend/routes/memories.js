// backend/routes/memories.js
const express = require("express");
const router = express.Router();
const FirebaseMemory = require("../models/FirebaseMemory");

const memoryService = new FirebaseMemory();

// Add a new memory
router.post("/add-memory", async (req, res) => {
  const { uid, topic, text, summary, tags } = req.body;

  const result = await memoryService.add(uid, topic, text, summary, tags);

  if (result.success) {
    res.json({ success: true, message: "Memory added successfully!" });
  } else {
    res.status(500).json({ success: false, error: result.error });
  }
});

// Get all memories for a user
router.get("/get-memories/:uid", async (req, res) => {
  const uid = req.params.uid;

  const result = await memoryService.get(uid);

  if (result.success) {
    res.json(result.memories);
  } else {
    res.status(500).json({ success: false, error: result.error });
  }
});

// Get memories by topic for a user
router.get("/get-memories-by-topic/:uid/:topic", async (req, res) => {
  const uid = req.params.uid;
  const topic = req.params.topic;

  const result = await memoryService.getByTopic(uid, topic);

  if (result.success) {
    res.json(result.memories);
  } else {
    res.status(500).json({ success: false, error: result.error });
  }
});

module.exports = router;
