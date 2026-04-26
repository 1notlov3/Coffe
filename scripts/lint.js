import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const requiredFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "assets/airport-analytics.svg",
  "assets/radar-grid.svg",
  "assets/data-portrait.svg"
];

for (const file of requiredFiles) {
  await access(resolve(root, file));
}

const html = await readFile(resolve(root, "index.html"), "utf8");
const css = await readFile(resolve(root, "styles.css"), "utf8");
const js = await readFile(resolve(root, "script.js"), "utf8");

const checks = [
  [html.includes('lang="ru"'), "HTML language should be Russian"],
  [html.includes("Домодедово"), "Portfolio should mention Domodedovo"],
  [html.includes("data-cursor"), "Interactive cursor targets should exist"],
  [css.includes(".cursor-dot") && css.includes(".cursor-ring"), "Custom cursor CSS should exist"],
  [js.includes("IntersectionObserver"), "Scroll reveal should use IntersectionObserver"]
];

const failed = checks.filter(([pass]) => !pass).map(([, message]) => message);

if (failed.length > 0) {
  console.error(failed.join("\n"));
  process.exit(1);
}

console.log(`Lint passed (${requiredFiles.length} files, ${html.length + css.length + js.length} chars checked)`);
