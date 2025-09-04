'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. INSERTAR INGREDIENTES
    await queryInterface.bulkInsert('ingredients', [
      { ingredient_id: 1, name: 'Pan hamburguesa', unit: 'unidades', current_stock: 100, min_stock: 20, created_at: new Date(), updated_at: new Date() },
      { ingredient_id: 2, name: 'Carne de vacuno', unit: 'kg', current_stock: 50, min_stock: 10, created_at: new Date(), updated_at: new Date() },
      { ingredient_id: 3, name: 'Queso cheddar', unit: 'kg', current_stock: 30, min_stock: 5, created_at: new Date(), updated_at: new Date() },
      { ingredient_id: 4, name: 'Lechuga', unit: 'unidades', current_stock: 40, min_stock: 8, created_at: new Date(), updated_at: new Date() },
      { ingredient_id: 5, name: 'Tomate', unit: 'kg', current_stock: 25, min_stock: 5, created_at: new Date(), updated_at: new Date() },
      { ingredient_id: 6, name: 'Cebolla', unit: 'kg', current_stock: 20, min_stock: 4, created_at: new Date(), updated_at: new Date() },
      { ingredient_id: 7, name: 'Tocino', unit: 'kg', current_stock: 15, min_stock: 3, created_at: new Date(), updated_at: new Date() },
      { ingredient_id: 8, name: 'Huevo', unit: 'unidades', current_stock: 60, min_stock: 12, created_at: new Date(), updated_at: new Date() },
      { ingredient_id: 9, name: 'Papas fritas', unit: 'kg', current_stock: 35, min_stock: 7, created_at: new Date(), updated_at: new Date() }
    ], {});

    // 2. INSERTAR PRODUCTOS
    await queryInterface.bulkInsert('products', [
      { product_id: 1, name: 'Hamburguesa Clásica', price: 12.50, img_url: '/img/hamburguesa-clasica.jpg', active: true, created_at: new Date(), updated_at: new Date() },
      { product_id: 2, name: 'Hamburguesa Doble', price: 16.00, img_url: '/img/hamburguesa-doble.jpg', active: true, created_at: new Date(), updated_at: new Date() },
      { product_id: 3, name: 'Hamburguesa a lo pobre', price: 14.00, img_url: '/img/hamburguesa-a-lo-pobre.jpg', active: true, created_at: new Date(), updated_at: new Date() },
      { product_id: 4, name: 'Papas fritas', price: 5.00, img_url: '/img/papas-fritas.jpg', active: true, created_at: new Date(), updated_at: new Date() },
      { product_id: 5, name: 'Bebida', price: 3.50, img_url: '/img/bebida.jpg', active: true, created_at: new Date(), updated_at: new Date() }
    ], {});

    // 3. INSERTAR CREAMS (TABLA NUEVA)
    await queryInterface.bulkInsert('creams', [
      { cream_id: 1, cream_name: 'Salsa tártara', status: 'Active', created_at: new Date(), updated_at: new Date() },
      { cream_id: 2, cream_name: 'Mayonesa', status: 'Active', created_at: new Date(), updated_at: new Date() },
      { cream_id: 3, cream_name: 'Kétchup', status: 'Active', created_at: new Date(), updated_at: new Date() },
      { cream_id: 4, cream_name: 'Mostaza', status: 'Active', created_at: new Date(), updated_at: new Date() }
    ], {});

    // 4. INSERTAR RECETAS
    await queryInterface.bulkInsert('recipes', [
      // Hamburguesa Clásica
      { recipe_id: 1, product_id: 1, ingredient_id: 1, quantity: 2, created_at: new Date(), updated_at: new Date() },
      { recipe_id: 2, product_id: 1, ingredient_id: 2, quantity: 0.2, created_at: new Date(), updated_at: new Date() },
      { recipe_id: 3, product_id: 1, ingredient_id: 3, quantity: 0.05, created_at: new Date(), updated_at: new Date() },
      { recipe_id: 4, product_id: 1, ingredient_id: 4, quantity: 0.1, created_at: new Date(), updated_at: new Date() },
      { recipe_id: 5, product_id: 1, ingredient_id: 5, quantity: 0.05, created_at: new Date(), updated_at: new Date() },
      
      // Papas fritas
      { recipe_id: 6, product_id: 4, ingredient_id: 9, quantity: 0.15, created_at: new Date(), updated_at: new Date() }
    ], {});

    // 5. INSERTAR ÓRDENES (CON CAMPOS NUEVOS)
    await queryInterface.bulkInsert('orders', [
      { 
        order_id: 1,
        session_id: 'device_abc123_session1',
        order_type: 'para comer aqui', 
        customer_name: 'Juan Pérez', 
        customer_phone: 987654321,
        delivery_address: null,
        date_time: new Date(), 
        status: 'pendiente', 
        payment_method: 'efectivo', 
        total_amount: 25.50, 
        created_at: new Date(), 
        updated_at: new Date() 
      },
      { 
        order_id: 2, 
        session_id: 'device_xyz789_session2', 
        order_type: 'para llevar', 
        customer_name: 'María García', 
        customer_phone: 912345678,
        delivery_address: 'Av. Siempre Viva 742',
        date_time: new Date(), 
        status: 'suspendido', 
        payment_method: 'yape', 
        total_amount: 32.00, 
        created_at: new Date(), 
        updated_at: new Date() 
      }
    ], {});

    // 6. INSERTAR DETALLES DE ÓRDENES
    await queryInterface.bulkInsert('order_details', [
      { order_detail_id: 1, order_id: 1, product_id: 1, quantity: 2, unit_price: 12.50, subtotal: 25.00, special_instructions: 'Sin cebolla', created_at: new Date(), updated_at: new Date() },
      { order_detail_id: 2, order_id: 1, product_id: 5, quantity: 1, unit_price: 3.50, subtotal: 3.50, special_instructions: null, created_at: new Date(), updated_at: new Date() },
      { order_detail_id: 3, order_id: 2, product_id: 2, quantity: 1, unit_price: 16.00, subtotal: 16.00, special_instructions: 'Queso extra', created_at: new Date(), updated_at: new Date() },
      { order_detail_id: 4, order_id: 2, product_id: 4, quantity: 2, unit_price: 5.00, subtotal: 10.00, special_instructions: null, created_at: new Date(), updated_at: new Date() },
      { order_detail_id: 5, order_id: 2, product_id: 5, quantity: 2, unit_price: 3.50, subtotal: 7.00, special_instructions: null, created_at: new Date(), updated_at: new Date() }
    ], {});

    // 7. INSERTAR CREAM_DETAILS
    await queryInterface.bulkInsert('cream_details', [
      { cream_detail_id: 1, order_detail_id: 1, cream_id: 1, created_at: new Date(), updated_at: new Date() },
      { cream_detail_id: 2, order_detail_id: 1, cream_id: 3, created_at: new Date(), updated_at: new Date() },
      { cream_detail_id: 3, order_detail_id: 3, cream_id: 2, created_at: new Date(), updated_at: new Date() }
    ], {});

    // 8. INSERTAR MOVIMIENTOS_STOCK
    await queryInterface.bulkInsert('movements_stock', [
      { movement_id: 1, ingredient_id: 2, order_id: 1, quantity: 0.4, type: 'salida', date_time: new Date(), created_at: new Date(), updated_at: new Date() },
      { movement_id: 2, ingredient_id: 1, order_id: 1, quantity: 4, type: 'salida', date_time: new Date(), created_at: new Date(), updated_at: new Date() },
      { movement_id: 3, ingredient_id: 9, order_id: 2, quantity: 0.3, type: 'salida', date_time: new Date(), created_at: new Date(), updated_at: new Date() }
    ], {});

    // 9. INSERTAR BLOCKED_STOCK
    await queryInterface.bulkInsert('blocked_stock', [
      { blocked_id: 1, ingredient_id: 2, order_id: 2, quantity: 0.2, block_date: new Date(), expiration_date: new Date(Date.now() + 2 * 60 * 60 * 1000), status: 'confirmado', created_at: new Date(), updated_at: new Date() },
      { blocked_id: 2, ingredient_id: 1, order_id: 2, quantity: 2, block_date: new Date(), expiration_date: new Date(Date.now() + 2 * 60 * 60 * 1000), status: 'bloqueado', created_at: new Date(), updated_at: new Date() }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('blocked_stock', null, {});
    await queryInterface.bulkDelete('movements_stock', null, {});
    await queryInterface.bulkDelete('cream_details', null, {});
    await queryInterface.bulkDelete('order_details', null, {});
    await queryInterface.bulkDelete('orders', null, {});
    await queryInterface.bulkDelete('recipes', null, {});
    await queryInterface.bulkDelete('creams', null, {});
    await queryInterface.bulkDelete('products', null, {});
    await queryInterface.bulkDelete('ingredients', null, {});
  }
};