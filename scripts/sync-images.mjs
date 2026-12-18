import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "images");
const TARGET_DIR = path.join(ROOT, "public", "images");

const MODEL_CODES = [
  "AG12582",
  "SD087",
  "OS081",
  "WS22581",
  "CLM3381",
  "ID1381",
  "ID1387",
  "ED1081",
  "AG11581",
  "AG23081",
  "JS5581",
  "MS12702",
  "CS091",
  "SD085",
  "SD089",
  "SD090",
  "SD081",
  "SD083",
  "P071",
  "WS18004",
  "WS22502",
  "SE7502",
  "MG081",
  "MX081",
  "MX072",
];

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function syncImages() {
  fs.mkdirSync(TARGET_DIR, { recursive: true });

  if (!fs.existsSync(SOURCE_DIR)) {
    console.log("[sync-images] No images/ directory found, skipping.");
    return;
  }

  const files = fs.readdirSync(SOURCE_DIR);
  let syncedCount = 0;
  let preservedCount = 0;
  const missingModels = [];

  for (const model of MODEL_CODES) {
    const destPath = path.join(TARGET_DIR, `${model}.jpg`);
    if (fs.existsSync(destPath)) {
      preservedCount++;
      continue;
    }

    const upperModel = model.toUpperCase();

    // Prefer exact match (e.g. P071.jpg) over prefixed Chinese filename (e.g. AG12582角磨.jpg)
    const exactMatch = files.find((file) => {
      const ext = path.extname(file).toLowerCase();
      const base = path.basename(file, ext).toUpperCase();
      return IMAGE_EXTS.has(ext) && base === upperModel;
    });

    const prefixMatch =
      exactMatch ||
      files.find((file) => {
        const ext = path.extname(file).toLowerCase();
        const base = path.basename(file, ext).toUpperCase();
        return IMAGE_EXTS.has(ext) && base.startsWith(upperModel);
      });

    if (prefixMatch) {
      const srcPath = path.join(SOURCE_DIR, prefixMatch);
      fs.copyFileSync(srcPath, destPath);
      syncedCount++;
    } else {
      missingModels.push(model);
    }
  }

  console.log(
    `[sync-images] Preserved ${preservedCount} standardized images, synced ${syncedCount} new images (${preservedCount + syncedCount}/${MODEL_CODES.length} ready in public/images/).`
  );
  if (missingModels.length > 0) {
    console.log(
      `[sync-images] Models using industrial placeholder (drop <MODEL>.jpg into images/ to activate): ${missingModels.join(", ")}`
    );
  }
}

syncImages();
