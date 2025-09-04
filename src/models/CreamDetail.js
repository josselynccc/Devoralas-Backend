const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const CreamDetail = sequelize.define('CreamDetail', {
  cream_detail_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  order_detail_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'order_details',
      key: 'order_detail_id'
    }
  },
  cream_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'creams',
      key: 'cream_id'
    }
  },
}, {
  tableName: 'cream_details',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = CreamDetail;