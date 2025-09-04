const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Order = sequelize.define('Order', {
  order_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  order_type: {
    type: DataTypes.ENUM('para comer aqui', 'para llevar', 'delivery'),
    allowNull: false
  },
  customer_name: {
    type: DataTypes.STRING,
    validate: {
      isNull: {
        msg: 'El nombre de cliente es requerido'
      }
    }
  },
  customer_phone: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  delivery_address: {
    type: DataTypes.STRING,
    allowNull: true
  },
  date_time: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  status: {
    type: DataTypes.ENUM('temporal','pendiente', 'completado', 'expirado','suspendido'),
    allowNull: false,
    defaultValue: 'pendiente'
  },
  payment_method: {
    type: DataTypes.ENUM('efectivo', 'yape'),
    allowNull: false
  },
  total_amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  session_id:{
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'orders',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Order;