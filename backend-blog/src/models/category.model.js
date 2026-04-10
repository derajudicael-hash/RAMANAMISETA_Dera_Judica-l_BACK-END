const db = require('../config/db');

const Category = {};

Category.getAll = async () => {
  const [rows] = await db.query('SELECT * FROM categories');
  return rows;
};

Category.create = async (newCategory) => {
  const [result] = await db.query(
    'INSERT INTO categories (nom) VALUES (?)',
    [newCategory.nom]
  );
  return { id: result.insertId, ...newCategory };
};

Category.delete = async (id) => {
  const [result] = await db.query('DELETE FROM categories WHERE id = ?', [id]);
  return result;
};

module.exports = Category;