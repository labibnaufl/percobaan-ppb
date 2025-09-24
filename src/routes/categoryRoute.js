import express from "express";
import { categoryController } from "../controllers/categoryController.js"; 

const router = express.Router();

// Category routes
router.post("/", categoryController.create);
router.get("/", categoryController.getAll);
router.get("/:id", categoryController.getById);
router.put("/:id", categoryController.update);
router.delete("/:id", categoryController.remove);

export default router;
