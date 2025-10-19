import { healthController } from '../../src/controllers/HealthController';

test('health returns ok', () => {
  const json = jest.fn();
  const status = jest.fn(() => ({ json }));
  // @ts-expect-error minimal mock
  healthController({}, { status } as any);
  expect(status).toHaveBeenCalledWith(200);
  expect(json).toHaveBeenCalledWith(expect.objectContaining({ status: 'ok' }));
});
