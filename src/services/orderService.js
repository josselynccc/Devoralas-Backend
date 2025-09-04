const Order = require('../models/Order');
const sequelize = require('../config/sequelize');
const orderService = {
  async getAllOrders() {
    try {
      return await Order.findAll();
    } catch (error) {
      throw new Error('Error al obtener ordenes');
    }
  },

  async getOrderById(id) {
    try {
      const order = await Order.findByPk(id);
      if (!order) throw new Error('Orden no encontrada');
      return order;
    } catch (error) {
      throw error;
    }
  },

  async createOrder(orderData) {
    try {
      return await Order.create(orderData);
    } catch (error) {
      throw new Error('Error al crear Orden');
    }
  },

  async updateOrder(id, orderData) {
    try {
      const order = await Order.findByPk(id);
      if (!order) throw new Error('Orden no encontrada');
      
      return await order.update(orderData);
    } catch (error) {
      throw error;
    }
  },

  async deleteOrder(id, orderData) {
    try {
      const order = await Order.findByPk(id);
      if (!order) throw new Error('Order no encontrado');
      
      return await order.update(orderData);
    } catch (error) {
      throw error;
    }
  }
};

module.exports = orderService;