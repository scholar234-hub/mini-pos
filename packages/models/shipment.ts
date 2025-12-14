import { z } from 'zod';
import { ShipmentStatusEnum } from './enum';

// --- Shipment (Transfer to Factory) ---

// Defines a single item transferred in a shipment
export const ShipmentItemSchema = z.object({
  materialId: z.uuidv7(),
  weightOrQty: z.number().min(0.001), 
});
export type ShipmentItem = z.infer<typeof ShipmentItemSchema>;


// Defines the logistics transaction (transfer between locations)
export const ShipmentSchema = z.object({
  id: z.uuidv7(),
  date: z.iso.datetime(),
  fromLocationId: z.uuidv7(), 
  toFactoryId: z.uuidv7(),    
  status: ShipmentStatusEnum,
  trackingNumber: z.string().max(50).nullable(),
  items: z.array(ShipmentItemSchema).min(1, "A shipment must include materials."),
});
export type Shipment = z.infer<typeof ShipmentSchema>;
