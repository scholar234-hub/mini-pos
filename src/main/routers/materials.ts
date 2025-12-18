import { z } from "zod";
import { getDataSource } from "../datasource-manager";
import { Material } from "../entities/material";
import { normalizeSearch } from "../../renderer/src/lib/zawGyiUniConveter";
import { publicProcedure, router } from "../trpc_conf";

export const materialsRouter = router({
  list: publicProcedure
    .input(
      z.object({
        pagination: z
          .object({
            offset: z.number().default(0),
            limit: z.number().default(10),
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

      const ds = getDataSource();
      const repo = ds.getRepository(Material);

      let finalMaterials = repo
        .createQueryBuilder("material")
        .leftJoinAndSelect("material.category", "category")
        .leftJoinAndSelect("material.prices", "prices");

      if (searchValue) {
        finalMaterials = finalMaterials.andWhere("material.name LIKE :search", {
          search: `%${searchValue}%`,
        });
      }

      if (input.categoryId) {
        finalMaterials = finalMaterials.andWhere("category.id = :categoryId", {
          categoryId: input.categoryId,
        });
      }

      if (input.sortBy) {
        const { field, order } = input.sortBy;
        if (field === "categoryId") {
          finalMaterials = finalMaterials.orderBy(
            "category.name",
            order.toUpperCase() as "ASC" | "DESC",
          );
        } else {
          finalMaterials = finalMaterials.orderBy(
            `material.${field}`,
            order.toUpperCase() as "ASC" | "DESC",
          );
        }
      }

      const [materials, total] = await finalMaterials
        .skip(offset)
        .take(limit)
        .getManyAndCount();

      return { materials, total };
    }),
  findOne: publicProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .query(async ({ input }) => {
      const ds = getDataSource();
      const repo = ds.getRepository(Material);
      const material = repo
        .createQueryBuilder("material")
        .leftJoinAndSelect("material.category", "category")
        .leftJoinAndSelect("material.prices", "prices")
        .where("material.id =:id", { id: input.id })
        .getOne();

      return material;
    }),
  create: publicProcedure
    .input(
      z.object({
        id: z.uuidv7().optional(),
        name: z.string().min(1),
        unit: z.string().min(1),
        sku: z.string().optional(),
        categoryId: z.string(),
        currentStock: z.number().default(0),
        prices: z
          .array(
            z.object({
              sellerType: z.enum(["INDIVIDUAL", "COLLECTOR", "WHOLESALER"]),
              pricePerUnit: z.number(),
              currency: z.string().default("MMK"),
            }),
          )
          .optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const ds = getDataSource();

      const queryRunner = ds.createQueryRunner();
      await queryRunner.connect();

      await queryRunner.startTransaction();

      try {
        const material = queryRunner.manager.create(Material, {
          name: input.name,
          unit: input.unit,
          sku: input.sku,
          category: { id: input.categoryId },
          currentStock: input.currentStock,
          prices: input.prices?.map((p) => ({
            ...p,
            currency: p.currency ?? "MMK",
          })),
        });

        const savedMaterial = await queryRunner.manager.save(material);
        await queryRunner.commitTransaction();
        return savedMaterial;
      } catch (err) {
        // 5. Rollback on any failure
        await queryRunner.rollbackTransaction();
        throw err; // Re-throw to let tRPC handle the error response
      } finally {
        // 6. ALWAYS release the runner to return the connection to the pool
        await queryRunner.release();
      }
    }),
  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).optional(),
        unit: z.string().min(1).optional(),
        sku: z.string().optional(),
        categoryId: z.uuidv7().optional(),
        currentStock: z.number().optional(),
        prices: z
          .array(
            z.object({
              sellerType: z.enum(["INDIVIDUAL", "COLLECTOR", "WHOLESALER"]),
              pricePerUnit: z.number(),
              currency: z.string().default("MMK"),
            }),
          )
          .optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const ds = getDataSource();
      const queryRunner = ds.createQueryRunner();
      await queryRunner.connect();
      await queryRunner.startTransaction();

      try {
        const { id, categoryId, prices, ...updateData } = input;

        const materialToUpdate = await queryRunner.manager.findOne(Material, {
          where: { id },
          relations: { prices: true },
        });

        if (!materialToUpdate) {
          throw new Error(`Material with id ${id} not found`);
        }

        if (categoryId) {
          materialToUpdate.category = { id: categoryId } as any;
        }

        Object.assign(materialToUpdate, updateData);

        if (prices) {
          // Map existing prices by sellerType for easy update
          const existingPricesMap = new Map(
            materialToUpdate.prices.map((p) => [p.sellerType, p]),
          );

          // Iterate over input prices, update existing or create new
          for (const p of prices) {
            const existing = existingPricesMap.get(p.sellerType);
            if (existing) {
              existing.pricePerUnit = p.pricePerUnit;
              existing.currency = p.currency;
            } else {
              const newPrice = queryRunner.manager.create("DailyPrice", {
                sellerType: p.sellerType,
                pricePerUnit: p.pricePerUnit,
                currency: p.currency,
              });
              materialToUpdate.prices.push(newPrice as any);
            }
          }
        }

        const savedMaterial = await queryRunner.manager.save(materialToUpdate);
        await queryRunner.commitTransaction();
        return savedMaterial;
      } catch (err) {
        await queryRunner.rollbackTransaction();
        throw err;
      } finally {
        await queryRunner.release();
      }
    }),
  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      const ds = getDataSource();
      const repo = ds.getRepository(Material);
      await repo.delete(input.id);
      return { id: input.id };
    }),
  deleteMany: publicProcedure
    .input(z.object({ ids: z.array(z.string()) }))
    .mutation(async ({ input }) => {
      const ds = getDataSource();
      const repo = ds.getRepository(Material);
      await repo.delete(input.ids);
      return { ids: input.ids };
    }),
});
