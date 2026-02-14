require('dotenv').config();
const db = require('./config/db');

const seedAdmin = async () => {
  try {
    // 1. Verificamos si ya existe algún administrador
    const [admins] = await db.query('SELECT * FROM users WHERE role = "admin"');

    if (admins.length > 0) {
      console.log('✅ Ya existe un administrador en la base de datos.');
      process.exit(0); // Cerramos el proceso con éxito
    }

    // 2. Si no hay admin, creamos el "Super Usuario" inicial
    const name = 'Super Admin';
    const email = 'admin@aguilas.com';
    const pass = 'admin123'; // ¡Recuerda cambiarla después!
    const role = 'admin';

    await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, pass, role]
    );

    console.log('Super Usuario creado exitosamente:');
    console.log(`Email: ${email}`);
    console.log(`Pass: ${pass}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error ejecutando el seed:', error);
    process.exit(1); // Cerramos con error
  }
};

seedAdmin();