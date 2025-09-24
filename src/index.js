import express from "express";
import dotenv from "dotenv";

// Routes
import medicationRoute from "./routes/medicationRoute.js";
import categoryRoute from "./routes/categoryRoute.js";
import supplierRoute from "./routes/supplierRoute.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// API Routes
app.use("/api/medications", medicationRoute);
app.use("/api/categories", categoryRoute);
app.use("/api/suppliers", supplierRoute);
app.use("/api/reports", reportRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
