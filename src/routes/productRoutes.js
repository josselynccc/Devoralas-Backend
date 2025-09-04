const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/products - Obtener todos los productos
router.get('/', productController.getAll);

// GET /api/products/:id - Obtener un producto por ID
router.get('/:id', productController.getById);

// POST /api/products - Crear un nuevo producto
router.post('/', productController.create);

// POST /api/products/recipe - Crear un nuevo producto con receta
router.post('/recipe', productController.createProductRecipe);

// PUT /api/products/:id - Actualizar un producto
router.put('/:id', productController.update);

// DELETE /api/products/:id - Eliminar un producto
router.delete('/:id', productController.delete);

module.exports = router;