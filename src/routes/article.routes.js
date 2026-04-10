const express = require("express");
const router = express.Router();

const articleController = require("../controllers/article.controller");
const auth = require('../middleware/auth.middleware');
const { validateArticle } = require('../middleware/validate.middleware');

// 🔹 Route avancée (article + catégorie + commentaires)
router.get('/full/:id', articleController.getFullArticle);

// 🔹 Lire tous les articles
router.get("/", articleController.getAllArticles);

// 🔹 Lire un article
router.get("/:id", articleController.getArticleById);

// 🔹 Créer un article (protégé + validation)
router.post("/", auth, validateArticle, articleController.createArticle);

// 🔹 Modifier un article (protégé + validation)
router.put("/:id", auth, validateArticle, articleController.updateArticle);

// 🔹 Supprimer un article (protégé)
router.delete("/:id", auth, articleController.deleteArticle);

module.exports = router;