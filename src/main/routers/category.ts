import { z } from "zod";
import { publicProcedure, router } from "../trpc_conf";
import { Material_Category } from "../entities/material";

export const categoryRouter = router({
    list: publicProcedure.query(async () => {
      const { rows: categories, count: total } = await Material_Category.findAndCountAll();
      return { categories: categories.map(c => c.toJSON()), total };
    }),
    create: publicProcedure
      .input(
        z.object({
          name: z.string().max(200),
          description: z.string().max(300).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        const savedCategory = await Material_Category.create({ ...input });
        return savedCategory.toJSON();
      }),
    
    update: publicProcedure
      .input(
        z.object({
          id: z.string(),
          name: z.string().max(200),
          description: z.string().max(300).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await Material_Category.update(data, { where: { id } });
        return { success: true };
      }),

    delete: publicProcedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ input }) => {
        await Material_Category.destroy({ where: { id: input.id } });
        return { success: true };
      }),
  });
