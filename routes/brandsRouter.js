const express = require('express');

const router = express.Router();
const services = new (require('../services/brandsServices'))();

// obtener todas las marcas
router.get('/', (req, res) => {
  const brands = services.getAll();
  res.json(brands);
});

// obtener marca por id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const brand = services.getById(id);
  res.json(brand);
});

// crear marca
router.post('/', (req, res) => {
  const body = req.body;
  const newBrand = services.create(body);
  res.status(201).json(newBrand);
});

// actualizar marca
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const body = req.body;
  const updatedBrand = services.update(id, body);
  res.json(updatedBrand);
});

// eliminar marca
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const response = services.delete(id);
  res.json(response);
});

module.exports = router;