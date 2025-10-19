import { startTracing } from './lib/tracing.js';
import { createApp } from './app.js';
import { env } from '../config/index.js';
import { logger } from './lib/logger.js';

if (env.OTEL_ENABLED === 'true') startTracing();

const app = createApp();
const port = parseInt(env.PORT, 10);

app.listen(port, () => {
  logger.info({ port }, 'server started');
});
