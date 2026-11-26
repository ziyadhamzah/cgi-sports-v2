const fs = require("fs");
const path = require("path");

const roots = ["app", "components"];
const files = [];
function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.tsx$/.test(f)) files.push(p);
  }
}
roots.forEach(walk);

// Urutan penting: yang lebih spesifik dulu.
const pairs = [
  ["bg-red-50 text-red-600", "bg-danger-bg text-danger-fg"],
  ["bg-red-50 px-3 py-2 text-sm text-red-600", "bg-danger-bg px-3 py-2 text-sm text-danger-fg"],
  ["bg-green-50 text-green-700", "bg-ok-bg text-ok-fg"],
  ["bg-amber-50 text-amber-800", "bg-warn-bg text-warn-ink"],
  ["bg-amber-50 px-5 py-4", "bg-warn-bg px-5 py-4"],
  ["bg-amber-400 text-white", "bg-warn-ink text-warn-bg"],
  ["bg-amber-400", "bg-warn-fg"],
  ["text-amber-900", "text-warn-ink"],
  ["text-amber-800", "text-warn-fg"],
  ["border-red-500 focus:ring-red-200", "border-danger-fg focus:ring-danger-fg/30"],
  ["border-red-500", "border-danger-fg"],
  ["focus:ring-red-200", "focus:ring-danger-fg/30"],
  ["hover:border-red-400 hover:text-red-600", "hover:border-danger-fg hover:text-danger-fg"],
  ["hover:text-red-600", "hover:text-danger-fg"],
  ["text-red-600", "text-danger-fg"],
  ["text-red-700", "text-danger-fg"],
  ["text-green-700", "text-ok-fg"],
  ["text-green-600", "text-ok-fg"],
  ["hover:text-green-700", "hover:text-ok-fg"],
  ["bg-gray-100 text-ink", "bg-paper text-ink"],
  ["bg-gray-100", "bg-paper"],
  // brand text: gunakan token kontras (spesifik dulu)
  ["text-brand-dark", "text-brand-dark"],
  ["text-brand-700", "text-brand-700"],
  ["hover:text-brand-dark", "hover:text-brand-dark"],
  ["hover:text-brand", "hover:text-brand-ontint"],
  ["text-brand", "text-brand-ontint"],
];

for (const f of files) {
  let s = fs.readFileSync(f, "utf8");
  const o = s;
  for (const [a, b] of pairs) s = s.split(a).join(b);
  s = s.split("text-brand-ontint-ontint").join("text-brand-ontint");
  if (s !== o) {
    fs.writeFileSync(f, s);
    console.log("changed", f);
  }
}
