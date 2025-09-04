const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const MovementStock = sequelize.define('MovementStock', {
  movement_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  ingredient_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'ingredients',
      key: 'ingredient_id'
    }
  },
  order_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'orders',
      key: 'order_id'
    }
  },
  quantity: {
    type: DataTypes.DECIMAL(10, 2),
    validate: {
      notNull: {
        msg: 'La cantidad es requerida'
      }
    }
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  date_time: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    allowNull: false
  }
}, {
  tableName: 'movements_stock',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = MovementStock;