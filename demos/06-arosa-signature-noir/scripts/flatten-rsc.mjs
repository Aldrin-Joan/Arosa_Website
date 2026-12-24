import fs from "node:fs";
import path from "node:path";

// Next.js 16 static export emits nested __next.<seg>/<subseg>/__PAGE__.txt folders,
// while the App Router client prefetches flat __next.<seg>.<subseg>.__PAGE__.txt URLs.
// Copy nested payloads to their flat dot-delimited siblings so static hosts serve 200.
const outDir = path.resolve(process.argv[2] || "out");

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      flattenFrom(dir, full, entry.name);
    } else {
      walk(full);
    }
  }
}

function flattenFrom(baseDir, currentDir, prefix) {
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const full = path.join(currentDir, entry.name);
    const flatName = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) {
      flattenFrom(baseDir, full, flatName);
    } else if (entry.name.endsWith(".txt")) {
      const dest = path.join(baseDir, flatName);
      if (!fs.existsSync(dest)) {
        fs.copyFileSync(full, dest);
      }
    }
  }
}

if (fs.existsSync(outDir)) {
  walk(outDir);
  console.log(`Flattened nested __next.* RSC files in ${outDir}`);
}
