import { cpSync, mkdirSync, rmSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('src/app', 'dist', { recursive: true });
console.log('Built static cinematic fallback to dist/.');
