const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// GET /api/orders - Obtener todas las ordenes
router.get('/', orderController.getAll);

// GET /api/orders/:id - Obtener un order por ID
router.get('/:id', orderController.getById);

// POST /api/orders - Crear un nuevo order
router.post('/', orderController.create);

// PUT /api/orders/:id - Actualizar un order
router.put('/:id', orderController.update);

// DELETE /api/orders/:id - Eliminar un producto
router.delete('/:id', orderController.delete);

module.exports = router;