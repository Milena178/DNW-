import { db } from './index';
import postgres from 'postgres';
import { env } from '../utils/env';

const dropAllTables = async () => {
  try {
    console.log('🗑️  Dropping all tables...');

    const client = postgres(
      env.NODE_ENV === 'dev' ? env.DATABASE_URL_DEV : env.DATABASE_URL_PROD,
      { prepare: false }
    );

    // Drop all tables with CASCADE to handle foreign keys
    await client`
      DO $$ DECLARE
        r RECORD;
      BEGIN
        FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') LOOP
          EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE';
          RAISE NOTICE 'Dropped table: %', r.tablename;
        END LOOP;
      END $$;
    `;

    console.log('✅ All tables dropped successfully!');
    await client.end();
  } catch (err) {
    console.error('❌ Error dropping tables:', err);
    process.exit(1);
  }
};

dropAllTables();
