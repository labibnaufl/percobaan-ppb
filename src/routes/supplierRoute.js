import express from "express";
import { supplierController } from "../controllers/supplierController.js";

const router = express.Router();

// Medication routes
router.get("/", supplierController.getAll);
router.get("/:id", supplierController.getById);
router.post("/", supplierController.create);
router.put("/:id", supplierController.update);
router.delete("/:id", supplierController.remove);

export default router;
