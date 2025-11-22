const express = require("express");
const router = express.Router();
const { auth } = require("../middleware/auth");

// Get user profile
router.get("/profile", auth, async (req, res) => {
  try {
    // Get user from auth middleware (req.user)
    res.json({
      success: true,
      user: {
        id: req.user.id,
        email: req.user.email,
        // Add other user fields as needed
      },
    });
  } catch (error) {
    console.error("Error getting user profile:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// Update user profile
router.put("/profile", auth, async (req, res) => {
  try {
    // Update user profile logic would go here
    res.json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;
