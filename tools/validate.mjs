import { readFile } from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..'); const manifest=JSON.parse(await readFile(path.join(root,'manifest.json'),'utf8')); if(manifest.manifest_version!==3||manifest.version!=='5.0.0'||!manifest.side_panel?.default_path) throw new Error('Invalid MV3 manifest'); console.log('Manifest valid',manifest.version);
