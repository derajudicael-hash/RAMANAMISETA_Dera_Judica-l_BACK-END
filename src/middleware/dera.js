const deraMiddleware = (req, res, next) => {
    console.log(`[DERA LOG] ${req.method} ${req.originalUrl}`);

    const token = req.headers['x-dera-token'];

    if (!token) {
        return res.status(403).json({ error: "Header DERA manquant" });
    }

    if (token !== "dera1") {
        return res.status(403).json({ error: "Token DERA invalide" });
    }

    next();
};