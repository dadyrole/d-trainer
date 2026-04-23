import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, "..", "src/data/tks/source.md");
const OUT = path.resolve(__dirname, "..", "src/data/tks/questions.json");

const raw = fs.readFileSync(SRC, "utf-8").replace(/\r\n/g, "\n");

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(s) {
  s = escapeHtml(s);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  return s;
}

function renderBody(md) {
  const lines = md.split("\n");
  const blocks = [];
  let buf = [];
  let inQuote = false;

  const flush = () => {
    if (buf.length) {
      const t = buf.join(" ").trim();
      if (t) blocks.push(`<p>${inline(t)}</p>`);
      buf = [];
    }
  };

  for (const line of lines) {
    if (/^\s*$/.test(line)) {
      flush();
      inQuote = false;
      continue;
    }
    if (line.startsWith("> ")) {
      flush();
      const text = line.slice(2).trim();
      if (inQuote) {
        const prev = blocks.pop();
        blocks.push(prev.replace(/<\/blockquote>$/, ` ${inline(text)}</blockquote>`));
      } else {
        blocks.push(`<blockquote>${inline(text)}</blockquote>`);
        inQuote = true;
      }
      continue;
    }
    inQuote = false;
    buf.push(line.trim());
  }
  flush();
  return blocks.join("");
}

const sections = raw.split(/\n---\n/).map((s) => s.trim()).filter(Boolean);

const items = [];
for (const section of sections) {
  const m = section.match(/^##\s+(.+?)\n([\s\S]*)$/);
  if (!m) continue;
  const title = m[1].trim();
  const body = m[2].trim();
  const numMatch = title.match(/Вопрос\s+(\d+)/i);
  if (!numMatch) continue;
  const num = parseInt(numMatch[1], 10);
  const source = /^⚠️/.test(title) ? "external" : "textbook";
  const cleanTitle = title.replace(/^[📘⚠️\s]+/, "").trim();
  items.push({ num, title: cleanTitle, bodyHtml: renderBody(body), source });
}

items.sort((a, b) => a.num - b.num);
fs.writeFileSync(OUT, JSON.stringify(items, null, 2), "utf-8");
console.log(`Wrote ${items.length} TKS questions to ${OUT}`);
