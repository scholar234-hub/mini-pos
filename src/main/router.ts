import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { getDataSource } from ".";
import { Material } from "./entities/material";
import { Material_Category } from "./entities/material_category";

const t = initTRPC.create();

export const router = t.router({
  materials: t.router({
    list: t.procedure.query(async () => {
      const ds = getDataSource();
      const repo = ds.getRepository(Material);
      const [materials, total] = await repo
        .createQueryBuilder("material")
        .leftJoinAndSelect("material.category", "category")
        .getManyAndCount();
      return { materials, total };
    }),
    create: t.procedure
      .input(
        z.object({
          id: z.uuidv7().optional(),
          name: z.string().min(1),
          unit: z.string().min(1),
          sku: z.string().optional(),
          categoryId: z.uuidv7(),
        }),
      )
      .mutation(async ({ input }) => {
        console.log('CREATE INPUT:', input);

        const ds = getDataSource();
        const repo = ds.getRepository(Material);
        const newMeterial = repo.create({
          ...input,
          category : { id : input.categoryId}
        });
        const savedMaterial = await repo.save(newMeterial);
        return savedMaterial;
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
