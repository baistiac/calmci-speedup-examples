// Stand-in end-to-end test: runs the built entry point and checks its output.
const { execFileSync } = require('child_process');
const path = require('path');
const out = execFileSync(process.execPath, [path.join(__dirname, '..', 'dist', 'index.js')], { encoding: 'utf8' });
if (out.trim() !== 'sum=5 words=3') {
  console.error('unexpected output: ' + out);
  process.exit(1);
}
console.log('e2e ok');
