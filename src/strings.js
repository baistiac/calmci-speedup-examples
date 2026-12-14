function wordCount(s) {
  return s.trim() === '' ? 0 : s.trim().split(/\s+/).length;
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

module.exports = { wordCount, capitalize };
