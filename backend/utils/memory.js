const { getFirestore } = require("../config/firebase");

const db = getFirestore();

const addMemory = async (uid, topic, text, summary, tags) => {
  try {
    const now = new Date();
    const date = now.toISOString().split("T")[0]; // YYYY-MM-DD
    const time = now.toTimeString().split(" ")[0]; // HH:MM:SS

    const memoryData = {
      topic,
      text,
      summary,
      tags: Array.isArray(tags) ? tags : [],
      date,
      time,
      timestamp: now.toISOString(),
      createdAt: now,
    };

    const docRef = await db
      .collection("users")
      .doc(uid)
      .collection("memories")
      .add(memoryData);

    console.log(`✅ Memory added for user: ${uid}! Document ID: ${docRef.id}`);
    return { id: docRef.id, ...memoryData };
  } catch (error) {
    console.error("Error adding memory:", error);
    throw error;
  }
};

const getMemories = async (uid) => {
  try {
    const memoriesRef = db.collection("users").doc(uid).collection("memories");
    const snapshot = await memoriesRef.get();

    const memories = [];
    snapshot.forEach((doc) => {
      memories.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return memories;
  } catch (error) {
    console.error("Error getting memories:", error);
    throw error;
  }
};

const getMemoriesByTopic = async (uid, topic) => {
  try {
    const memoriesRef = db.collection("users").doc(uid).collection("memories");
    const snapshot = await memoriesRef.where("topic", "==", topic).get();

    const memories = [];
    snapshot.forEach((doc) => {
      memories.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return memories;
  } catch (error) {
    console.error("Error getting memories by topic:", error);
    throw error;
  }
};

const updateMemory = async (uid, memoryId, updateData) => {
  try {
    const memoryRef = db
      .collection("users")
      .doc(uid)
      .collection("memories")
      .doc(memoryId);
    await memoryRef.update({
      ...updateData,
      updatedAt: new Date().toISOString(),
    });

    console.log(`✅ Memory updated for user: ${uid}`);
    return true;
  } catch (error) {
    console.error("Error updating memory:", error);
    throw error;
  }
};

const deleteMemory = async (uid, memoryId) => {
  try {
    const memoryRef = db
      .collection("users")
      .doc(uid)
      .collection("memories")
      .doc(memoryId);
    await memoryRef.delete();

    console.log(`✅ Memory deleted for user: ${uid}`);
    return true;
  } catch (error) {
    console.error("Error deleting memory:", error);
    throw error;
  }
};

const printMemories = (memories) => {
  console.log("\n📚 Memories:\n");
  memories.forEach((memory) => {
    console.log("📖 MEMORY");
    console.log(`🏷 Topic: ${memory.topic}`);
    console.log(`📝 Text: ${memory.text}`);
    console.log(`🗂 Summary: ${memory.summary}`);
    console.log(`🏷 Tags: ${memory.tags ? memory.tags.join(", ") : "None"}`);
    console.log(`📅 Date: ${memory.date} at ${memory.time}`);
    console.log("-".repeat(30));
  });
};

module.exports = {
  addMemory,
  getMemories,
  getMemoriesByTopic,
  updateMemory,
  deleteMemory,
  printMemories,
};
