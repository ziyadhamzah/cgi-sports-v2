"use client";
import Image from "next/image";
import { useState } from "react";
import { products } from "@/lib/products";

type Scene = (c: string) => JSX.Element;

const scenes: Record<string, Scene> = {
  shoe: (c) => (<g>
    <path d="M14 57c4-2 10-6 14-13l6-12 10 3 5 10c9 5 20 7 28 11 5 3 7 6 7 10v5H14z" fill={c} />
    <path d="M12 68h72c0 5-3 8-8 8H20c-5 0-8-3-8-8z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
    <path d="M34 44l14 5M32 50l16 5M30 56l16 5" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".9" />
    <path d="M52 39c8 2 12 7 16 14" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".85" />
    <path d="M20 62h56" stroke="#0F172A" strokeWidth="1" opacity=".25" />
  </g>),
  ball: (c) => (<g>
    <circle cx="50" cy="50" r="30" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    <path d="m50 32 17 12-6 20H39l-6-20z" fill={c} />
    <path d="M50 20v12M20 42l19 2M80 42l-19 2M33 72l6-8M67 72l-6-8" stroke={c} strokeWidth="3" strokeLinecap="round" />
    <circle cx="28" cy="60" r="6" fill={c} opacity=".6" /><circle cx="72" cy="60" r="6" fill={c} opacity=".6" />
  </g>),
  jersey: (c) => (<g>
    <path d="M34 22 22 30l6 16 8-3v35h28V43l8 3 6-16-12-8-6 5H40z" fill={c} />
    <path d="M40 27c4 7 16 7 20 0" stroke="#fff" strokeWidth="2.5" fill="none" opacity=".8" />
    <path d="M30 76h40" stroke="#0F172A" strokeWidth="1" opacity=".2" />
    <path d="M50 38v28" stroke="#fff" strokeWidth="1" opacity=".35" />
  </g>),
  shorts: (c) => (<g>
    <path d="M28 26h44l4 50-22 2-4-27-4 27-22-2z" fill={c} />
    <path d="M28 34h44" stroke="#fff" strokeWidth="3" opacity=".75" />
    <path d="M32 44h11M57 44h11" stroke="#fff" strokeWidth="2" opacity=".5" />
  </g>),
  socks: (c) => (<g>
    <path d="M32 20h14v34c0 8 12 8 12 18v8H28V60c0-8 4-8 4-18z" fill={c} />
    <path d="M56 20h14v34c0 8 12 8 12 18v8H52V60c0-8 4-8 4-18z" fill={c} opacity=".75" />
    <path d="M32 28h14M56 28h14" stroke="#fff" strokeWidth="3" opacity=".85" />
  </g>),
  gear: (c) => (<g>
    <path d="M32 24c12-6 24-6 36 0l-4 52H36z" fill={c} />
    <path d="M40 30h20M38 44h24" stroke="#fff" strokeWidth="3" opacity=".7" />
    <path d="M32 30 20 38v24l12 6M68 30l12 8v24l-12 6" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" />
  </g>),
  watch: (c) => (<g>
    <rect x="41" y="10" width="18" height="22" rx="4" fill={c} />
    <rect x="41" y="68" width="18" height="22" rx="4" fill={c} />
    <rect x="30" y="28" width="40" height="44" rx="10" fill="#0F172A" />
    <rect x="34" y="32" width="32" height="36" rx="7" fill="#1E293B" />
    <path d="M50 40v10l7 4" stroke="#38BDF8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <circle cx="50" cy="50" r="14" stroke="#475569" strokeWidth="1" fill="none" />
    <rect x="70" y="42" width="3" height="8" rx="1.5" fill={c} />
  </g>),
  bottle: (c) => (<g>
    <rect x="42" y="14" width="16" height="10" rx="3" fill="#0F172A" opacity=".75" />
    <path d="M40 24h20l4 12v40a5 5 0 0 1-5 5H41a5 5 0 0 1-5-5V36z" fill={c} />
    <path d="M36 44h28" stroke="#fff" strokeWidth="3" opacity=".6" />
    <path d="M44 30v42" stroke="#fff" strokeWidth="3" opacity=".35" strokeLinecap="round" />
  </g>),
  dumbbell: (c) => (<g>
    <rect x="24" y="45" width="52" height="10" rx="5" fill="#94A3B8" />
    <rect x="14" y="30" width="14" height="40" rx="4" fill={c} />
    <rect x="72" y="30" width="14" height="40" rx="4" fill={c} />
    <rect x="30" y="35" width="10" height="30" rx="3" fill={c} opacity=".8" />
    <rect x="60" y="35" width="10" height="30" rx="3" fill={c} opacity=".8" />
  </g>),
  mat: (c) => (<g>
    <path d="M16 44h68v32H16z" fill={c} />
    <path d="M20 48h60M20 72h60" stroke="#fff" strokeWidth="1.5" opacity=".5" />
    <ellipse cx="50" cy="44" rx="34" ry="7" fill={c} opacity=".7" />
    <ellipse cx="50" cy="44" rx="34" ry="7" fill="none" stroke="#0F172A" strokeWidth="1" opacity=".2" />
    <path d="M22 58c18 5 38 5 56 0" stroke="#fff" strokeWidth="1.5" fill="none" opacity=".45" />
  </g>),
  band: (c) => (<g>
    <path d="M28 26c24 4 24 44 0 48" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M46 24c26 5 26 47 0 52" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" opacity=".7" />
    <path d="M64 22c28 5 28 51 0 56" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" opacity=".45" />
  </g>),
  pushup: (c) => (<g>
    <rect x="18" y="54" width="26" height="16" rx="6" fill={c} />
    <rect x="56" y="54" width="26" height="16" rx="6" fill={c} />
    <path d="M24 54c0-8 2-12 7-12s7 4 7 12M62 54c0-8 2-12 7-12s7 4 7 12" stroke="#0F172A" strokeWidth="3" fill="none" opacity=".45" />
    <path d="M18 70h26M56 70h26" stroke="#0F172A" strokeWidth="3" opacity=".3" />
  </g>),
  kettlebell: (c) => (<g>
    <path d="M36 38c0-14 28-14 28 0" stroke="#0F172A" strokeWidth="7" fill="none" strokeLinecap="round" opacity=".75" />
    <path d="M28 48c0-7 8-10 22-10s22 3 22 10l4 26c0 6-12 10-26 10S24 80 24 74z" fill={c} />
    <path d="M30 60h40" stroke="#fff" strokeWidth="2" opacity=".5" />
  </g>),
  hoop: (c) => (<g>
    <ellipse cx="50" cy="32" rx="27" ry="8" fill="none" stroke={c} strokeWidth="5" />
    <path d="M25 35 32 70M38 36l3 34M50 37v34M62 36l-3 34M75 35l-7 35" stroke="#94A3B8" strokeWidth="1.5" />
    <path d="M30 54h40" stroke="#94A3B8" strokeWidth="1.3" />
    <rect x="47" y="40" width="6" height="44" rx="2" fill="#64748B" opacity=".7" />
  </g>),
  racket: (c) => (<g>
    <ellipse cx="50" cy="38" rx="22" ry="27" fill="none" stroke={c} strokeWidth="5" />
    <path d="M50 64v24" stroke="#0F172A" strokeWidth="7" strokeLinecap="round" opacity=".8" />
    <path d="M34 22v32M42 14v48M50 12v52M58 14v48M66 22v32M30 30h40M30 40h40M32 50h36" stroke="#CBD5E1" strokeWidth="1.2" />
    <rect x="45" y="76" width="10" height="12" rx="3" fill={c} opacity=".8" />
  </g>),
  shuttle: (c) => (<g>
    <path d="M28 22h44L58 58H42z" fill={c} opacity=".85" />
    <path d="M28 22 42 58M72 22 58 58M39 22l9 36M61 22l-9 36M50 22v36" stroke="#fff" strokeWidth="1" opacity=".6" />
    <path d="M40 58h20l-2 14H42z" fill="#EFEFE9" stroke="#CBD5E1" strokeWidth="1.5" />
    <path d="M28 22h44" stroke="#fff" strokeWidth="2" />
  </g>),
  bag: (c) => (<g>
    <path d="M20 40c0-8 6-14 14-14h32c8 0 14 6 14 14v32H20z" fill={c} />
    <path d="M36 26c0-8 5-12 14-12s14 4 14 12" stroke="#0F172A" strokeWidth="4" fill="none" opacity=".55" />
    <path d="M20 58h60" stroke="#fff" strokeWidth="2" opacity=".6" />
    <path d="M30 64h16v8H30z" fill="#0F172A" opacity=".35" />
  </g>),
  tent: (c) => (<g>
    <path d="M12 72 50 20l38 52z" fill={c} />
    <path d="M50 20v52" stroke="#fff" strokeWidth="2" opacity=".7" />
    <path d="M34 72 50 42l16 30z" fill="#0F172A" opacity=".45" />
    <path d="M8 72h84" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
  </g>),
  backpack: (c) => (<g>
    <path d="M28 30c0-10 8-16 22-16s22 6 22 16v46H28z" fill={c} />
    <path d="M36 24c0-6 5-9 14-9s14 3 14 9" stroke="#0F172A" strokeWidth="3" fill="none" opacity=".4" />
    <rect x="34" y="46" width="32" height="20" rx="4" fill="#0F172A" opacity=".3" />
    <path d="M28 60h44" stroke="#fff" strokeWidth="2" opacity=".6" />
  </g>),
  stove: (c) => (<g>
    <path d="M18 52h64l-6 22H24z" fill={c} />
    <path d="M28 52c0-9 8-14 22-14s22 5 22 14" fill="#94A3B8" opacity=".8" />
    <circle cx="50" cy="46" r="9" fill="#0F172A" opacity=".55" />
    <circle cx="50" cy="46" r="4" fill="#F59E0B" />
    <path d="M72 38h8v10h-8z" fill="#0F172A" opacity=".6" />
  </g>),
  light: (c) => (<g>
    <path d="M20 42h38v20H20z" fill={c} />
    <path d="M58 45h14l8 7-8 7H58z" fill="#0F172A" opacity=".75" />
    <circle cx="30" cy="52" r="7" fill="#FEF3C7" />
    <path d="M22 32c16-8 36-8 52 0" stroke="#64748B" strokeWidth="4" fill="none" strokeLinecap="round" />
  </g>),
  jacket: (c) => (<g>
    <path d="M36 20 22 28l-6 22 10 4 4-12v38h40V42l4 12 10-4-6-22-14-8-6 6H42z" fill={c} />
    <path d="M50 26v52" stroke="#0F172A" strokeWidth="2" opacity=".45" />
    <path d="M42 26c2 6 14 6 16 0" stroke="#fff" strokeWidth="2" fill="none" opacity=".7" />
    <rect x="38" y="50" width="10" height="8" rx="2" fill="#0F172A" opacity=".25" />
    <rect x="52" y="50" width="10" height="8" rx="2" fill="#0F172A" opacity=".25" />
  </g>),
  goggles: (c) => (<g>
    <path d="M18 44c8-8 56-8 64 0" stroke={c} strokeWidth="5" fill="none" />
    <path d="M22 42h24v18a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" fill="#38BDF8" opacity=".8" stroke={c} strokeWidth="3" />
    <path d="M54 42h24v18a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" fill="#38BDF8" opacity=".8" stroke={c} strokeWidth="3" />
    <path d="M46 48h8" stroke={c} strokeWidth="4" />
  </g>),
  swimwear: (c) => (<g>
    <path d="M28 26h44l-4 18-14 6-2 28h-8l-2-28-14-6z" fill={c} />
    <path d="M28 32h44" stroke="#fff" strokeWidth="3" opacity=".7" />
    <path d="M42 26c1 8 15 8 16 0" stroke="#fff" strokeWidth="2" fill="none" opacity=".6" />
  </g>),
  cap: (c) => (<g>
    <path d="M22 54c0-20 12-32 28-32s28 12 28 32z" fill={c} />
    <path d="M22 54h56c0 8-12 12-28 12s-28-4-28-12z" fill={c} opacity=".75" />
    <path d="M50 22v32M34 28c4 10 4 18 4 26M66 28c-4 10-4 18-4 26" stroke="#fff" strokeWidth="1.2" opacity=".45" />
    <path d="M78 58c8 0 12 4 10 10-8 2-14 0-18-4" fill={c} opacity=".7" />
  </g>),
  towel: (c) => (<g>
    <path d="M20 28h60v46H20z" fill="#E0F2FE" />
    <path d="M20 28h60v10H20z" fill={c} />
    <path d="M20 44h60M20 58h60" stroke={c} strokeWidth="2" opacity=".35" />
    <path d="M26 74h48" stroke="#94A3B8" strokeWidth="2" opacity=".5" />
  </g>),
  helmet: (c) => (<g>
    <path d="M20 58c0-22 13-36 30-36s30 14 30 36z" fill={c} />
    <path d="M16 58h68c0 6-15 10-34 10s-34-4-34-10z" fill="#0F172A" opacity=".55" />
    <path d="M38 30 34 56M50 24v34M62 30l4 26" stroke="#fff" strokeWidth="3" opacity=".55" />
    <path d="M30 68 22 80M70 68l8 12" stroke="#0F172A" strokeWidth="2" opacity=".5" />
  </g>),
  bicycle: (c) => (<g>
    <circle cx="24" cy="62" r="15" fill="none" stroke="#0F172A" strokeWidth="3" opacity=".65" />
    <circle cx="76" cy="62" r="15" fill="none" stroke="#0F172A" strokeWidth="3" opacity=".65" />
    <path d="M24 62 42 38h20l14 24M42 38 34 62h42M52 38l-6 24" stroke={c} strokeWidth="4" fill="none" strokeLinejoin="round" />
    <path d="M36 32h12M64 32h10" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
  </g>),
  gloves: (c) => (<g>
    <path d="M28 56c0-18 4-30 10-30s6 10 6 16V26c0-5 8-5 8 0v18c0-7 8-7 8 0v16c0 16-8 24-20 24-10 0-12-12-12-28z" fill={c} />
    <path d="M28 58h44" stroke="#fff" strokeWidth="3" opacity=".55" />
    <path d="M36 74h26" stroke="#0F172A" strokeWidth="2" opacity=".35" />
  </g>),
  rope: (c) => (<g>
    <rect x="16" y="30" width="10" height="30" rx="5" fill={c} />
    <rect x="74" y="30" width="10" height="30" rx="5" fill={c} />
    <path d="M21 46c0 28 58 28 58 0" stroke="#0F172A" strokeWidth="3" fill="none" opacity=".55" />
    <path d="M21 46c0-18 58-18 58 0" stroke={c} strokeWidth="3" fill="none" />
  </g>),
};

export default function ProductImage({ slug, zoom = 1 }: { slug: string; zoom?: number }) {
  const p = products.find((x) => x.slug === slug);
  const [failed, setFailed] = useState(false);
  if (p?.image && !failed) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <Image src={p.image} alt={p.name} fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover"
          style={{ transform: zoom === 1 ? undefined : `scale(${zoom})` }}
          onError={() => setFailed(true)} />
      </div>
    );
  }
  const draw = scenes[p?.art ?? "shoe"] ?? scenes.shoe;
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={p?.name ?? "Foto produk"} className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="100" height="100" fill="#EEF3FB" />
      <circle cx="78" cy="20" r="28" fill="#DCE8FA" />
      <rect y="80" width="100" height="20" fill="#DFE8F5" />
      <g transform={`translate(${50 - 50 * zoom} ${52 - 52 * zoom}) scale(${zoom})`}>
        <ellipse cx="50" cy="84" rx="34" ry="3.5" fill="#0F172A" opacity=".12" />
        {draw(p?.tone ?? "#010B16")}
      </g>
    </svg>
  );
}
