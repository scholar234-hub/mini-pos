import { z } from "zod";
import { getDataSource } from "../datasource-manager";
import { publicProcedure, router } from "../trpc_conf";
import { Material_Category } from "../entities/material";

export const categoryRouter = router({
    list: publicProcedure.query(async () => {
      const ds = getDataSource();
      const repo = ds.getRepository(Material_Category);
      const [categories, total] = await repo.findAndCount();

      return { categories, total };
    }),
    create: publicProcedure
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

        return savedCategory;
      }),
  });
