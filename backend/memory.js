const { getFirestore } = require("./config/firebase");

const db = getFirestore();

function addMemory(uid, topic, text, summary, tags) {
  const now = new Date();
  const date = now.toISOString().split("T")[0];
  const time = now.toTimeString().split(" ")[0];

  return db
    .collection("users")
    .doc(uid)
    .collection("memories")
    .add({
      topic: topic,
      text: text,
      summary: summary,
      tags: tags,
      date: date,
      time: time,
      timestamp: now.toISOString(),
    })
    .then(() => {
      console.log(`Memory added for user: ${uid}!`);
      return { success: true, message: "Memory added successfully!" };
    })
    .catch((error) => {
      console.error("Error adding memory for user:", error);
      return { success: false, message: "Error adding memory!" };
    });
}

function getMemories(uid) {
  return db
    .collection("users")
    .doc(uid)
    .collection("memories")
    .get()
    .then((snapshot) => {
      const memories = [];
      snapshot.forEach((doc) => {
        memories.push(doc.data());
      });
      return memories;
    })
    .catch((error) => {
      console.error("Error retrieving memories for user:", error);
      return [];
    });
}

function getMemoriesByTopic(uid, topic) {
  return db
    .collection("users")
    .doc(uid)
    .collection("memories")
    .where("topic", "==", topic)
    .get()
    .then((snapshot) => {
      const memories = [];
      snapshot.forEach((doc) => {
        memories.push(doc.data());
      });
      return memories;
    })
    .catch((error) => {
      console.error("Error retrieving memories for topic:", error);
      return [];
    });
}

module.exports = {
  addMemory,
  getMemories,
  getMemoriesByTopic,
};
