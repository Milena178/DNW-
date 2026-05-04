# Database Seeding

This directory contains the database seeding script for consistent test data across all developers.

## Usage

To seed the database with test data, run:

```bash
npm run db:seed
```

This will:
1. Clear all existing data (in reverse order of foreign key dependencies)
2. Insert fresh test data into all tables
3. Exit with status 0 on success or 1 on failure

## How to Add New Seeds

When adding a new table to the database:

1. **Create a seed function** in `seed.ts`:
```typescript
const seedNewTable = async () => {
  console.log('🌱 Seeding new table...');
  
  const data = [
    { /* your data */ },
  ];

  const inserted = await db.insert(newTable).values(data).returning();
  console.log(`✓ Inserted ${inserted.length} records`);
  return inserted;
};
```

2. **Update the `clearDatabase` function** to include your table (delete in reverse order of foreign keys):
```typescript
const clearDatabase = async () => {
  console.log('🗑️  Clearing existing data...');
  // Delete in reverse order of foreign key dependencies
  await db.delete(dependentTable);
  await db.delete(newTable);
  console.log('✓ Database cleared');
};
```

3. **Call the seed function in the `seed` function**:
```typescript
const campaignsData = await seedCampaigns();
const newTableData = await seedNewTable();
await seedCharactersToCampaigns(campaignsData, charactersData);
```

## Best Practices

- Always use `returning()` to get the inserted records
- Clear the database before seeding to avoid duplicates and conflicts
- Delete tables in reverse order of foreign key dependencies
- Use meaningful names and descriptions for test data
- Log progress with console messages for debugging
