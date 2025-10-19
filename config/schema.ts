import { z } from 'zod';

export const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().regex(/^[0-9]+$/).default('3000'),
  CORS_ALLOWLIST: z.string().default('http://localhost:3000'),
  RATE_LIMIT_WINDOW_MS: z.string().default('60000'),
  RATE_LIMIT_MAX: z.string().default('100'),
  OTEL_ENABLED: z.string().default('false')
});

export type Env = z.infer<typeof EnvSchema>;
