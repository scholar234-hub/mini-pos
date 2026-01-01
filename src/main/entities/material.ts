import { DataTypes, Sequelize } from "sequelize";
import { uuidv7 } from "uuidv7";

export let Material_Category: any;
export let CustomerType: any;
export let Material: any;
export let MaterialPricing: any;

export const initModels = (sequelize: Sequelize) => {
  Material_Category = sequelize.define(
    "Material_Category",
    {
      id: {
        type: DataTypes.TEXT,
        primaryKey: true,
      },
      name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      skuPrefix: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "material_categories",
      hooks: {
        beforeCreate: (instance: any) => {
          if (!instance.id) instance.id = uuidv7();
        },
      },
    },
  );

  CustomerType = sequelize.define(
    "CustomerType",
    {
      id: {
        type: DataTypes.TEXT,
        primaryKey: true,
      },
      name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      defaultMarkup: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0,
      },
    },
    {
      tableName: "customer_types",
      hooks: {
        beforeCreate: (instance: any) => {
          if (!instance.id) instance.id = uuidv7();
        },
      },
    },
  );

  Material = sequelize.define(
    "Material",
    {
      id: {
        type: DataTypes.TEXT,
        primaryKey: true,
      },
      name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      sku: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      unit: {
        type: DataTypes.TEXT,
        allowNull: false,
        defaultValue: 'viss',
      },
      currentStock: {
        type: DataTypes.DECIMAL(12, 1),
        defaultValue: 0,
      },
      basePrice: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      categoryId: {
        type: DataTypes.TEXT,
        allowNull: false,
        references: {
          model: 'material_categories',
          key: 'id'
        }
      },
    },
    {
      tableName: "materials",
      hooks: {
        beforeCreate: (instance: any) => {
          if (!instance.id) instance.id = uuidv7();
        },
      },
      indexes: [
        { fields: ['categoryId'] },
        { fields: ['sku'] }
      ]
    },
  );

  MaterialPricing = sequelize.define(
    "MaterialPricing",
    {
      id: {
        type: DataTypes.TEXT,
        primaryKey: true,
      },
      materialId: {
        type: DataTypes.TEXT,
        allowNull: false,
        references: {
          model: 'materials',
          key: 'id'
        }
      },
      customerTypeId: {
        type: DataTypes.TEXT,
        allowNull: false,
        references: {
          model: 'customer_types',
          key: 'id'
        }
      },
      markupPercentage: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0,
      },
    },
    {
      tableName: "material_pricing",
      hooks: {
        beforeCreate: (instance: any) => {
          if (!instance.id) instance.id = uuidv7();
        },
      },
      indexes: [
        { 
          unique: true,
          fields: ['materialId', 'customerTypeId']
        }
      ]
    },
  );

  // Associations
  Material_Category.hasMany(Material, {
    foreignKey: "categoryId",
    as: "materials",
    onDelete: 'RESTRICT'
  });
  Material.belongsTo(Material_Category, {
    foreignKey: "categoryId",
    as: "category",
  });

  Material.hasMany(MaterialPricing, {
    foreignKey: "materialId",
    as: "pricing",
    onDelete: 'CASCADE'
  });
  MaterialPricing.belongsTo(Material, { 
    foreignKey: "materialId",
    onDelete: 'CASCADE'
  });

  CustomerType.hasMany(MaterialPricing, { 
    foreignKey: "customerTypeId",
    onDelete: 'RESTRICT'
  });
  MaterialPricing.belongsTo(CustomerType, {
    foreignKey: "customerTypeId",
    as: "customerType",
  });
};