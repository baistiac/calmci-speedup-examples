// Stand-in typecheck: syntax-checks every src/*.js with node --check.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'src');
for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.js'))) {
  execFileSync(process.execPath, ['--check', path.join(dir, f)], { stdio: 'inherit' });
}
console.log('syntax ok');
