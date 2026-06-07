import { pool } from "@/db/index.js";
import type { Category } from "@/models/category.model.js";

interface CategoryRow {
  id: number;
  title: string;
  slug: string;
  img_src: string;
  alt: string;
  description: string;
  created_at: Date;
  updated_at: Date;
}

function mapRowToCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    imgSrc: row.img_src,
    alt: row.alt,
    description: row.description,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
}

export const categoriesRepository = {
  async findAll(): Promise<Category[]> {
    const result = await pool.query<CategoryRow>("SELECT * FROM categories");
    return result.rows.map(mapRowToCategory);
  },

  async findById(id: number): Promise<Category | null> {
    const result = await pool.query<CategoryRow>(
      "SELECT * FROM categories WHERE id = $1",
      [id]
    );
    const row = result.rows[0];
    return row ? mapRowToCategory(row) : null;
  },
};
