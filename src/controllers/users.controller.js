const db = require('../config/db');

exports.create = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // Verificamos si el email ya existe (el campo es UNIQUE en tu DB)
    const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'El correo  ya está registrado' });
    }

    await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, password, role || 'coach']
    );

    res.json({ message: 'Usuario creado exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear el usuario' });
  }
};