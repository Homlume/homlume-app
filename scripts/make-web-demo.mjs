// Builds the web demo into the "homlume-demo" folder, ready to drag onto Netlify.
// Run with: npm run demo:web
// Netlify ignores folders called node_modules, and Expo puts the fonts in one,
// so this moves them to assets/vendor and updates the links.
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = 'homlume-demo';
if (existsSync('.env')) {
  console.error('Rename or remove the .env file first, so the demo stays in demo mode.');
  process.exit(1);
}
rmSync(out, { recursive: true, force: true });
execSync(`npx expo export --platform web --output-dir ${out}`, { stdio: 'inherit' });
rmSync(join(out, 'metadata.json'), { force: true });
if (existsSync(join(out, 'assets', 'node_modules'))) {
  renameSync(join(out, 'assets', 'node_modules'), join(out, 'assets', 'vendor'));
}
const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
for (const file of walk(out).filter((f) => /\.(js|html|css)$/.test(f))) {
  const text = readFileSync(file, 'utf8');
  if (text.includes('assets/node_modules/')) {
    writeFileSync(file, text.split('assets/node_modules/').join('assets/vendor/'));
  }
}
console.log(`\nDone. Drag the "${out}" folder onto https://app.netlify.com/drop`);
