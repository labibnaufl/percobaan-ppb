import { supabase } from "../config/supabaseClient.js";

export const supplierModel = {
  /**
   * Get all suppliers
   * @returns {Promise<Array>}
   */
  async getAll() {
    const { data, error } = await supabase
      .from("suppliers")
      .select("*");

    if (error) throw new Error(`Error fetching suppliers: ${error.message}`);
    return data;
  },

  /**
   * Get supplier by ID
   * @param {number} id
   * @returns {Promise<Object>}
   */
  async getById(id) {
    const { data, error } = await supabase
      .from("suppliers")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw new Error(`Error fetching supplier with id ${id}: ${error.message}`);
    return data;
  },

  /**
   * Create a new supplier
   * @param {Object} supplier
   * @returns {Promise<Object>}
   */
  async create(supplier) {
    const { data, error } = await supabase
      .from("suppliers")
      .insert([supplier])
      .select()
      .single();

    if (error) throw new Error(`Error creating supplier: ${error.message}`);
    return data;
  },

  /**
   * Update supplier
   * @param {number} id
   * @param {Object} supplier
   * @returns {Promise<Object>}
   */
  async update(id, supplier) {
    const { data, error } = await supabase
      .from("suppliers")
      .update(supplier)
      .eq("id", id)
      .select()
      .single();

    if (error) throw new Error(`Error updating supplier with id ${id}: ${error.message}`);
    return data;
  },

  /**
   * Delete supplier
   * @param {number} id
   * @returns {Promise<Object>}
   */
  async remove(id) {
    const { error } = await supabase
      .from("suppliers")
      .delete()
      .eq("id", id);

    if (error) throw new Error(`Error deleting supplier with id ${id}: ${error.message}`);
    return { success: true, message: "Supplier deleted successfully" };
  },
};
