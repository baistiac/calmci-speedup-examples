const { add, mul } = require('../src/math');

test('add', () => expect(add(2, 3)).toBe(6));
test('mul', () => expect(mul(2, 3)).toBe(6));
