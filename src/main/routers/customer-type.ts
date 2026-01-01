import { publicProcedure, router } from "../trpc_conf";
import { CustomerType, MaterialPricing } from "../entities/material";
import { z } from "zod";
import { getSequelize } from "../db/data-source";

export const customerTypeRouter = router({
  // Get list of all customer types
  list: publicProcedure.query(async () => {
    const types = await CustomerType.findAll({
      order: [['name', 'ASC']]
    });
    return types.map(t => t.toJSON());
  }),

  // Update markup percentage for one customer type
  // This will update BOTH:
  // 1. The customer type's default markup
  // 2. ALL existing material prices for this customer type
  updateGlobalMarkup: publicProcedure
    .input(
      z.object({
        id: z.string(),                    // Which customer type to update
        markupPercentage: z.number().min(0) // New markup percentage (e.g., 15.5)
      })
    )
    .mutation(async ({ input }) => {
      // Get database connection
      const sequelize = getSequelize();
      
      // Start a transaction (all-or-nothing operation)
      const transaction = await sequelize.transaction();

      try {
        // STEP 1: Update the customer type's default markup
        // Example: Set "Factory A" default markup to 15%
        await CustomerType.update(
          { defaultMarkup: input.markupPercentage },
          { 
            where: { id: input.id },
            transaction: transaction 
          }
        );

        // STEP 2: Update ALL materials' pricing for this customer type
        // Example: Change ALL materials' markup for "Factory A" to 15%
        // This could update hundreds of records!
        await MaterialPricing.update(
          { markupPercentage: input.markupPercentage },
          { 
            where: { customerTypeId: input.id },
            transaction: transaction
          }
        );

        // Both updates succeeded - save changes to database
        await transaction.commit();
        
        return { success: true };
        
      } catch (error) {
        // Something went wrong - undo BOTH updates
        await transaction.rollback();
        
        throw error;
      }
    })
});