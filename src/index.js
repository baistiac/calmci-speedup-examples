const { add } = require('./math');
const { wordCount } = require('./strings');

console.log('sum=' + add(2, 3) + ' words=' + wordCount('one two three'));
