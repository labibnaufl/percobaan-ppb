import express from "express";
import { medicationController } from "../controllers/medicationController.js";

const router = express.Router();

// Medication routes
router.get("/", medicationController.getAll);
router.get("/:id", medicationController.getById);
router.post("/", medicationController.create);
router.put("/:id", medicationController.update);
router.delete("/:id", medicationController.remove);

export default router;
