import { ExampleService } from '../../src/services/ExampleService';

test('adds numbers safely', () => {
  const svc = new ExampleService();
  expect(svc.add(2, 3)).toBe(5);
});
