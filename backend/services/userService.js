const { getAuth, getFirestore } = require("../config/firebase");
const bcrypt = require("bcryptjs");

const auth = getAuth();
const db = getFirestore();

class UserService {
  // Create a new user with email and password
  static async createUser({ name, email, password, phone }) {
    try {
      // Hash password for additional security
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Create user in Firestore (since we're using mock mode)
      const userData = {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        phone: phone || null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
        preferences: {
          theme: "light",
          notifications: {
            daily: true,
            memories: true,
            chat: true,
          },
          privacy: {
            shareMemories: false,
            analytics: true,
          },
        },
        stats: {
          memoriesCount: 0,
          favoritesCount: 0,
          chatSessions: 0,
          lastActive: new Date().toISOString(),
        },
      };

      // Create user document with email as ID
      const userId = email.replace(/[^a-zA-Z0-9]/g, "_");
      await db.collection("users").doc(userId).set(userData);

      console.log(`✅ User created: ${email}`);
      return { id: userId, ...userData };
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  }

  // Find user by email
  static async findByEmail(email) {
    try {
      const userId = email.replace(/[^a-zA-Z0-9]/g, "_");
      const userDoc = await db.collection("users").doc(userId).get();

      if (userDoc.exists) {
        return { id: userDoc.id, ...userDoc.data() };
      }
      return null;
    } catch (error) {
      console.error("Error finding user by email:", error);
      throw error;
    }
  }

  // Verify password
  static async comparePassword(plainPassword, hashedPassword) {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      console.error("Error comparing password:", error);
      return false;
    }
  }

  // Update user
  static async updateUser(userId, updateData) {
    try {
      const updatedData = {
        ...updateData,
        updatedAt: new Date().toISOString(),
      };

      await db.collection("users").doc(userId).update(updatedData);
      console.log(`✅ User updated: ${userId}`);
      return true;
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  }

  // Get user by ID
  static async findById(userId) {
    try {
      const userDoc = await db.collection("users").doc(userId).get();

      if (userDoc.exists) {
        return { id: userDoc.id, ...userDoc.data() };
      }
      return null;
    } catch (error) {
      console.error("Error finding user by ID:", error);
      throw error;
    }
  }

  // Update user stats
  static async updateStats(userId, field, increment = 1) {
    try {
      const user = await this.findById(userId);
      if (!user) throw new Error("User not found");

      const newStats = {
        ...user.stats,
        [field]: (user.stats[field] || 0) + increment,
        lastActive: new Date().toISOString(),
      };

      await this.updateUser(userId, { stats: newStats });
      return true;
    } catch (error) {
      console.error("Error updating user stats:", error);
      throw error;
    }
  }

  // Get public profile (without password)
  static getPublicProfile(user) {
    const { password, ...publicProfile } = user;
    return publicProfile;
  }

  // Deactivate user
  static async deactivateUser(userId) {
    try {
      await this.updateUser(userId, { isActive: false });
      console.log(`✅ User deactivated: ${userId}`);
      return true;
    } catch (error) {
      console.error("Error deactivating user:", error);
      throw error;
    }
  }
}

module.exports = UserService;
