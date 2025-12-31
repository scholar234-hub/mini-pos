  import { DataTypes, Sequelize } from "sequelize";
  import { uuidv7 } from "uuidv7";

  // 1. Material_Category
  export let Material_Category: any;

  // 2. CustomerType
  export let CustomerType: any;

  // 3. Material
  export let Material: any;

  // 4. MaterialPricing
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
          type: DataTypes.FLOAT,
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
        },
        currentStock: {
          type: DataTypes.INTEGER,
          defaultValue: 0,
        },
        basePrice: {
          type: DataTypes.FLOAT,
          defaultValue: 0,
        },
        categoryId: {
          type: DataTypes.TEXT,
          allowNull: false,
        },
      },
      {
        tableName: "materials",
        hooks: {
          beforeCreate: (instance: any) => {
            if (!instance.id) instance.id = uuidv7();
          },
        },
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
        },
        customerTypeId: {
          type: DataTypes.TEXT,
          allowNull: false,
        },
        markupPercentage: {
          type: DataTypes.FLOAT,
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
      },
    );

    // Associations
    Material_Category.hasMany(Material, {
      foreignKey: "categoryId",
      as: "materials",
    });
    Material.belongsTo(Material_Category, {
      foreignKey: "categoryId",
      as: "category",
    });

    Material.hasMany(MaterialPricing, {
      foreignKey: "materialId",
      as: "pricing",
    });
    MaterialPricing.belongsTo(Material, { foreignKey: "materialId" });

    CustomerType.hasMany(MaterialPricing, { foreignKey: "customerTypeId" });
    MaterialPricing.belongsTo(CustomerType, {
      foreignKey: "customerTypeId",
      as: "customerType",
    });
  };
