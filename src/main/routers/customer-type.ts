import { publicProcedure, router } from "../trpc_conf";
import { CustomerType, MaterialPricing } from "../entities/material";
import { z } from "zod";
import { getSequelize } from "../db/data-source";

export const customerTypeRouter = router({
  list: publicProcedure.query(async () => {
    const types = await CustomerType.findAll({
        order: [['name', 'ASC']]
    });
    return types.map(t => t.toJSON());
  }),

  updateGlobalMarkup: publicProcedure
    .input(z.object({
      id: z.string(),
      markupPercentage: z.number().min(0)
    }))
    .mutation(async ({ input }) => {
      const sequelize = getSequelize();
      const t = await sequelize.transaction();

      try {
        // 1. Update the default markup for the customer type
        await CustomerType.update(
          { defaultMarkup: input.markupPercentage },
          { 
            where: { id: input.id },
            transaction: t 
          }
        );

        // 2. Update all existing material pricing for this customer type
        await MaterialPricing.update(
          { markupPercentage: input.markupPercentage },
          { 
            where: { customerTypeId: input.id },
            transaction: t
          }
        );

        await t.commit();
        return { success: true };
      } catch (error) {
        await t.rollback();
        throw error;
      }
    })
});
