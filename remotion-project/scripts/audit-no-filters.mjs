import fs from 'node:fs';
import path from 'node:path';

const srcDir = path.resolve('src');
const forbidden = [
  { re: /<filter\b/i, label: '<filter>' },
  { re: /<feGaussianBlur\b/i, label: '<feGaussianBlur>' },
  { re: /<feDropShadow\b/i, label: '<feDropShadow>' },
  { re: /\bfilter\s*=/i, label: 'filter=' },
  { re: /drop-shadow\s*\(/i, label: 'drop-shadow(' },
  { re: /backdrop-filter/i, label: 'backdrop-filter' },
  { re: /\bfilter\s*:\s*['"`][^'"`]*blur\s*\(/i, label: 'CSS filter: blur(' },
  { re: /\bMath\.random\s*\(/i, label: 'Math.random()' },
  { re: /\bstrokeDasharray\b/i, label: 'strokeDasharray (no dotted/dashed lines)' },
  { re: /\bDottedEnergyArc\b/i, label: 'DottedEnergyArc (removed)' },
];

const dustCountRe = /<DustParticles[^>]*count=\{(\d+)\}/g;

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx|js|jsx|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

let errors = 0;
for (const file of walk(srcDir)) {
  const txt = fs.readFileSync(file, 'utf8');
  // Strip block comments and single-line comments before matching
  const code = txt.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  for (const { re, label } of forbidden) {
    if (re.test(code)) {
      console.error(`FORBIDDEN ${label} in ${path.relative(process.cwd(), file)}`);
      errors++;
    }
  }
  let m;
  while ((m = dustCountRe.exec(code)) !== null) {
    if (Number(m[1]) > 25) {
      console.error(`DUST COUNT ${m[1]} > 25 in ${path.relative(process.cwd(), file)}`);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error(`Audit FAILED with ${errors} issue(s).`);
  process.exit(1);
}
console.log('Audit PASSED: zero SVG/CSS blur filters, zero Math.random(), all DustParticles <= 25.');
