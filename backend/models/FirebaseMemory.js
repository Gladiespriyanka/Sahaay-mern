// backend/models/FirebaseMemory.js
const { getFirestore } = require("../config/firebase");

const db = getFirestore();

class FirebaseMemory {
  /**
   * Add a new memory to Firestore
   * @param {string} uid - User ID
   * @param {string} topic - Topic of the memory
   * @param {string} text - Detailed text of the memory
   * @param {string} summary - Summary of the memory
   * @param {Array<string>} tags - Array of tags
   * @returns {Promise<Object>} - Success or error response
   */
  async add(uid, topic, text, summary, tags) {
    const now = new Date();
    const date = now.toISOString().split("T")[0];
    const time = now.toTimeString().split(" ")[0];

    try {
      const docRef = await db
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

      return { success: true, memoryId: docRef.id };
    } catch (error) {
      console.error("Error adding memory:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get all memories for a specific user
   * @param {string} uid - User ID
   * @returns {Promise<Object>} - Success or error response
   */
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
  }

  /**
   * Get memories by topic for a specific user
   * @param {string} uid - User ID
   * @param {string} topic - Topic to filter by
   * @returns {Promise<Object>} - Success or error response
   */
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
  }
}

module.exports = FirebaseMemory;
