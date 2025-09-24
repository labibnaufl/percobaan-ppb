import { supabase } from "../config/supabaseClient.js";

export const medicationModel = {
  /**
   * Ambil semua obat
   * @returns {Promise<Array>}
   */
  async getAll(name, page, limit) {
    let query =supabase
      .from("medications")
      .select("id, sku, name, description, price, quantity, category_id, supplier_id");

    //Cari Berdasarkan nama
    if (name) {
      query = query.ilike("name", `%${name}%`);
    }

    //Pagination (Batas)
    if (page && limit) {
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);
    }

    const { data, error } = await query;
    
    if (error) throw new Error(`Gagal Mengambil Data obat: ${error.message}`);
    return data;
  },

  /**
   * Ambil obat berdasarkan ID (dengan Foreign Key)
   * @param {number} id
   * @returns {Promise<Object>}
   */
  async getById(id) {
    const { data, error } = await supabase
      .from("medications")
      .select(`
        id, sku, name, description, price, quantity,
        categories ( id, name ),
        suppliers ( id, name, email, phone )
      `)
      .eq("id", id)
      .single();

    if (error) throw new Error(`Error fetching medication with id ${id}: ${error.message}`);
    return data;
  },

  /**
   * Create a new medication
   * @param {Object} payload
   * @returns {Promise<Object>}
   */
  async create(payload) {
    const { data, error } = await supabase
      .from("medications")
      .insert([payload])
      .select()
      .single();

    if (error) throw new Error(`Error creating medication: ${error.message}`);
    return data;
  },

  /**
   * Update medication
   * @param {number} id
   * @param {Object} payload
   * @returns {Promise<Object>}
   */
  async update(id, payload) {
    const { data, error } = await supabase
      .from("medications")
      .update(payload)
      .eq("id", id)
      .select()
      .single();

    if (error) throw new Error(`Error updating medication with id ${id}: ${error.message}`);
    return data;
  },

  /**
   * Delete medication
   * @param {number} id
   * @returns {Promise<Object>}
   */
  async remove(id) {
    const { error } = await supabase
      .from("medications")
      .delete()
      .eq("id", id);

    if (error) throw new Error(`Error deleting medication with id ${id}: ${error.message}`);
    return { success: true, message: "Medication deleted successfully" };
  },
};
