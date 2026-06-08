import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { env } from '../utils/env';
import * as schema from '@shared/index';

const client = postgres(
  env.NODE_ENV === 'dev' ? env.DATABASE_URL_DEV : env.DATABASE_URL_PROD,
  { prepare: false }
);
export const db = drizzle(client, { schema });
