import { supplierModel } from "../models/supplierModel.js";

export const supplierController = {
  /**
   * Get all suppliers
   */
  async getAll(req, res) {
    try {
      const suppliers = await supplierModel.getAll();
      return res.status(200).json(suppliers);
    } catch (err) {
      return res.status(500).json({ error: `Failed to fetch suppliers: ${err.message}` });
    }
  },

  /**
   * Get supplier by ID
   */
  async getById(req, res) {
    try {
      const { id } = req.params;
      const supplier = await supplierModel.getById(id);

      if (!supplier) {
        return res.status(404).json({ error: `Supplier with id ${id} not found` });
      }

      return res.status(200).json(supplier);
    } catch (err) {
      return res.status(500).json({ error: `Failed to fetch supplier: ${err.message}` });
    }
  },

  /**
   * Create a new supplier
   */
  async create(req, res) {
    try {
      const supplier = await supplierModel.create(req.body);
      return res.status(201).json(supplier);
    } catch (err) {
      return res.status(400).json({ error: `Failed to create supplier: ${err.message}` });
    }
  },

  /**
   * Update supplier
   */
  async update(req, res) {
    try {
      const { id } = req.params;
      const supplier = await supplierModel.update(id, req.body);

      if (!supplier) {
        return res.status(404).json({ error: `Supplier with id ${id} not found` });
      }

      return res.status(200).json(supplier);
    } catch (err) {
      return res.status(400).json({ error: `Failed to update supplier: ${err.message}` });
    }
  },

  /**
   * Delete supplier
   */
  async remove(req, res) {
    try {
      const { id } = req.params;
      const result = await supplierModel.remove(id);

      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: `Failed to delete supplier: ${err.message}` });
    }
  },
};
