// controllers/reportController.js
import { supabase } from "../config/supabaseClient.js";

export const reportController = {
  async getTotalMedications(req, res) {
    try {
      const { count, error } = await supabase
        .from("medications")
        .select("*", { count: "exact", head: true });

      if (error) throw error;

      return res.status(200).json({ total: count });
    } catch (err) {
      return res.status(500).json({ error: `Gagal Mengambil Jumlah Obat: ${err.message}` });
    }
  }
};
