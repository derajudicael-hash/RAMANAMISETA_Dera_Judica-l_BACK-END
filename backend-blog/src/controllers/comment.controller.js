const Comment = require('../models/comment.model');

exports.create = async (req, res) => {
  try {
    const { auteur, contenu, article_id } = req.body;

    if (!auteur || !contenu || !article_id) {
      return res.status(400).json({ success: false, error: "Champs manquants : auteur, contenu ou article_id" });
    }

    const result = await Comment.create(req.body);
    res.status(201).json({ success: true, message: 'Commentaire ajouté', id: result.insertId });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const comments = await Comment.getAll();
    res.status(200).json({ success: true, data: comments });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getByArticleId = async (req, res) => {
  try {
    const comments = await Comment.getByArticleId(req.params.articleId);

    if (!comments || comments.length === 0) {
      return res.status(404).json({ success: false, error: "Aucun commentaire trouvé pour cet article" });
    }

    res.status(200).json({ success: true, data: comments });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const result = await Comment.delete(req.params.id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: "Commentaire non trouvé" });
    }

    res.status(200).json({ success: true, message: 'Commentaire supprimé' });

  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};