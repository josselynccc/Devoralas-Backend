const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Cream = sequelize.define('Cream', {
  cream_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cream_name: {
    type: DataTypes.STRING,
    validate: {
      isNull: {
        msg: 'El nombre es requerido'
      }
    }
  },
  status: {
    type: DataTypes.ENUM('Inactive', 'Active'),
    allowNull: false
  }
}, {
  tableName: 'creams',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Cream;