import { existsSync, readFileSync } from 'node:fs';
const registry='media/licenses.json'; if(!existsSync(registry)) throw new Error(`Missing ${registry}`); const entries=JSON.parse(readFileSync(registry)); if(!Array.isArray(entries)) throw new Error('License registry must be an array'); console.log(`Media registry valid: ${entries.length} acquired assets.`);
