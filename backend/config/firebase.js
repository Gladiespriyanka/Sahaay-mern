const admin = require("firebase-admin");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../.env") });

// Initialize Firebase Admin
let firebaseApp;
let db;

const initializeFirebase = () => {
  try {
    // For development, we'll use a simple configuration
    // In production, you should use a service account key file
    if (!firebaseApp) {
      const firebaseConfig = {
        projectId: process.env.FIREBASE_PROJECT_ID || "sahaay-aeb1b",
      };

      // Check if we have the required project ID
      if (!firebaseConfig.projectId) {
        throw new Error(
          "Firebase projectId is required but not provided in environment variables",
        );
      }

      firebaseApp = admin.initializeApp(firebaseConfig);
      db = admin.firestore();
      console.log(
        "🔥 Firebase initialized successfully with project:",
        firebaseConfig.projectId,
      );
    }
  } catch (error) {
    console.error("Firebase initialization error:", error.message);
    // For development, create a mock database
    console.log("📝 Running in mock mode - using in-memory storage");
    db = createMockFirestore();
  }
};

// Mock Firestore for development when Firebase is not configured
const createMockFirestore = () => {
  const mockData = new Map();

  return {
    collection: (path) => ({
      doc: (id) => ({
        set: async (data) => {
          const fullPath = `${path}/${id}`;
          mockData.set(fullPath, { ...data, id });
          console.log(`Mock: Set document at ${fullPath}`);
          return { id };
        },
        get: async () => {
          const fullPath = `${path}/${id}`;
          const data = mockData.get(fullPath);
          return {
            exists: !!data,
            data: () => data,
            id,
          };
        },
        update: async (data) => {
          const fullPath = `${path}/${id}`;
          const existing = mockData.get(fullPath) || {};
          mockData.set(fullPath, { ...existing, ...data });
          console.log(`Mock: Updated document at ${fullPath}`);
        },
        delete: async () => {
          const fullPath = `${path}/${id}`;
          mockData.delete(fullPath);
          console.log(`Mock: Deleted document at ${fullPath}`);
        },
      }),
      add: async (data) => {
        const id = `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const fullPath = `${path}/${id}`;
        mockData.set(fullPath, { ...data, id });
        console.log(`Mock: Added document at ${fullPath}`);
        return { id };
      },
      where: (field, operator, value) => ({
        get: async () => {
          const docs = [];
          for (const [key, data] of mockData.entries()) {
            if (key.startsWith(`${path}/`) && data[field] === value) {
              docs.push({
                id: data.id,
                data: () => data,
                exists: true,
              });
            }
          }
          return { docs };
        },
      }),
      get: async () => {
        const docs = [];
        for (const [key, data] of mockData.entries()) {
          if (key.startsWith(`${path}/`)) {
            docs.push({
              id: data.id,
              data: () => data,
              exists: true,
            });
          }
        }
        return { docs };
      },
    }),
  };
};

const getFirestore = () => {
  if (!db) {
    initializeFirebase();
  }
  return db;
};

const getAuth = () => {
  if (!firebaseApp) {
    initializeFirebase();
  }
  return admin.auth();
};

module.exports = {
  initializeFirebase,
  getFirestore,
  getAuth,
  admin,
};
