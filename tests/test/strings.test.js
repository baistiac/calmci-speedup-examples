const { wordCount, capitalize } = require('../src/strings');

test('wordCount', () => expect(wordCount('a b  c')).toBe(3));
test('capitalize', () => expect(capitalize('abc')).toBe('Abc'));
