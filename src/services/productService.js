const Product = require('../models/Product');
const sequelize = require('../config/sequelize');
const productService = {
  async getAllProducts() {
    try {
      return await Product.findAll();
    } catch (error) {
      throw new Error('Error al obtener productos');
    }
  },

  async getProductById(id) {
    try {
      const product = await Product.findByPk(id);
      if (!product) throw new Error('Producto no encontrado');
      return product;
    } catch (error) {
      throw error;
    }
  },

  async createProduct(productData) {
    try {
      return await Product.create(productData);
    } catch (error) {
      throw new Error('Error al crear producto');
    }
  },

  async createProductandRecipe(productData) {
    try {
      const { name, price, img_url, active, recipe } = productData;
      
      if (!name || !price || !recipe) {
        throw new Error('Nombre, precio y receta son requeridos');
      }

      const results = await sequelize.query(
        'CALL sp_create_product_recipe(:name, :price, :img_url, :active, :recipe)',
        {
          replacements: {
            name,
            price: parseFloat(price),
            img_url: img_url || null,
            active: active !== undefined ? Boolean(active) : true,
            recipe: JSON.stringify(recipe)
          },
          raw: true
        }
      );

      if (!results || results.length === 0) {
        throw new Error("El procedimiento no devolvió product_id");
      }

      return results[0]
    } catch (error) {
      console.error('Error en createProductandRecipe:', error);
      throw new Error(`Error al crear producto: ${error.message}`);
    }
  },

  async updateProduct(id, productData) {
    try {
      const product = await Product.findByPk(id);
      if (!product) throw new Error('Producto no encontrado');
      
      return await product.update(productData);
    } catch (error) {
      throw error;
    }
  },

  async deleteProduct(id) {
    try {
      const product = await Product.findByPk(id);
      if (!product) throw new Error('Producto no encontrado');
      
      await product.destroy();
      return { message: 'Producto eliminado' };
    } catch (error) {
      throw error;
    }
  }
};

module.exports = productService;