const db = require("../config/db");

const Article = {

  // 🔹 Créer un article
  create: async (data) => {
    const { titre, auteur, contenu, categorie_id } = data;
    const [result] = await db.query(
      "INSERT INTO articles (titre, auteur, contenu, categorie_id) VALUES (?, ?, ?, ?)",
      [titre, auteur, contenu, categorie_id]
    );
    return result;
  },

  // 🔹 Récupérer tous les articles
  findAll: async () => {
    const [rows] = await db.query("SELECT * FROM articles");
    return rows;
  },

  // 🔹 Récupérer un article par ID
  findById: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM articles WHERE id = ?",
      [id]
    );
    return rows[0];
  },

  //  🔹 NOUVEAU : Article complet (JOIN)
  getFullById: async (id) => {
    const sql = `
      SELECT 
        a.id AS article_id,
        a.titre,
        a.auteur,
        a.contenu,
        c.nom AS categorie,
        cm.id AS comment_id,
        cm.contenu AS comment_contenu,
        cm.auteur AS comment_auteur
      FROM articles a
      LEFT JOIN categories c ON a.categorie_id = c.id
      LEFT JOIN comments cm ON cm.article_id = a.id
      WHERE a.id = ?
    `;

    const [rows] = await db.query(sql, [id]);
    return rows;
  },

  // 🔹 Modifier un article
  update: async (id, data) => {
    const { titre, auteur, contenu, categorie_id } = data;
    const [result] = await db.query(
      "UPDATE articles SET titre=?, auteur=?, contenu=?, categorie_id=? WHERE id=?",
      [titre, auteur, contenu, categorie_id, id]
    );
    return result;
  },

  // 🔹 Supprimer un article
  delete: async (id) => {
    const [result] = await db.query(
      "DELETE FROM articles WHERE id = ?",
      [id]
    );
    return result;
  }

};

module.exports = Article;