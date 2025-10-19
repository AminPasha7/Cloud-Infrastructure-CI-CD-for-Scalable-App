export {};
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV?: 'development' | 'test' | 'production';
      PORT?: string;
      CORS_ALLOWLIST?: string;
      RATE_LIMIT_WINDOW_MS?: string;
      RATE_LIMIT_MAX?: string;
      OTEL_ENABLED?: string;
    }
  }
}
