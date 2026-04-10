const express = require('express');
const router = express.Router();
const commentController = require('../controllers/comment.controller');
const auth = require('../middleware/auth.middleware');

// Créer un commentaire
router.post('/', auth, commentController.create);

// Voir tous les commentaires (optionnel)
router.get('/', commentController.getAll);

// Voir les commentaires d’un article
router.get('/article/:articleId', commentController.getByArticleId);

// Supprimer un commentaire
router.delete('/:id',auth, commentController.delete);

module.exports = router;