import { unlinkSync } from 'fs';
try { unlinkSync('rename-file.mjs'); console.log('ok'); } catch(e) { console.log('skip'); }
