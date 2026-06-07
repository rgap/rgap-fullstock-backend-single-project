import type { NextFunction, Request, Response } from "express";
import { productsService } from "@/services/products.service.js";
import { ValidationError } from "@/shared/errors.js";

function parsePositiveId(value: string | string[] | undefined, field: string) {
  if (typeof value !== "string" || !value.trim()) {
    throw new ValidationError("Error de validación", {
      [field]: [
        `El ID de ${field === "categoryId" ? "categoría" : "producto"} debe ser un número`,
      ],
    });
  }

  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    throw new ValidationError("Error de validación", {
      [field]: [
        `El ID de ${field === "categoryId" ? "categoría" : "producto"} debe ser un número`,
      ],
    });
  }

  return id;
}

export const productsController = {
  async getProductsByCategoryId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const categoryId = parsePositiveId(req.params.categoryId, "categoryId");
      const products =
        await productsService.listProductsByCategoryId(categoryId);

      return res.json({ data: products });
    } catch (error) {
      return next(error);
    }
  },

  async getProductById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parsePositiveId(req.params.id, "id");
      const product = await productsService.getProductById(id);

      return res.json({ data: product });
    } catch (error) {
      return next(error);
    }
  },
};
