import { Router } from "express";
import categoriesRoutes from "@/routes/categories.routes.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ message: "Fullstock API - Node.js & Express" });
});

router.use("/api/categories", categoriesRoutes);

export default router;
