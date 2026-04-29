import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { env } from '../utils/env';

const client = postgres(
  env.NODE_ENV === 'dev' ? env.DATABASE_URL_DEV : env.DATABASE_URL_PROD
);
export const db = drizzle({ client });
