const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const router = express.Router();

function createToken(id) {
  return jwt.sign(
    { id },
        process.env.JWT_SECRET ||"meri_secret_key",
    { expiresIn: "7d"}

  );
}

// SIGNUP
router.post("/register", async (req, res) => {
  try {
    const { name, cnic, email, password ,role } = req.body;

    if (!name || !cnic || !email || !password) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });

if (!["Farmer", "Seller", "Client"].includes(role)) {
  return res.status(400).json({
    message: "Please select Farmer, Seller or Client"
  });
}


    }

    if (!/^\d{5}-\d{7}-\d$/.test(cnic)) {
      return res.status(400).json({
        message: "CNIC format must be 00000-0000000-0"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters"
      });
    }
    if (!["Farmer", "Seller", "Client"].includes(role)) {
  return res.status(400).json({
    message: "Please select Farmer, Seller or Client"
  });
}

    
    const existingUser = await User.findOne({
      $or: [

        { email: email.toLowerCase() },
        { cnic }
      ]
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email or CNIC is already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      cnic,
      email: email.toLowerCase(),
      password: hashedPassword,
      role
    });

    const token = createToken(user._id);

    res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        cnic: user.cnic,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message
    });
  }
});


// FORGOT PASSWORD
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.json({
        message: "If the email is registered, a reset link will be sent."
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

    await user.save();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const resetLink = `http://localhost:5173/reset-password/${resetToken}`;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Agri-Pool Password Reset",
      html: `<p>Click below to reset your password:</p>
      <a href="${resetLink}">Reset Password</a>
      <p>This link expires in 15 minutes.</p>`
    });

    res.json({ message: "Password reset link sent to your email." });

} catch (error) {
  console.log("FORGOT PASSWORD ERROR:", error);

  res.status(500).json({
    message: error.message || "Email could not be sent."
  });
}
});

// RESET PASSWORD
router.post("/reset-password/:token", async (req, res) => {
  try {
    const { password } = req.body;

    if (!password || password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters."
      });
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        message: "Reset link is invalid or expired."
      });
    }

    user.password = await bcrypt.hash(password, 12);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    res.json({ message: "Password reset successful. Please login." });

  } catch (error) {
    res.status(500).json({
      message: "Password reset failed."
    });
  }
});




// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { identifier, email, cnic, password } = req.body;

    const loginValue = identifier || email || cnic;

    if (!loginValue || !password) {
      return res.status(400).json({
        message: "Enter email or CNIC and password"
      });
    }

    const user = await User.findOne({
      $or: [
        { email: loginValue.toLowerCase() },
        { cnic: loginValue }
      ]
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid login details"
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid login details"
      });
    }

    const token = createToken(user._id);

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        cnic: user.cnic,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed",
      error: error.message
    });
  }
});

module.exports = router;