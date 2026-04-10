const express = require('express');
const router = express.Router();

// On n'importe que le contrôleur ici, jamais db ni model directement
const categoryController = require('../controllers/category.controller');
const auth = require('../middleware/auth.middleware');

// Routes pour les catégories
router.get('/', categoryController.getAll);        // Voir toutes les catégories
router.post('/',auth, categoryController.create);      // Créer une catégorie
router.delete('/:id',auth, categoryController.delete); // Supprimer une catégorie par ID

module.exports = router;