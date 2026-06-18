import z from 'zod';
import { materialSelectSchema } from '../../db/schema/materials';

const baseInventoryFields = z.object({
  inventoryId: z.number(),
  quantity: z.number().default(1),
  isActive: z.boolean(),
});

export const materialInventorySchema = baseInventoryFields
  .merge(materialSelectSchema)
  .extend({
    category: z.literal('material'),
  });

//TODO baseItemInventorySchema

export const singleInventoryItemSchema = z.discriminatedUnion('category', [
  materialInventorySchema,
  //baseItemInventorySchema
]);

export const inventoryResponseSchema = z.array(singleInventoryItemSchema);

export type MaterialInventoryType = z.infer<typeof materialInventorySchema>;
//baseItemType

export type AnyInventoryItemType = z.infer<typeof singleInventoryItemSchema>;
