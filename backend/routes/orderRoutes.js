
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");




router.post("/", authMiddleware, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity || Number(quantity) <= 0) {
      return res.status(400).json({
        message: "Valid product and quantity are required"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (product.seller.toString() === req.user.id) {
      return res.status(400).json({
        message: "You cannot order your own product"
      });
    }

    if (Number(quantity) > product.quantity) {
      return res.status(400).json({
        message: "Requested quantity is not available"
      });
    }

    const order = await Order.create({
      product: product._id,
      buyer: req.user.id,
      seller: product.seller,
      quantity: Number(quantity)
    });

    res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// Get Seller Orders
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({
      seller: req.user.id
    })
      .populate("product", "name price unit")
      .populate("buyer", "name email")
      .sort({ createdAt: -1 });

    res.json({
      count: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// Accept or Reject Order
router.put("/:orderId/status", authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Accepted", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid order status"
      });
    }

    const order = await Order.findOne({
      _id: req.params.orderId,
      seller: req.user.id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    if (order.status !== "Pending") {
      return res.status(400).json({
        message: "This order has already been processed"
      });
    }

    order.status = status;
    await order.save();

    res.json({
      message: `Order ${status} successfully`,
      order
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
