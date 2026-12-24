import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { readCaseIndex, INDEX_FILE } from './tools/case-index.mjs';

// Serves content/<world>/cases/index.json, the list of case files in that
// folder. While developing it is built fresh on every request, so new or
// deleted case files show up on a page reload. On build it is written into dist/.
function caseIndex() {
  let publicDir;
  let outDir;
  let isBuild = false;
  const json = (worldDir) => JSON.stringify(readCaseIndex(worldDir).cases, null, 2) + '\n';

  return {
    name: 'case-index',
    configResolved(config) {
      publicDir = config.publicDir;
      outDir = resolve(config.root, config.build.outDir);
      isBuild = config.command === 'build';
    },
    configureServer(server) {
      const contentDir = join(publicDir, 'content');
      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent((req.url || '').split('?')[0]);
        const m = path.match(/^\/content\/(.+)\/cases\/index\.json$/);
        if (!m) return next();
        const worldDir = resolve(contentDir, m[1]);
        if (!worldDir.startsWith(contentDir + sep) || !existsSync(join(worldDir, 'cases'))) return next();
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(json(worldDir));
      });
    },
    closeBundle() {
      if (!isBuild) return;
      // every folder under dist/content/universes that has a cases/ folder
      const root = join(outDir, 'content', 'universes');
      if (!existsSync(root)) return;
      for (const d of readdirSync(root, { withFileTypes: true })) {
        if (!d.isDirectory()) continue;
        const worldDir = join(root, d.name);
        if (existsSync(join(worldDir, 'cases'))) writeFileSync(join(worldDir, 'cases', INDEX_FILE), json(worldDir));
      }
    },
  };
}

// Relative base so the built site works from any folder or static host.
// Two pages: the trainer (index.html) and the hidden case builder (editor.html).
export default defineConfig({
  base: './',
  plugins: [caseIndex()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        editor: fileURLToPath(new URL('./editor.html', import.meta.url)),
      },
    },
  },
});
