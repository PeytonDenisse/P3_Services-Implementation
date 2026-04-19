const express = require('express');

const router = express.Router();
const services = new (require('../services/productsServices'))();

// obtener todos
router.get('/', (req, res) => {
  res.json(services.getAll());
});

//  por categoría
router.get('/category/:categoryId', (req, res) => {
  res.json(services.getByCategory(req.params.categoryId));
});

//  por marca
router.get('/brand/:brandId', (req, res) => {
  res.json(services.getByBrand(req.params.brandId));
});

// por id
router.get('/:id', (req, res) => {
  res.json(services.getById(req.params.id));
});

// crear
router.post('/', (req, res) => {
  res.status(201).json(services.create(req.body));
});

// actualizar
router.patch('/:id', (req, res) => {
  res.json(services.update(req.params.id, req.body));
});

// eliminar
router.delete('/:id', (req, res) => {
  res.json(services.delete(req.params.id));
});

module.exports = router;