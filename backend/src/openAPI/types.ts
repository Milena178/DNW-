import z from 'zod';

export const openApiErrorResponseSchema = z.object({ error: z.string() });
