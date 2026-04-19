const express = require('express');

const router = express.Router();
const services = new (require('../services/inventoryMovementsServices'))();

router.get('/', (req, res) => {
  res.json(services.getAll());
});

router.get('/product/:productId', (req, res) => {
  res.json(services.getByProduct(req.params.productId));
});

router.get('/:id', (req, res) => {
  res.json(services.getById(req.params.id));
});

router.post('/', (req, res) => {
  res.status(201).json(services.create(req.body));
});

router.patch('/:id', (req, res) => {
  res.json(services.update(req.params.id, req.body));
});

router.delete('/:id', (req, res) => {
  res.json(services.delete(req.params.id));
});

module.exports = router;