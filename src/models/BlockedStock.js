const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const BlockedStock = sequelize.define('BlockedStock', {
  blocked_id: {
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
  block_date: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  expiration_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('bloqueado', 'confirmado', 'vencido', 'liberado'),
    allowNull: false,
    defaultValue: 'bloqueado'
  }
}, {
  tableName: 'blocked_stock',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  hooks: {
    beforeValidate: (blockedStock) => {
      // Establecer fecha de vencimiento (30 minutos después)
      if (!blockedStock.expiration_date) {
        const now = new Date();
        blockedStock.expiration_date = new Date(now.getTime() + 30 * 60000); // 30 minutos
      }
    }
  }
});

module.exports = BlockedStock;