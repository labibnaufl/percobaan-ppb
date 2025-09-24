import { supabase } from "../config/supabaseClient.js";

export const CategoryModel = {
  /**
   * Create a new category
   * @param {string} name
   * @returns {Promise<Object>}
   */
  async create(name) {
    const { data, error } = await supabase
      .from("categories")
      .insert([{ name }])
      .select()
      .single();

    if (error) throw new Error(`Error creating category: ${error.message}`);
    return data;
  },

  /**
   * Get all categories
   * @returns {Promise<Array>}
   */
  async getAll() {
    const { data, error } = await supabase
      .from("categories")
      .select("*");

    if (error) throw new Error(`Error fetching categories: ${error.message}`);
    return data;
  },

  /**
   * Get category by ID
   * @param {number} id
   * @returns {Promise<Object>}
   */
  async getById(id) {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw new Error(`Error fetching category with id ${id}: ${error.message}`);
    return data;
  },

  /**
   * Update a category
   * @param {number} id
   * @param {string} name
   * @returns {Promise<Object>}
   */
  async update(id, name) {
    const { data, error } = await supabase
      .from("categories")
      .update({ name })
      .eq("id", id)
      .select()
      .single();

    if (error) throw new Error(`Error updating category with id ${id}: ${error.message}`);
    return data;
  },

  /**
   * Delete a category
   * @param {number} id
   * @returns {Promise<Object>}
   */
  async remove(id) {
    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("id", id);

    if (error) throw new Error(`Error deleting category with id ${id}: ${error.message}`);
    return { message: "Category deleted successfully" };
  },
};
