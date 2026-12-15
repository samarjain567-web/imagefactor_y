import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

const SUPPORTED_IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const CATEGORY_FOLDERS = ['wedding', 'portrait', 'nature', 'product', 'street', 'political'] as const;

/**
 * Automatically scans `/public/images/<category>/` for JPG, JPEG, PNG, and WEBP files
 * so any new photographs added by the owner are discovered automatically without editing code.
 */
function portfolioImageScannerPlugin(): Plugin {
  const virtualModuleId = 'virtual:portfolio-images';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  const scanImages = () => {
    const publicImagesDir = path.resolve(process.cwd(), 'public', 'images');
    const result: Record<string, string[]> = {};

    for (const category of CATEGORY_FOLDERS) {
      const folderPath = path.join(publicImagesDir, category);
      if (!fs.existsSync(folderPath)) {
        result[category] = [];
        continue;
      }
      const files = fs
        .readdirSync(folderPath, { withFileTypes: true })
        .filter((entry) => entry.isFile() && SUPPORTED_IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

      result[category] = files.map((filename) => `/images/${category}/${encodeURIComponent(filename)}`);
    }

    return result;
  };

  return {
    name: 'portfolio-image-scanner',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const manifest = scanImages();
        return `export const scannedCategoryImages = ${JSON.stringify(manifest, null, 2)};`;
      }
    },
    configureServer(server) {
      const publicImagesDir = path.resolve(process.cwd(), 'public', 'images');
      if (fs.existsSync(publicImagesDir)) {
        server.watcher.add(publicImagesDir);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioImageScannerPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
