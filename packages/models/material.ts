import { z } from 'zod';
import { MaterialUnitEnum } from './enum';
/**
 * Defines the recyclable product type (the "Material" being bought).
 */
export const MaterialSchema = z.object({
  id: z.uuidv7(),
  name: z.string().min(3, "Material name must be at least 3 characters."),
  sku: z.string().max(20).optional(),
  unit: MaterialUnitEnum, // e.g., 'kg', 'piece'
  // Foreign Key: Links this material to a category for reporting
  categoryId: z.uuidv7(), 
});
export type Material = z.infer<typeof MaterialSchema>;
