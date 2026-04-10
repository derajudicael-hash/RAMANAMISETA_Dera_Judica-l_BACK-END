const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const SECRET = process.env.JWT_SECRET || 'secretkey';

// 🔹 REGISTER
exports.register = async (req, res) => {
  try {
    const user = await User.create(req.body);

    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET,
      { expiresIn: '1h' }
    );

    res.status(201).json({
      message: "Utilisateur créé",
      user,
      token
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔹 Vérification des champs
    if (!email || !password) {
      return res.status(400).json({ error: "Email et mot de passe requis" });
    }

    const user = await User.findByEmail(email);

    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return res.status(401).json({ error: "Mot de passe incorrect" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: "Connexion réussie",
      token
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};