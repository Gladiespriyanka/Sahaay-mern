// backend/server.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

// Load environment variables from .env
dotenv.config({ path: path.join(__dirname, ".env") });

// Initialize Firebase
const { initializeFirebase } = require("./config/firebase");
initializeFirebase();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require("./routes/auth");
const chatRoutes = require("./routes/chat");
const memoryRoutes = require("./routes/memories");
const userRoutes = require("./routes/users");

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/memories", memoryRoutes);
app.use("/api/users", userRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

//Firebase code snippet
/*
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZ36k5dbeuYy_sZgVUr-9WT-LppuympHw",
  authDomain: "sahaay-aeb1b.firebaseapp.com",
  projectId: "sahaay-aeb1b",
  storageBucket: "sahaay-aeb1b.firebasestorage.app",
  messagingSenderId: "41992279176",
  appId: "1:41992279176:web:b101110051c03da965fb3d",
  measurementId: "G-FDHBQ1C75Z"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);*/
