import dotenv from 'dotenv';
import z from 'zod';

dotenv.config();
const envSchema = z.object({
  NODE_ENV: z
    .enum(['dev', 'prod', 'test', 'development', 'production'])
    .transform(val => {
      if (val === 'development') return 'dev';
      if (val === 'production') return 'prod';
      return val;
    }),
  HOST: z.string().min(1).default('localhost'),
  PORT: z.coerce.number().int().positive().default(3000),
  CORS_ORIGIN: z.url().default('http://localhost:3001'),

  DATABASE_URL_DEV: z.string().startsWith('postgresql://').min(1),
  DATABASE_URL_PROD: z.string().startsWith('postgresql://').min(1),

  SUPABASE_URL: z.url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),

  BETTER_AUTH_SECRET: z.string().min(1),
  BETTER_AUTH_URL: z.url(),

  LOG_LEVEL: z.enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal']).default('info'),
});

const parseEnv = envSchema.safeParse(process.env);
if (!parseEnv.success) {
  console.error(
    'Environment variable validation failed:',
    z.treeifyError(parseEnv.error)
  );
  process.exit(1);
}

export const env = {
  ...parseEnv.data,
  isDev: parseEnv.data.NODE_ENV === 'dev',
  isProd: parseEnv.data.NODE_ENV === 'prod',
};
