import express from "express";
import { addSchool, listallSchool } from "../controller/schoolController.js";
import { isAdmin } from "../middlewear/middlewear.js";
const router = express.Router();

router.post("/addSchool", isAdmin, addSchool);
router.get("/listSchools", isAdmin, listallSchool);

export default router;
