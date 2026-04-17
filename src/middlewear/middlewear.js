import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const isAdmin = (req, res, next) => {
  try {
    const token = req.cookies.token;

    // ❌ no token
    if (!token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // verify token
    const decoded = jwt.verify(token, env.JWT_SECRET);

    // ❌ check role
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Forbidden: Admin only" });
    }

    req.user = decoded; // attach user info
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
