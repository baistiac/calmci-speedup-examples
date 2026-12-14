const { sum, unique } = require('../src/lists');

test('sum', () => expect(sum([1, 2, 3])).toBe(6));
test('unique', () => expect(unique([1, 1, 2])).toEqual([1, 2]));

test('last', () => {
  const { last } = require('../src/lists');
  expect(last([1, 2, 3])).toBe(3);
});
