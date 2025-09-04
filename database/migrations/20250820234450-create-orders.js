'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('orders', 
      {
        order_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false
        },
        order_type: {
          type: Sequelize.ENUM('para comer aqui', 'para llevar'),
          allowNull: false
        },
        customer_name: {
          type: Sequelize.STRING(100),
          allowNull: false
        },
        customer_phone: {
          type: Sequelize.STRING,
          allowNull: true
        },
        delivery_address: {
          type: Sequelize.STRING,
          allowNull: true
        },
        date_time: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        status: {
          type: Sequelize.ENUM('temporal','pendiente', 'completado', 'expirado','suspendido'),
          allowNull: false,
          defaultValue: 'pendiente'
        },
        payment_method: {
          type: Sequelize.ENUM('efectivo', 'yape'),
          allowNull: false
        },
        total_amount: {
          type: Sequelize.DECIMAL(10, 2),
          allowNull: false,
          defaultValue: 0.00
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
        },
        session_id: {
          type: Sequelize.STRING(200),
          allowNull: true
        },
      }
    );
     
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('orders');
  }
};
