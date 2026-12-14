const { isLeapYear } = require('../src/dates');

test('leap years', () => {
  expect(isLeapYear(2024)).toBe(true);
  expect(isLeapYear(1900)).toBe(false);
});
