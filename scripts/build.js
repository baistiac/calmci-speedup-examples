// Stand-in build: copies src/*.js to dist/.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'src');
const dist = path.join(__dirname, '..', 'dist');
fs.mkdirSync(dist, { recursive: true });
for (const f of fs.readdirSync(src).filter((n) => n.endsWith('.js'))) {
  fs.copyFileSync(path.join(src, f), path.join(dist, f));
}
console.log('build ok');
