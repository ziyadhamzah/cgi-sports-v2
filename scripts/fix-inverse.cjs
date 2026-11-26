const fs = require("fs");
const files = [
  "app/page.tsx",
  "app/bantuan/page.tsx",
  "app/bandingkan/page.tsx",
  "components/CompareBar.tsx",
  "components/FlashSale.tsx",
  "components/Toast.tsx",
  "components/TrackingPanel.tsx",
  "components/Navbar.tsx",
  "components/HeroSlider.tsx",
];
const pairs = [
  ["bg-ink text-white", "bg-inverse text-inverse-fg"],
  ["bg-ink text-white/70", "bg-inverse text-inverse-fg/70"],
  ["rounded-lg bg-ink", "rounded-lg bg-inverse"],
  ["w-full bg-ink", "w-full bg-inverse"],
  ["bg-ink p-6 text-white", "bg-inverse p-6 text-inverse-fg"],
  ["bg-ink px-4 py-3 text-sm text-white", "bg-inverse px-4 py-3 text-sm text-inverse-fg"],
  ['"bg-ink"', '"bg-inverse"'],
  ["rounded-full bg-ink", "rounded-full bg-inverse"],
  ["rounded-sm bg-ink", "rounded-sm bg-inverse"],
];
for (const f of files) {
  let s = fs.readFileSync(f, "utf8");
  const o = s;
  for (const [a, b] of pairs) s = s.split(a).join(b);
  if (s !== o) {
    fs.writeFileSync(f, s);
    console.log("changed", f);
  }
}
