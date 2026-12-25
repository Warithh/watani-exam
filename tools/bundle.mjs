// يجمع الموقع في ملف HTML واحد يُفتح بلا خادم: node tools/bundle.mjs <output.html>
import fs from "node:fs"; const root = new URL("..", import.meta.url);
const read = (f, e = "utf8") => fs.readFileSync(new URL(f, root), e);
let h = read("index.html");
const css = read("css/app.css").replace(/url\(\.\.\/(fonts\/[^)]+)\)/g, (_, f) => `url(data:font/ttf;base64,${read(f, "base64")})`);
h = h.replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n/g, "").replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
  .replace(/<maker-card /, () => `<maker-card photo="data:image/webp;base64,${read("maker-portrait.webp", "base64")}" `)
  .replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>${read(f).replace(/<\/script/g, "<\\/script")}</script>`);
fs.writeFileSync(process.argv[2], h); console.log((h.length / 1024 | 0) + " KB");
