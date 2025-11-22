const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // For development, use a local MongoDB or mock data
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://localhost:27017/sahaay";

    console.log("🔄 Attempting to connect to MongoDB...");

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    console.log("📝 Falling back to development mode with mock data");

    // Create in-memory mock for development
    return createMockDatabase();
  }
};

// Mock database for development when MongoDB is not available
const createMockDatabase = () => {
  console.log("🎭 Using mock database for development");

  // Override mongoose models with mock implementations
  const originalModel = mongoose.model;
  mongoose.model = function (name, schema) {
    const mockData = new Map();

    const MockModel = function (data) {
      this.toObject = () => ({
        ...data,
        _id: `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      });
      this.save = async () => {
        const id =
          this._id ||
          `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        this._id = id;
        mockData.set(id, this);
        console.log(`Mock: Saved ${name} with id: ${id}`);
        return this;
      };
    };

    MockModel.findOne = async (query) => {
      for (const [id, doc] of mockData.entries()) {
        if (Object.keys(query).every((key) => doc[key] === query[key])) {
          return doc;
        }
      }
      return null;
    };

    MockModel.find = async (query = {}) => {
      const results = [];
      for (const [id, doc] of mockData.entries()) {
        if (
          Object.keys(query).length === 0 ||
          Object.keys(query).every((key) => doc[key] === query[key])
        ) {
          results.push(doc);
        }
      }
      return results;
    };

    MockModel.findById = async (id) => {
      return mockData.get(id) || null;
    };

    MockModel.findByIdAndUpdate = async (id, update) => {
      const doc = mockData.get(id);
      if (doc) {
        Object.assign(doc, update);
        mockData.set(id, doc);
      }
      return doc;
    };

    MockModel.findByIdAndDelete = async (id) => {
      const doc = mockData.get(id);
      mockData.delete(id);
      return doc;
    };

    return MockModel;
  };

  return { connection: { host: "mock-database" } };
};

module.exports = connectDB;
