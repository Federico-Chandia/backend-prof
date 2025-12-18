const User = require('../models/User');
const Profesional = require('../models/Profesional');
const Reserva = require('../models/Reserva');

// Eliminar usuario
exports.deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Verificar que el usuario existe
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    // No permitir eliminar otros admins
    if (user.rol === 'admin') {
      return res.status(403).json({ message: 'No se puede eliminar un administrador' });
    }

    // Eliminar usuario
    await User.findByIdAndDelete(userId);
    
    // Si es profesional, eliminar también su perfil profesional
    if (user.rol === 'profesional') {
      await Profesional.findOneAndDelete({ usuario: userId });
    }

    res.json({ success: true, message: 'Usuario eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Suspender/Activar usuario
exports.toggleUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    if (user.rol === 'admin') {
      return res.status(403).json({ message: 'No se puede modificar un administrador' });
    }

    user.activo = !user.activo;
    await user.save();

    res.json({ 
      success: true, 
      message: `Usuario ${user.activo ? 'activado' : 'suspendido'} correctamente`,
      user: { ...user.toObject(), password: undefined }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Cambiar rol de usuario
exports.changeUserRole = async (req, res) => {
  try {
    const { userId } = req.params;
    const { rol } = req.body;

    if (!['cliente', 'profesional'].includes(rol)) {
      return res.status(400).json({ message: 'Rol inválido' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    if (user.rol === 'admin') {
      return res.status(403).json({ message: 'No se puede modificar un administrador' });
    }

    user.rol = rol;
    await user.save();

    res.json({ 
      success: true, 
      message: 'Rol actualizado correctamente',
      user: { ...user.toObject(), password: undefined }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener detalles de usuario
exports.getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const user = await User.findById(userId)
      .select('-password')
      .populate('suscripcion');

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    // Si es profesional, obtener datos adicionales
    let profesionalData = null;
    if (user.rol === 'profesional') {
      profesionalData = await Profesional.findOne({ usuario: userId });
    }

    // Obtener estadísticas del usuario
    const reservasCount = await Reserva.countDocuments({
      $or: [{ cliente: userId }, { profesional: userId }]
    });

    res.json({
      success: true,
      user,
      profesionalData,
      stats: { reservasCount }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Buscar usuarios
exports.searchUsers = async (req, res) => {
  try {
    const { query, rol, activo } = req.query;
    
    const filters = {};
    
    if (query) {
      filters.$or = [
        { nombre: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } }
      ];
    }
    
    if (rol) filters.rol = rol;
    if (activo !== undefined) filters.activo = activo === 'true';

    const users = await User.find(filters)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};