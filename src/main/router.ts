import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { getDataSource } from ".";
import { Material } from "./entities/material";
import { Material_Category } from "./entities/material_category";
import { normalizeSearch } from "../renderer/src/lib/zawGyiUniConveter";

const t = initTRPC.create();

export const router = t.router({
  materials: t.router({
    list: t.procedure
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
          sortBy : z.object({
            field: z.string(),
            order: z.enum(['asc', 'desc'])
          }).optional() 
        }),
      )
      .query(async ({ input }) => {
        const { offset = 0, limit = 10 } = input.pagination || {};
        const searchValue = normalizeSearch(input.search || "");

        const ds = getDataSource();
        const repo = ds.getRepository(Material);

        let finalMaterials = repo
          .createQueryBuilder("material")
          .leftJoinAndSelect("material.category", "category");

        if (searchValue) {
          finalMaterials = finalMaterials.andWhere(
            "material.name LIKE :search",
            {
              search: `%${searchValue}%`,
            },
          );
        }

        if (input.categoryId) {
          finalMaterials = finalMaterials.andWhere(
            "category.id = :categoryId",
            {
              categoryId: input.categoryId,
            },
          );
        }

        if(input.sortBy){
          const { field, order } = input.sortBy;
          if (field === 'categoryId') {
            finalMaterials = finalMaterials.orderBy('category.name', order.toUpperCase() as "ASC" | "DESC");
          } else {
            finalMaterials = finalMaterials.orderBy(`material.${field}`, order.toUpperCase() as "ASC" | "DESC");
          }
        }

        const [materials, total] = await finalMaterials
          .skip(offset)
          .take(limit)
          .getManyAndCount();

        return { materials, total };
      }),
    findOne: t.procedure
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
          .where("material.id =:id", { id: input.id })
          .getOne();

        return material;
      }),
    create: t.procedure
      .input(
        z.object({
          id: z.uuidv7().optional(),
          name: z.string().min(1),
          unit: z.string().min(1),
          sku: z.string().optional(),
          categoryId: z.uuidv7(),
          price: z.number().default(0),
          currency: z.string().default("MMK"),
        }),
      )
      .mutation(async ({ input }) => {
        console.log("CREATE INPUT:", input);

        const ds = getDataSource();
        const repo = ds.getRepository(Material);
        const newMeterial = repo.create({
          ...input,
          category: { id: input.categoryId },
        });
        const savedMaterial = await repo.save(newMeterial);
        return savedMaterial;
      }),
    update: t.procedure
      .input(
        z.object({
          id: z.string(),
          name: z.string().min(1).optional(),
          unit: z.string().min(1).optional(),
          sku: z.string().optional(),
          categoryId: z.uuidv7().optional(),
          price: z.number().optional(),
          currency: z.string().optional(),
        }),
      )
      .mutation(async ({ input }) => {
        const ds = getDataSource();
        const repo = ds.getRepository(Material);
        const { id, categoryId, ...updateData } = input;
        
        const materialToUpdate = await repo.findOneBy({ id });
        if (!materialToUpdate) {
            throw new Error(`Material with id ${id} not found`);
        }

        if (categoryId) {
            materialToUpdate.category = { id: categoryId } as any;
        }
        
        Object.assign(materialToUpdate, updateData);

        return await repo.save(materialToUpdate);
      }),
    delete: t.procedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ input }) => {
        const ds = getDataSource();
        const repo = ds.getRepository(Material);
        await repo.delete(input.id);
        return { id: input.id };
      }),
    deleteMany: t.procedure
      .input(z.object({ ids: z.array(z.string()) }))
      .mutation(async ({ input }) => {
        const ds = getDataSource();
        const repo = ds.getRepository(Material);
        await repo.delete(input.ids);
        return { ids: input.ids };
      }),
  }),
  category: t.router({
    list: t.procedure.query(async () => {
      const ds = getDataSource();
      const repo = ds.getRepository(Material_Category);
      const [categories, total] = await repo.findAndCount();

      return { categories, total };
    }),
    create: t.procedure
      .input(
        z.object({
          name: z.string().max(200),
          description: z.string().max(300).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        const ds = getDataSource();
        const repo = ds.getRepository(Material_Category);
        const newCategory = repo.create({ ...input });
        const savedCategory = await repo.save(newCategory);

        // ✅ FIX 3: Return saved entity
        return savedCategory;
      }),
  }),
});

export type AppRouter = typeof router;
