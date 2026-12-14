// Stand-in linter: fails on 'debugger' statements or tab characters in src/*.js.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'src');
let bad = 0;
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.js'))) {
  const text = fs.readFileSync(path.join(dir, f), 'utf8');
  if (/\bdebugger\b/.test(text) || text.includes('\t')) {
    console.error('lint: problem in ' + f);
    bad++;
  }
}
if (bad) process.exit(1);
console.log('lint ok');
