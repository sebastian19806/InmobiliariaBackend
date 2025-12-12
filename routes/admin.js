// routes/admin.js
const express = require('express');
const { Property, User } = require('../models');
const auth = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin');
const router = express.Router();

// Obtener todas las propiedades (admin)
router.get('/properties', auth, isAdmin, async (req, res) => {
  try {
    const properties = await Property.findAll({ include: ['owner'], order: [['createdAt', 'DESC']] });
    res.json(properties);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

// Crear propiedad (admin)
router.post('/properties', auth, isAdmin, async (req, res) => {
  try {
    const property = await Property.create(req.body);
    res.status(201).json(property);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

// Editar propiedad (admin)
router.put('/properties/:id', auth, isAdmin, async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) return res.status(404).json({ message: 'No existe' });
    await property.update(req.body);
    res.json(property);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

// Eliminar propiedad (admin)
router.delete('/properties/:id', auth, isAdmin, async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);
    if (!property) return res.status(404).json({ message: 'No existe' });
    await property.destroy();
    res.json({ message: 'Propiedad eliminada' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

// Obtener todos los usuarios (admin)
router.get('/users', auth, isAdmin, async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ['id','name','email','role','createdAt'] });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

// Cambiar rol usuario (admin)
router.put('/users/:id/role', auth, isAdmin, async (req, res) => {
  try {
    const { role } = req.body;
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    user.role = role;
    await user.save();
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

module.exports = router;
