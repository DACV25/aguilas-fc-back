module.exports = (role) => {
  return (req, res, next) => {
    // Recuerda que el middleware de auth ya guardó los datos del usuario en req.user
    if (req.user && req.user.role === role) {
      next(); // Si es admin, ¡pasa!
    } else {
      res.status(403).json({ message: 'Acceso denegado: Se requieren permisos de Administrador' });
    }
  };
};