// Runs before every build: stamps a unique version into both service workers and public/build.json.
import fs from 'fs';
const id = Date.now().toString(36);
fs.writeFileSync('public/build.json', JSON.stringify({ id }));
for (const f of ['public/sw.js', 'public/pos-sw.js']) {
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/const VERSION='[^']*'/, `const VERSION='${id}'`);
  fs.writeFileSync(f, s);
}
console.log('build stamp', id);
