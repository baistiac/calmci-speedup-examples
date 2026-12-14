function sum(xs) {
  return xs.reduce((a, b) => a + b, 0);
}

function unique(xs) {
  return [...new Set(xs)];
}

module.exports = { sum, unique };

function last(xs) {
  return xs[xs.length - 1];
}

module.exports.last = last;
