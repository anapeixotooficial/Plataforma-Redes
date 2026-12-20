import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const axeSourcePath = require.resolve('axe-core/axe.min.js');
const axeSource = fs.readFileSync(axeSourcePath, 'utf8');

const ROOT_DIR = process.cwd();
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

function findBrowserExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

function collectHtmlPages(baseDir) {
  const pages = [];
  if (fs.existsSync(path.join(baseDir, 'index.html'))) {
    pages.push('/index.html');
  }
  const modulesDir = path.join(baseDir, 'modules');
  if (fs.existsSync(modulesDir)) {
    for (const entry of fs.readdirSync(modulesDir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        const modIndex = path.join(modulesDir, entry.name, 'index.html');
        if (fs.existsSync(modIndex)) {
          pages.push(`/modules/${entry.name}/index.html`);
        }
      }
    }
  }
  return pages;
}

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
      const fullPath = path.join(rootDir, safePath === '/' ? 'index.html' : safePath);
      if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fullPath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function main() {
  const defaultDir = fs.existsSync(path.join(ROOT_DIR, '_site')) ? '_site' : '.';
  const targetDir = path.resolve(ROOT_DIR, process.env.WCAG_TARGET_DIR || defaultDir);
  const pages = collectHtmlPages(targetDir);
  if (pages.length === 0) {
    console.error('Nenhuma página HTML encontrada para auditar.');
    process.exit(1);
  }

  const { server, port } = await startStaticServer(targetDir);
  const executablePath = findBrowserExecutable();
  const browser = await chromium.launch({
    headless: true,
    executablePath,
    args: ['--no-sandbox'],
  });

  let totalViolations = 0;

  try {
    const context = await browser.newContext();
    for (const pagePath of pages) {
      const page = await context.newPage();
      const url = `http://127.0.0.1:${port}${pagePath}`;
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.addScriptTag({ content: axeSource });

      const results = await page.evaluate(async () => {
        // eslint-disable-next-line no-undef
        return axe.run(document, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
          },
        });
      });

      const count = results.violations.length;
      totalViolations += count;
      console.log(`\n[WCAG 2.2 AA] ${pagePath} — Violações: ${count} | Regras aprovadas: ${results.passes.length}`);

      for (const v of results.violations) {
        console.log(`  ✗ [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} ocorrência(s))`);
        for (const node of v.nodes.slice(0, 3)) {
          console.log(`      Seletor: ${node.target.join(' ')}`);
        }
      }
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`\nResumo WCAG 2.2 AA: ${pages.length} página(s) auditada(s), ${totalViolations} violação(ões).`);
  if (totalViolations > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Erro na auditoria WCAG:', err);
  process.exit(1);
});
