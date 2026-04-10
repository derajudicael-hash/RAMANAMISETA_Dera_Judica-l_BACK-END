const Category = require('../models/category.model');

exports.getAll = async (req, res) => {
  try {
    const categories = await Category.getAll();
    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { nom } = req.body;

    if (!nom) {
      return res.status(400).json({ success: false, error: "Le champ 'nom' est obligatoire" });
    }

    const category = await Category.create(req.body);
    res.status(201).json({ success: true, data: category });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const result = await Category.delete(req.params.id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: "Catégorie non trouvée" });
    }

    res.status(200).json({ success: true, message: 'Catégorie supprimée' });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};