import { z } from 'zod';
import { PurchaseStatusEnum } from './enum';

// --- Purchase (Weigh & Buy) ---

// Defines a single item bought in a purchase transaction
export const PurchaseItemSchema = z.object({
  materialId: z.uuidv7(),
  weightOrQty: z.number().min(0.001, "Quantity must be greater than zero."),
  unitPrice: z.number().min(0), 
  lineTotal: z.number().min(0),
  conditionGrade: z.string().max(50).nullable(), 
});
export type PurchaseItem = z.infer<typeof PurchaseItemSchema>;

// Defines the main purchase transaction (the receipt)
export const PurchaseSchema = z.object({
  id: z.uuidv7(),
  date: z.iso.datetime(),
  sellerName: z.string().min(1).max(100),
  totalWeight: z.number().min(0), 
  totalAmount: z.number().min(0), 
  status: PurchaseStatusEnum,
  createdByUserId: z.uuidv7(),
  storeId: z.uuidv7(),
  items: z.array(PurchaseItemSchema).min(1, "A purchase must include materials."),
});
export type Purchase = z.infer<typeof PurchaseSchema>;
