import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "Fullstock API - Node.js & Express" });
});

export default router;
