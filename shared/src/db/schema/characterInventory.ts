import { boolean, integer, pgTable } from 'drizzle-orm/pg-core';
import { characters } from './characters';
import { materials } from './materials';
import { timestamps } from './helpers';
import { relations } from 'drizzle-orm';
import { createSchemaFactory, createUpdateSchema } from 'drizzle-zod';

export const characterInventory = pgTable('character_inventory', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  characterId: integer('character_id')
    .notNull()
    .references(() => characters.id, { onDelete: 'cascade' }),
  materialId: integer('material_id').references(() => materials.id, {
    onDelete: 'cascade',
  }),
  //TODO: mit richtiger Id verknüpfen
  baseItemId: integer('baseItem_id'),
  quantity: integer('quantity').notNull().default(1),
  isActive: boolean('is_active').notNull().default(false),

  ...timestamps,
});

export const characterInventoryRelations = relations(characterInventory, ({ one }) => ({
  character: one(characters, {
    fields: [characterInventory.characterId],
    references: [characters.id],
  }),
  material: one(materials, {
    fields: [characterInventory.materialId],
    references: [materials.id],
  }),
  //TODO: für baseItems
}));

type CharacterInventoryType = {
  id: number;
  characterId: number;
  materialId?: number | null;
  baseItemId?: number | null;
  quantity?: number;
  isActive?: boolean;
  createdAt: Date;
  updatedAt: Date | null;
};

const { createSelectSchema, createInsertSchema } = createSchemaFactory({
  coerce: { date: true },
});

export type CharacterInventorySelectType = CharacterInventoryType;
export const characterInventorySelectSchema = createSelectSchema(characterInventory);

export type CharacterInventoryInsertType = Omit<
  CharacterInventoryType,
  'id' | 'createdAt' | 'updatedAt'
>;
export const characterInventoryInsertSchema = createInsertSchema(characterInventory).omit(
  {
    createdAt: true,
    updatedAt: true,
  }
);

export type CharacterInventoryUpdateType = Partial<CharacterInventoryInsertType>;
export const characterInventoryUpdateSchema = createUpdateSchema(characterInventory)
  .omit({ createdAt: true, updatedAt: true })
  .partial();
