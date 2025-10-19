import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  collectCoverageFrom: ['src/**/*.ts', '!src/lib/tracing.ts'],
  coverageThreshold: { global: { branches: 85, functions: 85, lines: 85, statements: 85 } }
};
export default config;
