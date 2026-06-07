import { Router } from "express";
import type { Category } from "@/models/category.model.js";

const router = Router();

// Datos simulados mínimos para el catálogo de categorías (Contrato con el Frontend)
const mockCategories: Category[] = [
  {
    id: 1,
    title: "Polos",
    slug: "polos",
    imgSrc: "/images/polos.jpg",
    alt: "Hombre luciendo polo azul",
    description: "Polos exclusivos para desarrolladores.",
    createdAt: "2025-10-14T01:53:10.703Z",
    updatedAt: "2025-10-14T01:53:10.703Z",
  },
  {
    id: 2,
    title: "Tazas",
    slug: "tazas",
    imgSrc: "/images/tazas.jpg",
    alt: "Tazas con diseño de código",
    description: "Tazas ideales para programadores.",
    createdAt: "2025-10-14T01:53:10.703Z",
    updatedAt: "2025-10-14T01:53:10.703Z",
  },
  {
    id: 3,
    title: "Stickers",
    slug: "stickers",
    imgSrc: "/images/stickers.jpg",
    alt: "Stickers de desarrollo web",
    description: "Personaliza tu espacio con stickers de programación.",
    createdAt: "2025-10-14T01:53:10.703Z",
    updatedAt: "2025-10-14T01:53:10.703Z",
  },
];

// Endpoint básico para listar categorías
router.get("/api/categories", (_req, res) => {
  res.json({ data: mockCategories });
});

export default router;
