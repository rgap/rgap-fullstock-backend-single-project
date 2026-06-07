import { categoriesRepository } from "@/repositories/categories.repository.js";
import { BadRequestError, NotFoundError } from "@/shared/errors.js";

export const categoriesService = {
  async listCategories() {
    const categories = await categoriesRepository.findAll();
    return categories;
  },

  async getCategoryById(idParam: string | string[] | undefined) {
    if (typeof idParam !== "string") {
      throw new BadRequestError("Category id must be a positive integer");
    }

    const id = Number(idParam);

    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestError("Category id must be a positive integer");
    }

    const category = await categoriesRepository.findById(id);

    if (!category) {
      throw new NotFoundError("Category not found");
    }

    return category;
  },
};
