// Fastest Log Secret Redactor: Mask PII & Keys.
// Reads the one log file in /input as latin1 (so every byte round-trips)
// and writes /output/<id>.out with, in this order: API keys
// /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g -> [KEY], then email addresses
// /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g -> [EMAIL], then card
// numbers /\b(?:\d{4}[- ]?){3}\d{4}\b/g -> [CARD]. Every other byte is
// left exactly as it was.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const file = readdirSync('/input')[0];
const log = readFileSync('/input/' + file, 'latin1');

const sanitized = log
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + file.replace(/\.in$/, '.out'), sanitized, 'latin1');
