const Article = require("../models/article.model");

// Créer un article
exports.createArticle = async (req, res) => {
  try {
    const { titre, auteur, contenu, categorie_id } = req.body;

    if (!titre || !auteur || !contenu || !categorie_id) {
      return res.status(400).json({ success: false, error: "Champs manquants" });
    }

    const result = await Article.create(req.body);
    res.status(201).json({ success: true, data: result });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Lire tous les articles
exports.getAllArticles = async (req, res) => {
  try {
    const data = await Article.findAll();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Lire un article par ID
exports.getArticleById = async (req, res) => {
  try {
    const data = await Article.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ success: false, error: "Article non trouvé" });
    }

    res.status(200).json({ success: true, data });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Modifier un article
exports.updateArticle = async (req, res) => {
  try {
    const result = await Article.update(req.params.id, req.body);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: "Article non trouvé" });
    }

    res.status(200).json({ success: true, message: 'Article modifié', data: result });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Supprimer un article
exports.deleteArticle = async (req, res) => {
  try {
    const result = await Article.delete(req.params.id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: "Article non trouvé" });
    }

    res.status(200).json({ success: true, message: 'Article supprimé' });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Article complet (JOIN avec catégorie + commentaires)
exports.getFullArticle = async (req, res) => {
  try {
    const rows = await Article.getFullById(req.params.id);

    if (!rows || rows.length === 0) {
      return res.status(404).json({ success: false, error: "Article non trouvé" });
    }

    const article = {
      id: rows[0].article_id,
      titre: rows[0].titre,
      auteur: rows[0].auteur,
      contenu: rows[0].contenu,
      categorie: rows[0].categorie,
      comments: []
    };

    rows.forEach(row => {
      if (row.comment_id) {
        article.comments.push({
          id: row.comment_id,
          contenu: row.comment_contenu,
          auteur: row.comment_auteur
        });
      }
    });

    res.status(200).json({ success: true, data: article });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};