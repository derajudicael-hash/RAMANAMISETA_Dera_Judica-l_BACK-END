const db = require('../config/db');
const bcrypt = require('bcrypt');

const User = {};

// 🔹 Créer utilisateur
User.create = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const [result] = await db.query(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [data.username, data.email, hashedPassword]
  );

  return { id: result.insertId, username: data.username, email: data.email };
};

// 🔹 Trouver par email
User.findByEmail = async (email) => {
  const [rows] = await db.query(
    'SELECT * FROM users WHERE email = ?',
    [email]
  );
  return rows[0];
};

module.exports = User;