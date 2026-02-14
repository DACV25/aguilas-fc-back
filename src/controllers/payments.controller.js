const db = require('../config/db');

exports.create = async (req, res) => {
  const { student_id, amount, month_reference } = req.body;

  try {
    // Calculamos automáticamente la fecha de hoy y la del próximo mes
    const payment_date = new Date();
    const next_payment_date = new Date();
    next_payment_date.setMonth(next_payment_date.getMonth() + 1);

    await db.query(
      `INSERT INTO payments (student_id, amount, payment_date, next_payment_date, month_reference) 
       VALUES (?, ?, ?, ?, ?)`,
      [student_id, amount, payment_date, next_payment_date, month_reference]
    );

    res.json({ message: 'Pago registrado con éxito 💰' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al registrar pago' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        COUNT(*) as total_payments,
        SUM(amount) as total_revenue,
        AVG(amount) as average_payment
      FROM payments
    `);
    
    res.json({
      title: "Resumen de Caja - Águilas FC",
      stats: rows[0]
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener estadísticas' });
  }
};