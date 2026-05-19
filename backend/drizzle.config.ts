import { config } from 'dotenv';
import { defineConfig } from 'drizzle-kit';

config({ path: '.env' });

export default defineConfig({
  schema: '../shared/src/db/schema',
  out: './src/db/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url:
      process.env.NODE_ENV === 'dev'
        ? process.env.DATABASE_URL_DEV!
        : process.env.DATABASE_URL_PROD!,
  },
  entities: {
    roles: {
      provider: 'supabase',
    },
  },
});
