const fs = require('fs');
const path = require('path');
const sizeOf = require('image-size');

const ROOT = path.join(__dirname, '..');
const DIRS = ['key-art', 'sketch-art', 'ai-art'];
const VALID_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function toAltText(filename) {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_\-]+/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
    .trim();
}

function buildManifest(dir) {
  const dirPath = path.join(ROOT, dir);
  const files = fs.readdirSync(dirPath).filter(f => {
    const ext = path.extname(f).toLowerCase();
    return VALID_EXT.has(ext) && !f.startsWith('.');
  });

  const entries = [];
  for (const file of files.sort()) {
    const fullPath = path.join(dirPath, file);
    try {
      const dims = sizeOf.imageSize(fullPath);
      entries.push({
        src: `/${dir}/${encodeURIComponent(file)}`,
        alt: toAltText(file),
        width: dims.width,
        height: dims.height,
      });
    } catch (e) {
      console.warn(`Skipping ${file}: ${e.message}`);
    }
  }

  const outPath = path.join(ROOT, 'data', `${dir}.json`);
  fs.writeFileSync(outPath, JSON.stringify(entries, null, 2));
  console.log(`✓ ${dir}: ${entries.length} images → data/${dir}.json`);
}

function buildSizzle() {
  const VALID_VIDEO = new Set(['.mp4', '.mov', '.webm']);
  const dirPath = path.join(ROOT, 'sizzle');
  if (!fs.existsSync(dirPath)) return;
  const files = fs.readdirSync(dirPath).filter(f => {
    return VALID_VIDEO.has(path.extname(f).toLowerCase()) && !f.startsWith('.');
  });
  const entries = files.sort().map(f => `/sizzle/${encodeURIComponent(f)}`);
  fs.writeFileSync(path.join(ROOT, 'data', 'sizzle.json'), JSON.stringify(entries, null, 2));
  console.log(`✓ sizzle: ${entries.length} videos → data/sizzle.json`);
}

fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
for (const dir of DIRS) buildManifest(dir);
buildSizzle();
