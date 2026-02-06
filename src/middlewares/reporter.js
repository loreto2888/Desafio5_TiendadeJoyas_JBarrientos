import { appendFile, mkdir } from 'fs/promises';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const logDir = join(__dirname, '../../logs');
const logFile = join(logDir, 'requests.log');

async function ensureLogDir() {
  await mkdir(logDir, { recursive: true });
}

export async function reportRequest(req, res, next) {
  try {
    await ensureLogDir();
    const entry = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}\n`;
    await appendFile(logFile, entry, { encoding: 'utf8' });
    // Also surface a concise report in the console for quick checks.
    console.info(entry.trim());
  } catch (err) {
    console.error('Log write failed', err);
  }
  next();
}
