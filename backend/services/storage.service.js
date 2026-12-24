import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '..', 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.jsonl');

export async function saveContactMessage(record) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const line = `${JSON.stringify(record)}\n`;
  await fs.appendFile(MESSAGES_FILE, line, 'utf8');
  return MESSAGES_FILE;
}
