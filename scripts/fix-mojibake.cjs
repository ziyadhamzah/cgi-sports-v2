const fs = require("fs");
const path = require("path");

// Map: byte -> unicode char, sesuai Windows-1252 (dengan fallback Latin-1
// untuk byte yang tidak terdefinisi di Windows-1252).
const CP = {
  0x80: "\u20ac", 0x82: "\u201a", 0x83: "\u0192", 0x84: "\u201e",
  0x85: "\u2026", 0x86: "\u2020", 0x87: "\u2021", 0x88: "\u02c6",
  0x89: "\u2030", 0x8a: "\u0160", 0x8b: "\u2039", 0x8c: "\u0152",
  0x8e: "\u017d", 0x91: "\u2018", 0x92: "\u2019", 0x93: "\u201c",
  0x94: "\u201d", 0x95: "\u2022", 0x96: "\u2013", 0x97: "\u2014",
  0x98: "\u02dc", 0x99: "\u2122", 0x9a: "\u0161", 0x9b: "\u203a",
  0x9c: "\u0153", 0x9e: "\u017e", 0x9f: "\u0178",
};
const byteOf = (ch) => {
  const c = ch.charCodeAt(0);
  if (c < 0x100) {
    if (c >= 0x80 && c < 0xa0 && CP[c] !== undefined) return CP[c] === ch ? c : -1;
    return c;
  }
  for (const k in CP) if (CP[k] === ch) return Number(k);
  return -1;
};

const dec = new TextDecoder("utf-8", { fatal: true });

function fixOnce(text) {
  let out = "";
  let i = 0;
  let changed = false;
  while (i < text.length) {
    const ch = text[i];
    if (ch.charCodeAt(0) < 0x80) { out += ch; i++; continue; }
    // Kumpulkan run karakter non-ASCII berurutan yang semuanya bisa jadi byte.
    const bytes = [];
    let j = i;
    while (j < text.length && text[j].charCodeAt(0) >= 0x80 && bytes.length < 8) {
      const b = byteOf(text[j]);
      if (b < 0) break;
      bytes.push(b);
      j++;
    }
    if (bytes.length < 2) { out += ch; i++; continue; }
    let fixed = null;
    for (let len = bytes.length; len >= 2; len--) {
      if (bytes[0] < 0xc2) break;
      try {
        const s = dec.decode(Buffer.from(bytes.slice(0, len)));
        if (s.length >= 1 && s.length < len) { fixed = { s, len }; break; }
      } catch (e) { /* coba panjang lebih pendek */ }
    }
    if (fixed) { out += fixed.s; i += fixed.len; changed = true; }
    else { out += ch; i++; }
  }
  return { out, changed };
}

function repair(text) {
  let cur = text;
  for (let n = 0; n < 3; n++) {
    const { out, changed } = fixOnce(cur);
    if (!changed) break;
    cur = out;
  }
  return cur;
}

const roots = process.argv.slice(2);
const files = [];
function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    const s = fs.statSync(p);
    if (s.isDirectory()) {
      if (f === "node_modules" || f === ".next" || f === ".git") continue;
      walk(p);
    } else if (/\.(tsx?|mjs|cjs|css|sql|json|md)$/.test(f)) files.push(p);
  }
}
roots.forEach(walk);

let n = 0;
for (const p of files) {
  const before = fs.readFileSync(p, "utf8");
  const after = repair(before);
  if (after !== before) {
    fs.writeFileSync(p, after);
    n++;
    console.log("fixed", p);
  }
}
console.log("files changed:", n, "of", files.length);
