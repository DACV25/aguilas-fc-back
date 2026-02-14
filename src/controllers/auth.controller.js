const db = require('../config/db');
const { generateToken } = require('../utils/jwt');
// Nota: En un proyecto real, aquí usarías 'bcrypt' para comparar contraseñas encriptadas

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Buscamos al usuario en la tabla que creaste
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    const user = rows[0];

    // 2. ¿Existe el usuario? ¿La contraseña coincide?
    // (Por ahora comparamos texto plano, pero luego deberás usar bcrypt)
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // 3. Si todo está bien, generamos el Token
    const token = generateToken(user);

    // 4. Respondemos con el token y los datos básicos
    res.json({
      token,
      user: { id: user.id, name: user.name, role: user.role }
    });

  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};