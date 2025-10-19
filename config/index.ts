import * as fs from 'node:fs';
import * as path from 'node:path';
import dotenv from 'dotenv';
import { EnvSchema, type Env } from './schema.js';

const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath)) dotenv.config({ path: envPath });

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}
export const env: Env = parsed.data;
