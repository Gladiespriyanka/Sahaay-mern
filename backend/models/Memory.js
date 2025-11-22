// backend/models/Memory.js
const { getFirestore } = require("../config/firebase");

const db = getFirestore();

const FirebaseMemory = {
  async add(uid, topic, text, summary, tags) {
    const now = new Date();
    const date = now.toISOString().split("T")[0];
    const time = now.toTimeString().split(" ")[0];

    try {
      const memoryRef = await db
        .collection("users")
        .doc(uid)
        .collection("memories")
        .add({
          topic,
          text,
          summary,
          tags,
          date,
          time,
          timestamp: now.toISOString(),
        });

      return { success: true, memory: memoryRef.id };
    } catch (error) {
      console.error("Error adding memory:", error);
      return { success: false, error: error.message };
    }
  },

  async get(uid) {
    try {
      const querySnapshot = await db
        .collection("users")
        .doc(uid)
        .collection("memories")
        .get();

      const memories = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      return { success: true, memories };
    } catch (error) {
      console.error("Error getting memories:", error);
      return { success: false, error: error.message };
    }
  },

  async getByTopic(uid, topic) {
    try {
      const querySnapshot = await db
        .collection("users")
        .doc(uid)
        .collection("memories")
        .where("topic", "==", topic)
        .get();

      const memories = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      return { success: true, memories };
    } catch (error) {
      console.error("Error getting memories by topic:", error);
      return { success: false, error: error.message };
    }
  },
};

module.exports = FirebaseMemory;
