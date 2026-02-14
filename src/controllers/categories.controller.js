const db = require('../config/db');

exports.getAll = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM categories');
  res.json(rows);
};

exports.create = async (req, res) => {
  const { name, monthly_price } = req.body;
  try {
    await db.query(
      'INSERT INTO categories (name, monthly_price) VALUES (?, ?)',
      [name, monthly_price]
    );
    res.json({ message: 'Categoría creada con éxito' });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear categoría' });
  }
};