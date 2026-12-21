const express = require("express");
const Product = require("../models/Product");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// SEARCH AND GET PRODUCTS
router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;

    const filter = {};

    if (search && search.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
        { category: { $regex: search.trim(), $options: "i" } }
      ];
    }

    if (category) {
      filter.category = {
        $regex: category,
        $options: "i"
      };
    }

    const products = await Product.find(filter)
      .populate("seller", "name email")
      .sort({ createdAt: -1 });

    res.json({
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({
      message: "Products could not be loaded"
    });
  }
});

// GET MY PRODUCTS
router.get("/my", protect, async (req, res) => {
  try {
    const products = await Product.find({
      seller: req.user._id
    })
      .populate("seller", "name email")
      .sort({ createdAt: -1 });

    res.json({
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({
      message: "Your products could not be loaded"
    });
  }
});


router.post("/", protect, async (req, res) => {
  try {
    if (!["Farmer", "Seller"].includes(req.user.role)) {
      return res.status(403).json({
        message: "Only Farmer or Seller can add products"
      });
    }

    const {
      name,
      description,
      category,
      quantity,
      unit,
      price,
      image
    } = req.body;

    if (!name || !category || quantity == null || price == null) {
      return res.status(400).json({
        message: "Please enter product details"
      });
    }

    const product = await Product.create({
      name,
      description,
      category,
      quantity,
      unit,
      price,
      image,
      seller: req.user._id
    });

    res.status(201).json({
      message: "Product added successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      message: "Product could not be added",
      error: error.message
    });
  }
});




// EDIT OWN PRODUCT
router.put("/:id", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (product.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You cannot edit another user's product"
      });
    }

    const {
      name,
      description,
      category,
      quantity,
      unit,
      price
    } = req.body;

    if (!name || !category || quantity == null || price == null) {
      return res.status(400).json({
        message: "Please enter all required product details"
      });
    }

    product.name = name;
    product.description = description;
    product.category = category;
    product.quantity = quantity;
    product.unit = unit;
    product.price = price;
if (image) {
  product.image = image;
}
    await product.save();

    res.json({
      message: "Product updated successfully",
      product
    });

  } catch (error) {
    res.status(400).json({
      message: "Product could not be updated",
      error: error.message
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("seller", "name email");

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({ product });
  } catch (error) {
    res.status(400).json({
      message: "Invalid product ID"
    });
  }
});

// DELETE OWN PRODUCT
router.delete("/:id", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (product.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You cannot delete another user's product"
      });
    }

    await product.deleteOne();

    res.json({
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Could not delete product"
    });
  }
});

module.exports = router;