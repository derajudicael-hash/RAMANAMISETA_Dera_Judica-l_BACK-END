exports.validateArticle = (req, res, next) => {
  const { titre, auteur, contenu } = req.body;

  if (!titre || !auteur || !contenu) {
    return res.status(400).json({
      error: "Tous les champs sont obligatoires"
    });
  }

  next();
};