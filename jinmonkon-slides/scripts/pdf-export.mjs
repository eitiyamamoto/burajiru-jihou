import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { chromium } from 'playwright-chromium';

const PREVIEW_URL = 'http://127.0.0.1:4173';

async function waitForServer(url, attempts = 30, delayMs = 500) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (res.ok) return;
    } catch (err) {
      // ignore until next attempt
    }
    await sleep(delayMs);
  }
  throw new Error(`Preview server not reachable at ${url}`);
}

async function exportPdf() {
  const preview = spawn('npm', ['run', 'preview'], {
    stdio: 'ignore'
  });

  try {
    await waitForServer(PREVIEW_URL);

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });

    await page.goto(`${PREVIEW_URL}/?print-pdf`, { waitUntil: 'networkidle' });
    await page.pdf({
      path: 'dist/slides.pdf',
      printBackground: true,
      preferCSSPageSize: true,
      scale: 1
    });

    await browser.close();
    console.log('✅ PDF exported to dist/slides.pdf');
  } finally {
    preview.kill('SIGTERM');
  }
}

exportPdf().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
