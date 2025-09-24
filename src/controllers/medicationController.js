import { medicationModel } from "../models/medicationModel.js";

export const medicationController = {
  /**
   * Ambil semua Obat
   */
  async getAll(req, res) {
    try {
      //Ambil query dengan pencarian dan pagination
      const {name, page, limit} = req.query;
      const meds = await medicationModel.getAll(
        name, 
        page ? parseInt(page, 10) : undefined, 
        limit ? parseInt(limit, 10) : undefined
      );
      

      return res.status(200).json(meds);

    } catch (err) {
      return res.status(500).json({ error: `Gagal Mengambil Obat: ${err.message}` });
    }
  },

  /**
   * Ambil obat dengan ID
   */
  async getById(req, res) {
    try {
      const { id } = req.params;
      const med = await medicationModel.getById(id);

      if (!med) {
        return res.status(404).json({ error: `Obat dengan ID ${id} Tidak Ditemukan` });
      }

      return res.status(200).json(med);
    } catch (err) {
      return res.status(500).json({ error: `Gagal Mengambil Obat: ${err.message}` });
    }
  },

  /**
   * Tambahkan obat baru
   */
  async create(req, res) {
    try {
      const { quantity, price } = req.body;
      
      if (quantity <= 0) {
        return res.status(400).json({error: "Kuantitas Harus Lebih Dari 0pcs"});
      }
      if (price <= 0) {
        return res.status(400).json({error: "Harga Harus Lebih Dari Rp0;"});
      }

      if (isNaN(quantity) || isNaN(price)) {
        return res.status(400).json({ error: "Quantity dan Price harus berupa angka" });
      }

      const med =  await medicationModel.create(req.body);
      return res.status(201).json(med);
    } catch (err) {
      return res.status(400).json({error : `Gagal Menambahkan Obat: ${err.message}`});
    }
  },

  /**
   * Update Obat
   */
  async update(req, res) {
      try {
      const { id } = req.params;
      const { quantity, price } = req.body;

      if (quantity !== undefined && quantity <= 0) {
        return res.status(400).json({ error: "Kuantitas Harus Lebih Dari 0pcs" });
      }
      if (price !== undefined && price <= 0) {
        return res.status(400).json({ error: "Harga Harus Lebih Dari Rp0;" });
      }

      if (isNaN(quantity) || isNaN(price)) {
        return res.status(400).json({ error: "Quantity dan Price harus berupa angka" });
      }


      const med = await medicationModel.update(id, req.body);

      if (!med) {
        return res.status(404).json({ error: `Obat dengan ID ${id} Tidak Ditemukan` });
      }

      return res.status(200).json(med);
    } catch (err) {
      return res.status(400).json({ error: `Gagal Melakukan Pembaharuan Data Obat: ${err.message}` });
    }
  },

  /**
   * Hapus Obat
   */
  async remove(req, res) {
    try {
      const { id } = req.params;
      const result = await medicationModel.remove(id);

      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: `Gagal Menghapus Obat: ${err.message}` });
    }
  },
};
