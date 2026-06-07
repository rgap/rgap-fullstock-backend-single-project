import { Router } from "express";
import authRoutes from "@/routes/auth.routes.js";
import categoriesRoutes from "@/routes/categories.routes.js";
import productsRoutes from "@/routes/products.routes.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ message: "Fullstock API - Node.js & Express" });
});

router.use("/api", authRoutes);
router.use("/api/categories", categoriesRoutes);
router.use("/api/products", productsRoutes);

export default router;
