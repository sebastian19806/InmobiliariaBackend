const express = require("express");
const router = express.Router();
const { Property } = require("../models");

// Crear propiedad (recibiendo JSON + base64)
router.post("/", async (req, res) => {
  try {
    console.log("BODY RECIBIDO EN BACKEND:");
    console.log({
      title: req.body.title,
      imageLength: req.body.image?.length,
      hasImage: !!req.body.image
    });

    const newProperty = await Property.create({
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      address: req.body.address,
      locality: req.body.locality,
      type: req.body.type,
      status: req.body.status,
      image: req.body.image || null,
    });

    res.json(newProperty);
  } catch (error) {
    console.log("ERROR AL CREAR PROPIEDAD:", error);
    res.status(400).json({ error: error.message });
  }
});


// Obtener todas
router.get("/", async (req, res) => {
  try {
    const props = await Property.findAll();
    res.json(props);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener una por ID
router.get("/:id", async (req, res) => {
  try {
    const prop = await Property.findByPk(req.params.id);
    if (!prop) return res.status(404).json({ error: "Propiedad no encontrada" });

    res.json(prop);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Property.destroy({ where: { id: req.params.id } });

    if (!deleted) return res.status(404).json({ error: "No existe" });

    res.json({ message: "Propiedad eliminada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
