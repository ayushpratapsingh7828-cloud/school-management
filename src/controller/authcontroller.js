import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

// 🔐 ADMIN LOGIN
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("REQ EMAIL:", req.body.email);
    console.log("ENV EMAIL:", env.ADMIN_EMAIL);
    // check admin email
    if (email !== env.ADMIN_EMAIL) {
      return res.status(401).json({ message: "Invalid admin email" });
    }

    // check admin password
    if (password !== env.ADMIN_PASSWORD) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // create JWT token
    const token = jwt.sign(
      {
        role: "admin",
        email,
      },
      env.JWT_SECRET, // ✅ FIXED HERE
      { expiresIn: "1d" },
    );

    // set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // production: true (HTTPS)
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      message: "Admin logged in successfully 🚀",
    });
  } catch (error) {
    return res.status(500).json({ error: error.message }); // ✅ FIXED
  }
};

// 🚪 LOGOUT
export const logout = (req, res) => {
  res.clearCookie("token");
  return res.json({ message: "Logged out successfully" });
};
