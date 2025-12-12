// routes/favorites.js
const express = require('express');
const { Favorite, Property } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();

// GET /favorites -> lista de propiedades favoritas del usuario
router.get('/', auth, async (req, res) => {
  try {
    const favs = await Favorite.findAll({
      where: { UserId: req.userId },
      include: [{ model: Property }]
    });
    const properties = favs.map(f => f.Property);
    res.json(properties);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

// POST /favorites/:propertyId -> agregar
router.post('/:propertyId', auth, async (req, res) => {
  try {
    const propertyId = req.params.propertyId;
    // avoid duplicates
    const exists = await Favorite.findOne({ where: { UserId: req.userId, PropertyId: propertyId } });
    if (exists) return res.status(400).json({ message: 'Ya está en favoritos' });

    const fav = await Favorite.create({ UserId: req.userId, PropertyId: propertyId });
    res.status(201).json(fav);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

// DELETE /favorites/:propertyId -> quitar
router.delete('/:propertyId', auth, async (req, res) => {
  try {
    const propertyId = req.params.propertyId;
    const fav = await Favorite.findOne({ where: { UserId: req.userId, PropertyId: propertyId } });
    if (!fav) return res.status(404).json({ message: 'No existe favorito' });
    await fav.destroy();
    res.json({ message: 'Eliminado de favoritos' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en servidor' });
  }
});

module.exports = router;
