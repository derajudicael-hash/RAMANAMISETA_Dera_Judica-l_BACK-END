const express = require("express");
const cors = require("cors");

const app = express();

// 🔹 Middlewares globaux
app.use(cors());
app.use(express.json());

// 🔹 Logger (doit être AVANT les routes)
const logger = require('./middleware/logger.middleware');
app.use(logger);

// 🔹 Préfixe global API
const API_PREFIX = "/dera/dera1";

// 🔹 Import des routes
const articleRoutes = require("./routes/article.routes");
const categoryRoutes = require('./routes/category.routes');
const commentRoutes = require('./routes/comment.routes');
const authRoutes = require('./routes/auth.routes');

// 🔹 Routes principales
app.use(`${API_PREFIX}/articles`, articleRoutes);
app.use(`${API_PREFIX}/categories`, categoryRoutes);
app.use(`${API_PREFIX}/comments`, commentRoutes);
app.use(`${API_PREFIX}/auth`, authRoutes);

// 🔹 Route test
app.get("/", (req, res) => {
  res.send("API Blog fonctionne 🚀");
});

// 🔹 Middleware gestion erreurs (TOUJOURS EN DERNIER)
const errorHandler = require('./middleware/error.middleware');
app.use(errorHandler);

console.log("articleRoutes:", articleRoutes);
console.log("categoryRoutes:", categoryRoutes);
console.log("commentRoutes:", commentRoutes);
console.log("authRoutes:", authRoutes);

module.exports = app;