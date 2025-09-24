import { CategoryModel } from "../models/categoryModel.js";

export const categoryController = {
  /**
   * Create a new category
   */
  async create(req, res) {
    try {
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ error: "Category name is required" });
      }

      const category = await CategoryModel.create(name);
      return res.status(201).json(category);
    } catch (err) {
      return res.status(500).json({ error: `Failed to create category: ${err.message}` });
    }
  },

  /**
   * Get all categories
   */
  async getAll(req, res) {
    try {
      const categories = await CategoryModel.getAll();
      return res.status(200).json(categories);
    } catch (err) {
      return res.status(500).json({ error: `Failed to fetch categories: ${err.message}` });
    }
  },

  /**
   * Get category by ID
   */
  async getById(req, res) {
    try {
      const { id } = req.params;
      const category = await CategoryModel.getById(id);

      if (!category) {
        return res.status(404).json({ error: `Category with id ${id} not found` });
      }

      return res.status(200).json(category);
    } catch (err) {
      return res.status(500).json({ error: `Failed to fetch category: ${err.message}` });
    }
  },

  /**
   * Update category
   */
  async update(req, res) {
    try {
      const { id } = req.params;
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ error: "Category name is required" });
      }

      const category = await CategoryModel.update(id, name);

      if (!category) {
        return res.status(404).json({ error: `Category with id ${id} not found` });
      }

      return res.status(200).json(category);
    } catch (err) {
      return res.status(500).json({ error: `Failed to update category: ${err.message}` });
    }
  },

  /**
   * Delete category
   */
  async remove(req, res) {
    try {
      const { id } = req.params;
      const result = await CategoryModel.remove(id);

      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: `Failed to delete category: ${err.message}` });
    }
  },
};
