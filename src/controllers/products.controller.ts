import type { NextFunction, Request, Response } from "express";
import { productsService } from "@/services/products.service.js";
import { ValidationError } from "@/shared/errors.js";

function getParam(params: Request["params"], key: string) {
  const value = params[key];
  return typeof value === "string" ? value.trim() : "";
}

export const productsController = {
  async getProductsByCategoryId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const categoryId = getParam(req.params, "categoryId");

      if (!categoryId || isNaN(Number(categoryId))) {
        throw new ValidationError("Error de validación", {
          categoryId: ["El ID de categoría debe ser un número"],
        });
      }

      const products = await productsService.listProductsByCategoryId(
        Number(categoryId)
      );

      return res.json({ data: products });
    } catch (error) {
      return next(error);
    }
  },

  async getProductById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = getParam(req.params, "id");

      if (!id || isNaN(Number(id))) {
        throw new ValidationError("Error de validación", {
          id: ["El ID de producto debe ser un número"],
        });
      }

      const product = await productsService.getProductById(Number(id));

      return res.json({ data: product });
    } catch (error) {
      return next(error);
    }
  },
};
