// routes/reportRoutes.js
import express from "express";
import { reportController } from "../controllers/reportController.js";

const router = express.Router();

router.get("/total", reportController.getTotalMedications);

export default router;
