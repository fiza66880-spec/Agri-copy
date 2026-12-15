
const express = require("express");
const router = express.Router();

const Transport = require("../models/Transport");
const authMiddleware = require("../middleware/authMiddleware");

// Get user's transport requests
router.get("/", authMiddleware, async (req, res) => {
  try {
    const transports = await Transport.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(transports);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch transport requests",
      error: error.message,
    });
  }
});

// Create transport request
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      pickupLocation,
      deliveryLocation,
      product,
      quantity,
      vehicleType,
      transportDate,
    } = req.body;

    if (
      !pickupLocation ||
      !deliveryLocation ||
      !product ||
      !quantity ||
      !vehicleType ||
      !transportDate
    ) {
      return res.status(400).json({
        message: "Please fill in all transport details",
      });
    }

    const transport = await Transport.create({
      user: req.user._id,
      pickupLocation,
      deliveryLocation,
      product,
      quantity,
      vehicleType,
      transportDate,
    });

    res.status(201).json(transport);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create transport request",
      error: error.message,
    });
  }
});

module.exports = router;
