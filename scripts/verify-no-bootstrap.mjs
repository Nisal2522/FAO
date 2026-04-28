import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const packageJsonPath = path.join(rootDir, 'package.json');
const angularJsonPath = path.join(rootDir, 'angular.json');
const srcDir = path.join(rootDir, 'src');

const violations = [];

const dependencyNames = ['bootstrap', 'bootstrap-icons'];
const forbiddenPatterns = [
  { label: 'bootstrap-dependency', regex: /"bootstrap(?:-icons)?"\s*:/i },
  { label: 'bootstrap-import', regex: /@(?:import|use)\s+['"][^'"]*bootstrap[^'"]*['"]/i },
  { label: 'bootstrap-attributes', regex: /\bdata-bs-[\w-]+|\bdata-toggle\b|\bdata-target\b/i },
  { label: 'bootstrap-js-api', regex: /\bnew\s+bootstrap\.[A-Za-z]+\b|\bbootstrap\.[A-Za-z]+/i },
  {
    label: 'bootstrap-like-class',
    regex:
      /class\s*=\s*["'][^"']*(?:^|\s)(?:btn|btn-primary|btn-secondary|btn-outline-primary|btn-outline-neutral|btn-ghost-danger|form-control|form-group|input-group|container|row|col(?:-[\w-]+)?|card|card-body|navbar|modal|dropdown|alert|badge)(?:\s|$)[^"']*["']|(?:^|\s)\.(?:btn|btn-primary|btn-secondary|btn-outline-primary|btn-outline-neutral|btn-ghost-danger|form-control|form-group|input-group|container|row|col(?:-[\w-]+)?|card|card-body|navbar|modal|dropdown|alert|badge)(?:\s*[{,:.#\[])/,
  },
];

const scanExtensions = new Set(['.html', '.scss', '.css', '.ts', '.js']);
const ignoredDirs = new Set(['node_modules', 'dist', '.angular', '.git', '.cursor', '.vscode']);

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function assertNoBootstrapDeps() {
  const pkg = readJson(packageJsonPath);
  const deps = pkg.dependencies ?? {};
  const devDeps = pkg.devDependencies ?? {};
  for (const dep of dependencyNames) {
    if (dep in deps || dep in devDeps) {
      violations.push(`${path.relative(rootDir, packageJsonPath)} contains forbidden dependency '${dep}'`);
    }
  }
}

function assertAngularConfig() {
  const content = fs.readFileSync(angularJsonPath, 'utf8');
  if (/bootstrap/i.test(content)) {
    violations.push(`${path.relative(rootDir, angularJsonPath)} contains 'bootstrap' reference`);
  }
}

function scanFile(filePath) {
  const rel = path.relative(rootDir, filePath);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    for (const { label, regex } of forbiddenPatterns) {
      if (regex.test(line)) {
        violations.push(`${rel}:${i + 1} [${label}] ${line.trim()}`);
      }
    }
  }
}

function walk(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (ignoredDirs.has(entry.name)) {
      continue;
    }
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (scanExtensions.has(path.extname(entry.name))) {
      scanFile(fullPath);
    }
  }
}

assertNoBootstrapDeps();
assertAngularConfig();
walk(srcDir);

if (violations.length > 0) {
  console.error('Bootstrap removal verification failed:');
  for (const violation of violations) {
    console.error(`- ${violation}`);
  }
  process.exit(1);
}

console.log('Bootstrap removal verification passed. No forbidden Bootstrap patterns found.');
