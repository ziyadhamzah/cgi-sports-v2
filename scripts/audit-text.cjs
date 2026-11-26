const fs = require("fs");
const path = require("path");
const roots = ["app", "components", "lib", "scripts", "supabase"];
const bad = [];
function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    const s = fs.statSync(p);
    if (s.isDirectory()) {
      if (f === "node_modules" || f === ".next") continue;
      walk(p);
    } else if (/\.(tsx?|mjs|css|sql|json)$/.test(f)) {
      const t = fs.readFileSync(p, "utf8");
      const lines = t.split(/\r?\n/);
      lines.forEach((l, i) => {
        const hasMojibake = /[â€ÃÂ]/.test(l);
        const hasRepl = l.indexOf(String.fromCharCode(0xfffd)) >= 0;
        if (hasMojibake || hasRepl) {
          bad.push(p + ":" + (i + 1) + ": " + l.trim().slice(0, 160));
        }
      });
    }
  }
}
roots.forEach((r) => {
  try {
    walk(r);
  } catch (e) {}
});
console.log(bad.join("\n"));
console.log("count", bad.length);
