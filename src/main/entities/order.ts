import { DataTypes, Sequelize } from "sequelize";
import { uuidv7 } from "uuidv7";

export let Order: any;
export let OrderItem: any;

export const initOrderModels = (sequelize: Sequelize) => {
  Order = sequelize.define(
    "Order",
    {
      id: {
        type: DataTypes.TEXT,
        primaryKey: true,
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      subtotal: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      tax: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      total: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      customerName: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      customerAddress: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      customerPhone: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      customerEmail: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('pending', 'completed', 'cancelled'),
        defaultValue: 'completed',
        allowNull: false,
      }
    },
    {
      tableName: "orders",
      hooks: {
        beforeCreate: (instance: any) => {
          if (!instance.id) instance.id = uuidv7();
        },
      },
    },
  );

  OrderItem = sequelize.define(
    "OrderItem",
    {
      id: {
        type: DataTypes.TEXT,
        primaryKey: true,
      },
      orderId: {
        type: DataTypes.TEXT,
        allowNull: false,
        references: {
          model: 'orders',
          key: 'id'
        }
      },
      name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      price: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.DECIMAL(10, 1),
        allowNull: false,
      },
      materialId: {
        type: DataTypes.TEXT,
        allowNull: true,
      }
    },
    {
      tableName: "order_items",
      hooks: {
        beforeCreate: (instance: any) => {
          if (!instance.id) instance.id = uuidv7();
        },
      },
      indexes: [
        { fields: ['orderId'] },
        { fields: ['materialId'] }
      ]
    },
  );

  // Associations
  Order.hasMany(OrderItem, {
    foreignKey: "orderId",
    as: "items",
    onDelete: 'CASCADE'
  });
  OrderItem.belongsTo(Order, { 
    foreignKey: "orderId",
    onDelete: 'CASCADE'
  });
};