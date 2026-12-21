import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const albumAssetsDir = path.resolve(projectRoot, 'public/assets');
const albumFilePattern = /^(alfg(\d{2}))\.(jpe?g|png|webp)$/i;
const maxAlbumPhotoSlot = 36;

// Membaca file album fotografi (alfg01–alfg36) yang tersedia di public/assets
// saat build tanpa menduplikasi aset ke dalam bundle JavaScript.
function listAlbumAssets() {
  let names = [];
  try {
    names = fs.readdirSync(albumAssetsDir);
  } catch {
    return [];
  }

  const filesBySlot = new Map();
  for (const name of names.sort((a, b) => a.localeCompare(b))) {
    const match = name.match(albumFilePattern);
    if (!match) continue;

    const slotNumber = Number(match[2]);
    if (slotNumber < 1 || slotNumber > maxAlbumPhotoSlot) continue;

    const slot = match[1].toLowerCase();
    if (!filesBySlot.has(slot)) filesBySlot.set(slot, name);
  }

  return [...filesBySlot.entries()]
    .sort(([slotA], [slotB]) => slotA.localeCompare(slotB))
    .map(([slot, file]) => ({ slot, file }));
}

function albumAssetsPlugin() {
  const virtualId = 'virtual:album-assets';
  const resolvedId = `\0${virtualId}`;

  return {
    name: 'album-assets-manifest',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
      return null;
    },
    load(id) {
      if (id !== resolvedId) return null;
      return `export default ${JSON.stringify(listAlbumAssets())};`;
    },
    configureServer(server) {
      server.watcher.add(albumAssetsDir);

      const refresh = (file) => {
        if (path.dirname(path.resolve(file)).toLowerCase() !== albumAssetsDir.toLowerCase()) {
          return;
        }
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', refresh);
      server.watcher.on('unlink', refresh);
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), albumAssetsPlugin()],
});
