const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Ingredient = sequelize.define('Ingredient', {
  ingredient_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: {
          msg: 'El nombre del ingrediente es requerido'
      }
    }
  },
  unit: {
    type: DataTypes.ENUM('g', 'kg', 'ml', 'l', 'unidades', 'piezas'),
    validate: {
      notNull: {
        msg: 'La unidad de medida es requerida'
      }
    }
  },
  current_stock: {
    type: DataTypes.INTEGER,
    validate: {
      notNull: {
        msg: 'el stock actual es requerido'
      }
    }
  },
  min_stock: {
    type: DataTypes.INTEGER,
    validate: {
      notNull: {
        msg: 'el stock minimo es requerido'
      }
    }
  }
}, {
  tableName: 'ingredients',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Ingredient;