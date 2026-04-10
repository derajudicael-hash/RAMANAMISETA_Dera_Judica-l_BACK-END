const db = require('../config/db');

const Comment = {
  // Créer un commentaire
  create: async (data) => {
    const sql = 'INSERT INTO comments SET ?';
    const [result] = await db.query(sql, data);
    return result;
  },

  // Récupérer tous les commentaires
  getAll: async () => {
    const sql = 'SELECT * FROM comments';
    const [rows] = await db.query(sql);
    return rows;
  },

  // Récupérer les commentaires d’un article
  getByArticleId: async (articleId) => {
    const sql = 'SELECT * FROM comments WHERE article_id = ? ORDER BY date DESC';
    const [rows] = await db.query(sql, [articleId]);
    return rows;
  },

  // Supprimer un commentaire
  delete: async (id) => {
    const sql = 'DELETE FROM comments WHERE id = ?';
    const [result] = await db.query(sql, [id]);
    return result;
  }
};

module.exports = Comment;