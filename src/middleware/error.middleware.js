// Ce middleware sert à gérer toutes les erreurs au même endroit
const errorHandler = (err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Erreur serveur"
  });
};

module.exports = errorHandler;