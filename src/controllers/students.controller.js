const db = require('../config/db');

exports.getAll = async (req, res) => {
  const [rows] = await db.query(`
    SELECT s.*, c.name category
    FROM students s
    JOIN categories c ON s.category_id = c.id
  `);

  res.json(rows);
};

exports.create = async (req, res) => {
  const { full_name, document_number, category_id } = req.body;

  await db.query(
    `INSERT INTO students(full_name, document_number, category_id)
     VALUES (?, ?, ?)`,
    [full_name, document_number, category_id]
  );

  res.json({ message: 'created' });
};
