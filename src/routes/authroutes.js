import express from "express";
import { adminLogin, logout } from "../controller/authcontroller.js";

const router = express.Router();

router.post("/login", adminLogin);
router.post("/logout", logout);

export default router;
