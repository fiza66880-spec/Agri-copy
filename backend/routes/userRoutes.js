const express = require("express");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET PROFILE
router.get("/profile", protect, async (req, res) => {
  res.json({
    user: req.user
  });
});

// UPDATE PROFILE
router.put("/profile", protect, async (req, res) => {
  try {
    const { name, profileImage } = req.body;

    if (name !== undefined) {
      req.user.name = name;
    }

    if (profileImage !== undefined) {
      req.user.profileImage = profileImage;
    }

    await req.user.save();

    res.json({
      message: "Profile updated",
      user: req.user
    });
  } catch (error) {
    res.status(500).json({
      message: "Profile update failed"
    });
  }
});

// SELECT ROLE
router.put("/role", protect, async (req, res) => {
  try {
    const { role } = req.body;

    const allowedRoles = ["Farmer", "Seller", "Client"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Choose Farmer, Seller or Client"
      });
    }

    req.user.role = role;
    await req.user.save();

    res.json({
      message: "Role selected successfully",
      user: req.user
    });
  } catch (error) {
    res.status(500).json({
      message: "Role update failed"
    });
  }
});

module.exports = router;