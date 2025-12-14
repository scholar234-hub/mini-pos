import { z } from 'zod';
/**
 * Defines the category for grouping materials (e.g., Metal, Plastic, Paper).
 * This is used for high-level reporting on total material acquisition.
 */
export const MaterialCategorySchema = z.object({
  id: z.uuidv7(),
  name: z.string().min(3, "Category name must be at least 3 characters."),
  description: z.string().nullable().optional(),
});
export type MaterialCategory = z.infer<typeof MaterialCategorySchema>;