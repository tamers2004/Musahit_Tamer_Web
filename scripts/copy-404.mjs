import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const dist = resolve(process.cwd(), "dist");
const source = resolve(dist, "index.html");
const target = resolve(dist, "404.html");

if (existsSync(source)) {
  copyFileSync(source, target);
  console.log("Created dist/404.html for SPA deep-link support.");
} else {
  console.warn("dist/index.html not found — skipped 404 fallback copy.");
}
