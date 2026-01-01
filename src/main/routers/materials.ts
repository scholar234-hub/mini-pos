import { z } from "zod";
import { getSequelize } from "../db/data-source";
import {
  Material,
  MaterialPricing,
  Material_Category,
  CustomerType,
} from "../entities/material";
import { normalizeSearch } from "../../renderer/src/lib/zawGyiUniConveter";
import { publicProcedure, router } from "../trpc_conf";
import { uuidv7 } from "uuidv7";
import { Op, OrderItem } from "sequelize";

// Constants
const DEFAULT_CUSTOMER_TYPE = "INDIVIDUAL";

// Helper function for price calculation
function calculatePrice(basePrice: number, markupPercentage: number): number {
  if (!basePrice || basePrice < 0) return 0;
  if (markupPercentage < 0) markupPercentage = 0;

  return Math.round(basePrice * (1 + markupPercentage / 100));
}

export const materialsRouter = router({
  list: publicProcedure
    .input(
      z.object({
        pagination: z
          .object({
            offset: z.number().min(0).default(0),
            limit: z.number().min(1).max(100).default(10),
          })
          .optional(),
        search: z.string().optional(),
        categoryId: z.string().optional(),
        sortBy: z
          .object({
            field: z.string(),
            order: z.enum(["asc", "desc"]),
          })
          .optional(),
      }),
    )
    .query(async ({ input }) => {
      const { offset = 0, limit = 10 } = input.pagination || {};
      const searchValue = normalizeSearch(input.search || "");

      const whereClause: any = {};

      if (searchValue) {
        whereClause.name = { [Op.like]: `%${searchValue}%` };
      }

      if (input.categoryId) {
        whereClause.categoryId = input.categoryId;
      }

      let order: OrderItem[] = [["createdAt", "DESC"]];

      if (input.sortBy) {
        const { field, order: sortOrder } = input.sortBy;
        if (field === "categoryId") {
          order = [
            [
              { model: Material_Category, as: "category" },
              "name",
              sortOrder.toUpperCase(),
            ],
          ];
        } else {
          order = [[field, sortOrder.toUpperCase()]];
        }
      }

      const { rows: materials, count: total } = await Material.findAndCountAll({
        where: whereClause,
        include: [
          { model: Material_Category, as: "category" },
          {
            model: MaterialPricing,
            as: "pricing",
            include: [{ model: CustomerType, as: "customerType" }],
          },
        ],
        offset,
        limit,
        order,
        distinct: true,
      });

      return {
        materials: materials.map((m) => {
          const material = m.toJSON();
          const prices: Record<string, number> = {};
          const basePrice = material.basePrice || 0;

          // Default price for individual customers
          prices[DEFAULT_CUSTOMER_TYPE] = basePrice;

          // Calculate prices for each customer type
          if (material.pricing && Array.isArray(material.pricing)) {
            material.pricing.forEach((p: any) => {
              if (p.customerType?.name) {
                const markup = p.markupPercentage || 0;
                prices[p.customerType.name] = calculatePrice(basePrice, markup);
              }
            });
          }

          return {
            ...material,
            calculatedPrices: prices,
          };
        }),
        total,
      };
    }),

  // Get a single material by ID with full details
  findOne: publicProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .query(async ({ input }) => {
      const material = await Material.findByPk(input.id, {
        include: [
          { model: Material_Category, as: "category" },
          {
            model: MaterialPricing,
            as: "pricing",
            include: [{ model: CustomerType, as: "customerType" }],
          },
        ],
      });

      return material ? material.toJSON() : null;
    }),

  // Create a new material
  create: publicProcedure
    .input(
      z.object({
        id: z.string().optional(), // Changed from z.uuidv7()
        name: z.string().min(1),
        unit: z.string().min(1),
        sku: z.string().optional(),
        categoryId: z.string(),
        currentStock: z.number().default(0),
        basePrice: z.number().default(0),
        pricing: z
          .array(
            z.object({
              customerTypeId: z.string(),
              markupPercentage: z.number(),
            }),
          )
          .optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const sequelize = getSequelize();
      const t = await sequelize.transaction();

      try {
        const material = await Material.create(
          {
            id: input.id,
            name: input.name,
            unit: input.unit,
            sku: input.sku,
            categoryId: input.categoryId,
            currentStock: input.currentStock,
            basePrice: input.basePrice,
          },
          { transaction: t },
        );

        if (input.pricing && input.pricing.length > 0) {
          const pricingEntries = input.pricing.map((p) => ({
            materialId: material.id,
            customerTypeId: p.customerTypeId,
            markupPercentage: p.markupPercentage,
          }));

          await MaterialPricing.bulkCreate(pricingEntries, { transaction: t });
        }

        await t.commit();
        return material.toJSON();
      } catch (error) {
        await t.rollback();
        throw error;
      }
    }),

  // Bulk create materials (e.g. for import)
  createMany: publicProcedure
    .input(
      z.array(
        z.object({
          id: z.string().optional(), // Changed from z.uuidv7()
          name: z.string().min(1),
          unit: z.string().min(1),
          sku: z.string().optional(),
          categoryId: z.string(),
          currentStock: z.number().default(0),
          basePrice: z.number().default(0),
          pricing: z
            .array(
              z.object({
                customerTypeId: z.string(),
                markupPercentage: z.number(),
              }),
            )
            .optional(),
        }),
      ),
    )
    .mutation(async ({ input }) => {
      const sequelize = getSequelize();
      const t = await sequelize.transaction();

      try {
        // 1. Bulk create materials
        const materialsData = input.map((item) => ({
          id: item.id,
          name: item.name,
          unit: item.unit,
          sku: item.sku,
          categoryId: item.categoryId,
          currentStock: item.currentStock,
          basePrice: item.basePrice,
        }));

        const createdMaterials = await Material.bulkCreate(materialsData, {
          transaction: t,
          validate: true, // Ensure validation runs
          returning: true, // Needed to get generated IDs (Postgres)
        });

        // 2. Prepare pricing data
        const pricingEntries: any[] = [];

        // createdMaterials order matches input order in Sequelize bulkCreate
        createdMaterials.forEach((material, index) => {
          const inputItem = input[index];
          if (inputItem.pricing && inputItem.pricing.length > 0) {
            inputItem.pricing.forEach((p) => {
              pricingEntries.push({
                id: uuidv7(),
                materialId: material.id,
                customerTypeId: p.customerTypeId,
                markupPercentage: p.markupPercentage,
              });
            });
          }
        });

        // 3. Bulk create pricing entries if any
        if (pricingEntries.length > 0) {
          await MaterialPricing.bulkCreate(pricingEntries, { transaction: t });
        }

        await t.commit();
        return createdMaterials.map((m) => m.toJSON());
      } catch (error) {
        await t.rollback();
        throw error;
      }
    }),

  // Update an existing material and its pricing
  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).optional(),
        unit: z.string().min(1).optional(),
        sku: z.string().optional(),
        categoryId: z.string().optional(),
        currentStock: z.number().optional(),
        basePrice: z.number().optional(),
        pricing: z
          .array(
            z.object({
              customerTypeId: z.string(),
              markupPercentage: z.number(),
            }), 
          )
          .optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const sequelize = getSequelize();
      const t = await sequelize.transaction();

      try {
        const { id, pricing, ...updateData } = input;

        const materialToUpdate = await Material.findByPk(id, {
          transaction: t,
        });

        if (!materialToUpdate) {
          throw new Error(`Material with id ${id} not found`);
        }

        // Update basic material fields
        await materialToUpdate.update(updateData, { transaction: t });

        // Update pricing if provided
        if (pricing) {
          // Remove old pricing entries
          await MaterialPricing.destroy({
            where: { materialId: id },
            transaction: t,
          });

          // Insert new pricing entries
          const newPricingEntries = pricing.map((p) => ({
            id: uuidv7(),
            materialId: id,
            customerTypeId: p.customerTypeId,
            markupPercentage: p.markupPercentage,
          }));

          await MaterialPricing.bulkCreate(newPricingEntries, {
            transaction: t,
          });
        }

        await t.commit();
        return materialToUpdate.toJSON();
      } catch (err) {
        await t.rollback();
        throw err;
      }
    }),

  // Delete a single material
  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      // ✅ No transaction needed - CASCADE in schema handles pricing deletion
      await Material.destroy({ where: { id: input.id } });
      return { id: input.id };
    }),

  // Delete multiple materials
  deleteMany: publicProcedure
    .input(z.object({ ids: z.array(z.string()) }))
    .mutation(async ({ input }) => {
      // ✅ No transaction needed - single destroy operation
      await Material.destroy({ where: { id: input.ids } });
      return { ids: input.ids };
    }),
});