import fs from "node:fs";
import path from "node:path";

const publicImagesDir = path.resolve(import.meta.dirname, "..", "public", "images");
const categoriesDir = path.join(publicImagesDir, "categories");
const productsDir = path.join(publicImagesDir, "products");

fs.mkdirSync(categoriesDir, { recursive: true });
fs.mkdirSync(productsDir, { recursive: true });

function wrapProductSvg({ bg1, bg2, accent, label, badge, artwork }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${bg1}" />
      <stop offset="100%" stop-color="${bg2}" />
    </linearGradient>
    <radialGradient id="spot" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </radialGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity="0.14" />
    </filter>
  </defs>
  <rect width="400" height="300" rx="18" fill="url(#bg)" />
  <circle cx="345" cy="48" r="76" fill="${accent}" fill-opacity="0.12" />
  <circle cx="54" cy="256" r="64" fill="${accent}" fill-opacity="0.10" />
  <ellipse cx="200" cy="142" rx="145" ry="105" fill="url(#spot)" />
  <ellipse cx="200" cy="236" rx="92" ry="14" fill="#0F172A" fill-opacity="0.10" />
  <g filter="url(#shadow)">
    ${artwork}
  </g>
  <rect x="20" y="20" width="96" height="24" rx="12" fill="#FFFFFF" fill-opacity="0.88" />
  <text x="68" y="36" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="700" fill="${accent}">${badge}</text>
  <text x="200" y="276" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#1E293B">${label}</text>
</svg>`;
}

const productArtwork = {
  smartphone: {
    bg1: "#EFF6FF",
    bg2: "#DBEAFE",
    accent: "#2563EB",
    badge: "ELECTRONICS",
    label: "Pro Smartphone",
    artwork: `
      <rect x="150" y="48" width="100" height="184" rx="18" fill="#0F172A" />
      <rect x="156" y="54" width="88" height="172" rx="13" fill="url(#phoneScreen)" />
      <defs>
        <linearGradient id="phoneScreen" x1="156" y1="54" x2="244" y2="226" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38BDF8" />
          <stop offset="55%" stop-color="#6366F1" />
          <stop offset="100%" stop-color="#EC4899" />
        </linearGradient>
      </defs>
      <rect x="184" y="60" width="32" height="7" rx="3.5" fill="#0F172A" />
      <rect x="166" y="84" width="68" height="36" rx="8" fill="#FFFFFF" fill-opacity="0.22" />
      <circle cx="182" cy="142" r="10" fill="#FFFFFF" fill-opacity="0.3" />
      <circle cx="212" cy="142" r="10" fill="#FFFFFF" fill-opacity="0.3" />
      <rect x="166" y="166" width="68" height="42" rx="8" fill="#FFFFFF" fill-opacity="0.18" />
    `,
  },
  ultrabook: {
    bg1: "#EEF2FF",
    bg2: "#E0E7FF",
    accent: "#4F46E5",
    badge: "ELECTRONICS",
    label: "Ultra-Slim Laptop",
    artwork: `
      <rect x="110" y="64" width="180" height="114" rx="10" fill="#1E293B" />
      <rect x="118" y="72" width="164" height="98" rx="5" fill="#3B82F6" />
      <path d="M118 145 L175 102 L225 135 L258 112 L282 130 L282 170 L118 170 Z" fill="#6366F1" fill-opacity="0.65" />
      <circle cx="150" cy="96" r="12" fill="#FDE047" fill-opacity="0.9" />
      <path d="M90 180 H310 L294 214 H106 Z" fill="#CBD5E1" />
      <rect x="122" y="186" width="156" height="12" rx="2" fill="#64748B" />
      <rect x="174" y="201" width="52" height="9" rx="2" fill="#94A3B8" />
    `,
  },
  "wireless-earbuds": {
    bg1: "#F0F9FF",
    bg2: "#E0F2FE",
    accent: "#0284C7",
    badge: "AUDIO",
    label: "Wireless Earbuds",
    artwork: `
      <rect x="136" y="102" width="128" height="106" rx="34" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3" />
      <path d="M136 142 H264" stroke="#E2E8F0" stroke-width="3" />
      <circle cx="200" cy="160" r="5" fill="#22C55E" />
      <rect x="158" y="72" width="32" height="48" rx="16" fill="#0F172A" />
      <rect x="166" y="112" width="14" height="32" rx="7" fill="#1E293B" />
      <circle cx="170" cy="90" r="7" fill="#38BDF8" />
      <rect x="210" y="72" width="32" height="48" rx="16" fill="#0F172A" />
      <rect x="220" y="112" width="14" height="32" rx="7" fill="#1E293B" />
      <circle cx="230" cy="90" r="7" fill="#38BDF8" />
    `,
  },
  "mirrorless-camera": {
    bg1: "#F8FAFC",
    bg2: "#E2E8F0",
    accent: "#334155",
    badge: "CAMERAS",
    label: "Mirrorless Camera",
    artwork: `
      <rect x="116" y="96" width="168" height="114" rx="14" fill="#1E293B" />
      <rect x="162" y="78" width="68" height="22" rx="6" fill="#334155" />
      <rect x="132" y="86" width="22" height="10" rx="3" fill="#94A3B8" />
      <circle cx="262" cy="112" r="7" fill="#EF4444" />
      <circle cx="200" cy="153" r="46" fill="#475569" stroke="#CBD5E1" stroke-width="5" />
      <circle cx="200" cy="153" r="32" fill="#0F172A" />
      <circle cx="200" cy="153" r="20" fill="#1D4ED8" />
      <circle cx="190" cy="143" r="6" fill="#93C5FD" fill-opacity="0.8" />
    `,
  },
  smartwatch: {
    bg1: "#ECFEFF",
    bg2: "#CFFAFE",
    accent: "#0891B2",
    badge: "WEARABLES",
    label: "Smartwatch Series",
    artwork: `
      <rect x="172" y="44" width="56" height="46" rx="10" fill="#1E293B" />
      <rect x="172" y="190" width="56" height="46" rx="10" fill="#1E293B" />
      <rect x="150" y="84" width="100" height="112" rx="26" fill="#334155" stroke="#94A3B8" stroke-width="4" />
      <rect x="160" y="94" width="80" height="92" rx="18" fill="#0F172A" />
      <circle cx="200" cy="140" r="26" stroke="#06B6D4" stroke-width="6" stroke-dasharray="120 44" />
      <circle cx="200" cy="140" r="16" stroke="#EC4899" stroke-width="5" stroke-dasharray="78 30" />
      <rect x="250" y="120" width="8" height="20" rx="4" fill="#64748B" />
    `,
  },
  tablet: {
    bg1: "#F5F3FF",
    bg2: "#EDE9FE",
    accent: "#7C3AED",
    badge: "ELECTRONICS",
    label: "Pro Display Tablet",
    artwork: `
      <rect x="114" y="64" width="172" height="156" rx="14" fill="#0F172A" />
      <rect x="124" y="74" width="152" height="136" rx="8" fill="#FFFFFF" />
      <rect x="134" y="84" width="64" height="54" rx="6" fill="#8B5CF6" />
      <rect x="206" y="84" width="60" height="24" rx="6" fill="#EC4899" />
      <rect x="206" y="114" width="60" height="24" rx="6" fill="#38BDF8" />
      <rect x="134" y="148" width="132" height="50" rx="6" fill="#F1F5F9" />
      <rect x="144" y="160" width="86" height="8" rx="4" fill="#CBD5E1" />
      <rect x="144" y="176" width="110" height="8" rx="4" fill="#E2E8F0" />
    `,
  },
  "cotton-tee": {
    bg1: "#FFF1F2",
    bg2: "#FFE4E6",
    accent: "#E11D48",
    badge: "APPAREL",
    label: "Classic Cotton Tee",
    artwork: `
      <path d="M156 68 L112 92 L128 130 L150 120 L150 220 H250 L250 120 L272 130 L288 92 L244 68 C230 82 170 82 156 68 Z" fill="#FB7185" />
      <path d="M174 68 C184 86 216 86 226 68" stroke="#BE123C" stroke-width="5" fill="none" />
      <rect x="210" y="114" width="24" height="28" rx="4" fill="#F43F5E" />
    `,
  },
  windbreaker: {
    bg1: "#FFF7ED",
    bg2: "#FFEDD5",
    accent: "#EA580C",
    badge: "OUTERWEAR",
    label: "All-Weather Windbreaker",
    artwork: `
      <path d="M164 62 L108 98 L120 176 L146 172 L150 122 L150 222 H250 L250 122 L254 172 L280 176 L292 98 L236 62 Z" fill="#0F766E" />
      <path d="M164 62 H236 L224 88 H176 Z" fill="#F97316" />
      <path d="M200 88 V222" stroke="#FFFFFF" stroke-width="4" />
      <rect x="150" y="142" width="100" height="32" fill="#F97316" fill-opacity="0.88" />
    `,
  },
  "running-shoes": {
    bg1: "#FEF2F2",
    bg2: "#FEE2E2",
    accent: "#DC2626",
    badge: "FOOTWEAR",
    label: "Velocity Running Shoes",
    artwork: `
      <path d="M96 172 C110 140 144 126 174 112 L206 138 C230 150 264 152 296 164 C308 170 308 192 294 196 H102 C88 196 86 182 96 172 Z" fill="#EF4444" />
      <path d="M92 186 H302 C304 198 294 206 278 206 H104 C90 206 86 196 92 186 Z" fill="#FFFFFF" />
      <path d="M138 158 C178 168 228 164 270 154" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
      <line x1="176" y1="126" x2="196" y2="118" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
      <line x1="186" y1="136" x2="206" y2="128" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
    `,
  },
  "slim-jeans": {
    bg1: "#EFF6FF",
    bg2: "#E0E7FF",
    accent: "#1D4ED8",
    badge: "DENIM",
    label: "Tailored Slim Jeans",
    artwork: `
      <path d="M148 58 H252 L264 226 H218 L200 124 L182 226 H136 Z" fill="#1E40AF" />
      <rect x="148" y="58" width="104" height="16" rx="2" fill="#1E3A8A" />
      <circle cx="200" cy="66" r="4" fill="#F59E0B" />
      <path d="M150 92 C168 92 174 82 176 74" stroke="#93C5FD" stroke-width="3" fill="none" />
      <path d="M250 92 C232 92 226 82 224 74" stroke="#93C5FD" stroke-width="3" fill="none" />
    `,
  },
  hoodie: {
    bg1: "#FDF4FF",
    bg2: "#FAE8FF",
    accent: "#A21CAF",
    badge: "APPAREL",
    label: "Fleece Pullover Hoodie",
    artwork: `
      <path d="M164 60 C164 42 236 42 236 60 L292 98 L272 178 L248 172 L248 224 H152 L152 172 L128 178 L108 98 Z" fill="#7E22CE" />
      <path d="M174 62 C188 86 212 86 226 62 C216 44 184 44 174 62 Z" fill="#581C87" />
      <rect x="166" y="164" width="68" height="42" rx="10" fill="#6B21A8" />
      <line x1="190" y1="80" x2="190" y2="122" stroke="#F5D0FE" stroke-width="3.5" stroke-linecap="round" />
      <line x1="210" y1="80" x2="210" y2="122" stroke="#F5D0FE" stroke-width="3.5" stroke-linecap="round" />
    `,
  },
  "chino-pants": {
    bg1: "#FEFCE8",
    bg2: "#FEF3C7",
    accent: "#B45309",
    badge: "APPAREL",
    label: "Modern Chino Pants",
    artwork: `
      <path d="M150 58 H250 L262 226 H216 L200 122 L184 226 H138 Z" fill="#D97706" />
      <rect x="150" y="58" width="100" height="16" fill="#92400E" />
      <line x1="168" y1="90" x2="160" y2="218" stroke="#FDE68A" stroke-width="2" stroke-opacity="0.6" />
      <line x1="232" y1="90" x2="240" y2="218" stroke="#FDE68A" stroke-width="2" stroke-opacity="0.6" />
    `,
  },
  "desk-lamp": {
    bg1: "#FFFBEB",
    bg2: "#FEF3C7",
    accent: "#D97706",
    badge: "LIGHTING",
    label: "Architect Desk Lamp",
    artwork: `
      <ellipse cx="200" cy="216" rx="44" ry="12" fill="#1E293B" />
      <path d="M196 212 L152 132 L212 78" stroke="#475569" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <path d="M198 72 L254 96 L232 132 L186 106 Z" fill="#F59E0B" />
      <polygon points="196,112 238,132 274,210 166,210" fill="#FDE047" fill-opacity="0.28" />
    `,
  },
  "coffee-maker": {
    bg1: "#FAF5FF",
    bg2: "#F3E8FF",
    accent: "#6D28D9",
    badge: "KITCHEN",
    label: "Artisan Coffee Maker",
    artwork: `
      <rect x="142" y="68" width="116" height="154" rx="14" fill="#334155" />
      <rect x="158" y="114" width="84" height="86" rx="6" fill="#F8FAFC" />
      <rect x="166" y="130" width="68" height="62" rx="12" fill="#78350F" />
      <rect x="166" y="130" width="68" height="22" rx="6" fill="#E2E8F0" fill-opacity="0.55" />
      <rect x="156" y="80" width="88" height="22" rx="6" fill="#0F172A" />
      <circle cx="182" cy="91" r="4" fill="#22C55E" />
      <path d="M234 148 H250 V176 H234" stroke="#1E293B" stroke-width="6" fill="none" />
    `,
  },
  "accent-chair": {
    bg1: "#F0FDF4",
    bg2: "#DCFCE7",
    accent: "#15803D",
    badge: "FURNITURE",
    label: "Nordic Accent Chair",
    artwork: `
      <path d="M144 76 C144 64 256 64 256 76 L264 146 C264 162 248 168 236 168 H164 C152 168 136 162 136 146 Z" fill="#16A34A" />
      <rect x="144" y="144" width="112" height="24" rx="10" fill="#15803D" />
      <line x1="164" y1="168" x2="146" y2="224" stroke="#92400E" stroke-width="9" stroke-linecap="round" />
      <line x1="236" y1="168" x2="254" y2="224" stroke="#92400E" stroke-width="9" stroke-linecap="round" />
    `,
  },
  "ceramic-vase": {
    bg1: "#FFF7ED",
    bg2: "#FFEDD5",
    accent: "#C2410C",
    badge: "DECOR",
    label: "Handcrafted Ceramic Vase",
    artwork: `
      <path d="M196 102 C180 76 162 64 150 56" stroke="#16A34A" stroke-width="4" stroke-linecap="round" />
      <ellipse cx="160" cy="64" rx="14" ry="7" transform="rotate(-25 160 64)" fill="#22C55E" />
      <path d="M204 102 C220 72 238 60 248 52" stroke="#15803D" stroke-width="4" stroke-linecap="round" />
      <ellipse cx="238" cy="62" rx="14" ry="7" transform="rotate(28 238 62)" fill="#4ADE80" />
      <path d="M178 100 H222 L214 126 C244 144 248 202 224 222 H176 C152 202 156 144 186 126 Z" fill="#EA580C" />
      <ellipse cx="186" cy="166" rx="8" ry="26" fill="#FDBA74" fill-opacity="0.5" />
    `,
  },
  bookshelf: {
    bg1: "#FEFCE8",
    bg2: "#FEF9C3",
    accent: "#A16207",
    badge: "FURNITURE",
    label: "Oak Studio Bookshelf",
    artwork: `
      <rect x="130" y="54" width="140" height="172" rx="6" fill="#B45309" />
      <rect x="140" y="64" width="120" height="44" fill="#FEF3C7" />
      <rect x="140" y="116" width="120" height="44" fill="#FEF3C7" />
      <rect x="140" y="168" width="120" height="44" fill="#FEF3C7" />
      <rect x="148" y="74" width="14" height="34" fill="#2563EB" />
      <rect x="164" y="78" width="12" height="30" fill="#EF4444" />
      <rect x="178" y="72" width="16" height="36" fill="#10B981" />
      <rect x="216" y="126" width="14" height="34" fill="#F59E0B" />
      <rect x="232" y="122" width="16" height="38" fill="#6366F1" />
      <rect x="150" y="178" width="44" height="34" rx="4" fill="#D97706" />
    `,
  },
  blender: {
    bg1: "#ECFDF5",
    bg2: "#D1FAE5",
    accent: "#059669",
    badge: "KITCHEN",
    label: "High-Speed Blender",
    artwork: `
      <path d="M160 66 H240 L228 164 H172 Z" fill="#E2E8F0" fill-opacity="0.88" stroke="#94A3B8" stroke-width="3" />
      <path d="M167 98 H233 L227 160 H173 Z" fill="#F43F5E" fill-opacity="0.82" />
      <rect x="156" y="56" width="88" height="14" rx="6" fill="#0F172A" />
      <rect x="162" y="164" width="76" height="58" rx="10" fill="#1E293B" />
      <circle cx="200" cy="193" r="14" fill="#10B981" />
      <circle cx="200" cy="193" r="6" fill="#FFFFFF" />
    `,
  },
  "dumbbell-set": {
    bg1: "#ECFEFF",
    bg2: "#E0F2FE",
    accent: "#0284C7",
    badge: "FITNESS",
    label: "Hex Dumbbell Set",
    artwork: `
      <rect x="148" y="132" width="104" height="18" rx="6" fill="#94A3B8" />
      <rect x="114" y="100" width="22" height="82" rx="6" fill="#1E293B" />
      <rect x="136" y="110" width="16" height="62" rx="4" fill="#0284C7" />
      <rect x="264" y="100" width="22" height="82" rx="6" fill="#1E293B" />
      <rect x="248" y="110" width="16" height="62" rx="4" fill="#0284C7" />
    `,
  },
  "hiking-backpack": {
    bg1: "#F0FDF4",
    bg2: "#DCFCE7",
    accent: "#16A34A",
    badge: "OUTDOOR",
    label: "Trail Hiking Backpack",
    artwork: `
      <rect x="144" y="68" width="112" height="154" rx="28" fill="#15803D" />
      <path d="M144 106 C178 122 222 122 256 106" stroke="#14532D" stroke-width="5" fill="none" />
      <rect x="160" y="138" width="80" height="62" rx="14" fill="#22C55E" />
      <rect x="172" y="110" width="10" height="28" rx="3" fill="#FACC15" />
      <rect x="218" y="110" width="10" height="28" rx="3" fill="#FACC15" />
      <path d="M180 68 V54 H220 V68" stroke="#14532D" stroke-width="7" stroke-linecap="round" fill="none" />
    `,
  },
  "road-helmet": {
    bg1: "#FEF2F2",
    bg2: "#FEE2E2",
    accent: "#E11D48",
    badge: "CYCLING",
    label: "Aero Road Helmet",
    artwork: `
      <path d="M118 164 C118 104 162 76 210 76 C260 76 292 114 290 164 L276 172 H126 Z" fill="#2563EB" />
      <path d="M126 164 H284 L276 180 H134 Z" fill="#0F172A" />
      <rect x="156" y="102" width="34" height="16" rx="8" fill="#FFFFFF" fill-opacity="0.88" />
      <rect x="206" y="102" width="38" height="16" rx="8" fill="#FFFFFF" fill-opacity="0.88" />
      <path d="M168 180 L186 218 L214 180" stroke="#475569" stroke-width="5" fill="none" />
    `,
  },
  "yoga-mat": {
    bg1: "#F5F3FF",
    bg2: "#EDE9FE",
    accent: "#7C3AED",
    badge: "YOGA",
    label: "Pro Grip Yoga Mat",
    artwork: `
      <rect x="118" y="116" width="164" height="64" rx="32" fill="#8B5CF6" />
      <ellipse cx="146" cy="148" rx="22" ry="32" fill="#6D28D9" />
      <ellipse cx="146" cy="148" rx="12" ry="18" fill="#DDD6FE" />
      <ellipse cx="146" cy="148" rx="5" ry="8" fill="#4C1D95" />
      <rect x="190" y="116" width="10" height="64" fill="#FDE047" />
      <rect x="234" y="116" width="10" height="64" fill="#FDE047" />
    `,
  },
  "water-bottle": {
    bg1: "#ECFEFF",
    bg2: "#CFFAFE",
    accent: "#0891B2",
    badge: "OUTDOOR",
    label: "Insulated Water Bottle",
    artwork: `
      <rect x="180" y="48" width="40" height="22" rx="6" fill="#0F172A" />
      <path d="M188 48 C188 36 212 36 212 48" stroke="#0F172A" stroke-width="5" fill="none" />
      <path d="M178 70 H222 L234 98 V212 C234 222 226 228 216 228 H184 C174 228 166 222 166 212 V98 Z" fill="#06B6D4" />
      <rect x="176" y="110" width="12" height="96" rx="6" fill="#FFFFFF" fill-opacity="0.35" />
    `,
  },
  "resistance-bands": {
    bg1: "#FFF1F2",
    bg2: "#FFE4E6",
    accent: "#E11D48",
    badge: "FITNESS",
    label: "Pro Resistance Bands",
    artwork: `
      <ellipse cx="168" cy="148" rx="44" ry="62" stroke="#F43F5E" stroke-width="18" fill="none" />
      <ellipse cx="204" cy="148" rx="44" ry="62" stroke="#3B82F6" stroke-width="18" fill="none" />
      <ellipse cx="238" cy="148" rx="44" ry="62" stroke="#10B981" stroke-width="18" fill="none" />
    `,
  },
};

for (const [slug, cfg] of Object.entries(productArtwork)) {
  fs.writeFileSync(path.join(productsDir, `${slug}.svg`), wrapProductSvg(cfg), "utf-8");
}

const categoryCards = {
  electronics: {
    bg1: "#1E3A8A",
    bg2: "#2563EB",
    pill: "#DBEAFE",
    pillText: "#1E40AF",
    title: "Electronics",
    sub: "Mobile, Laptops, Audio & Cameras",
    art: `
      <rect x="275" y="54" width="142" height="94" rx="10" fill="#0F172A" />
      <rect x="282" y="61" width="128" height="80" rx="5" fill="#60A5FA" />
      <rect x="258" y="150" width="176" height="14" rx="6" fill="#E2E8F0" />
      <rect x="236" y="102" width="54" height="96" rx="10" fill="#1E293B" stroke="#93C5FD" stroke-width="2" />
      <rect x="242" y="108" width="42" height="82" rx="6" fill="#818CF8" />
      <circle cx="408" cy="186" r="24" fill="#38BDF8" />
    `,
  },
  clothing: {
    bg1: "#9F1239",
    bg2: "#E11D48",
    pill: "#FFE4E6",
    pillText: "#9F1239",
    title: "Clothing",
    sub: "Tees, Hoodies, Outerwear & Shoes",
    art: `
      <path d="M318 60 L276 86 L290 124 L310 116 L310 202 H396 L396 116 L416 124 L430 86 L388 60 C372 74 334 74 318 60 Z" fill="#FDA4AF" />
      <path d="M250 198 C264 176 292 174 316 184 L334 202 H246 Z" fill="#FFFFFF" />
      <circle cx="406" cy="182" r="28" fill="#FB7185" fill-opacity="0.6" />
    `,
  },
  home: {
    bg1: "#92400E",
    bg2: "#D97706",
    pill: "#FEF3C7",
    pillText: "#92400E",
    title: "Home & Living",
    sub: "Lighting, Kitchen, Furniture & Decor",
    art: `
      <ellipse cx="364" cy="198" rx="44" ry="10" fill="#0F172A" fill-opacity="0.25" />
      <path d="M358 194 L332 126 L372 86" stroke="#FEF3C7" stroke-width="8" stroke-linecap="round" fill="none" />
      <path d="M362 80 L414 102 L396 132 L352 108 Z" fill="#FDE047" />
      <rect x="282" y="138" width="44" height="62" rx="10" fill="#FDBA74" />
      <circle cx="304" cy="138" r="14" fill="#22C55E" />
    `,
  },
  sports: {
    bg1: "#065F46",
    bg2: "#059669",
    pill: "#D1FAE5",
    pillText: "#065F46",
    title: "Sports & Outdoor",
    sub: "Fitness, Hiking, Cycling & Yoga",
    art: `
      <rect x="304" y="74" width="90" height="122" rx="22" fill="#34D399" />
      <rect x="318" y="128" width="62" height="48" rx="10" fill="#A7F3D0" />
      <rect x="242" y="156" width="54" height="12" rx="4" fill="#E2E8F0" />
      <rect x="230" y="140" width="16" height="44" rx="4" fill="#0F172A" />
      <rect x="292" y="140" width="16" height="44" rx="4" fill="#0F172A" />
    `,
  },
};

for (const [slug, cat] of Object.entries(categoryCards)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" fill="none">
  <defs>
    <linearGradient id="cbg" x1="0" y1="0" x2="480" y2="260" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${cat.bg1}" />
      <stop offset="100%" stop-color="${cat.bg2}" />
    </linearGradient>
  </defs>
  <rect width="480" height="260" rx="18" fill="url(#cbg)" />
  <circle cx="430" cy="40" r="90" fill="#FFFFFF" fill-opacity="0.08" />
  <circle cx="60" cy="230" r="80" fill="#FFFFFF" fill-opacity="0.06" />
  ${cat.art}
  <rect x="28" y="34" width="112" height="26" rx="13" fill="${cat.pill}" />
  <text x="84" y="51" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="${cat.pillText}">CATEGORY</text>
  <text x="28" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="800" fill="#FFFFFF">${cat.title}</text>
  <text x="28" y="144" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#F8FAFC" fill-opacity="0.9">${cat.sub}</text>
</svg>`;
  fs.writeFileSync(path.join(categoriesDir, `${slug}.svg`), svg, "utf-8");
}

const heroBanner = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 380" fill="none">
  <defs>
    <linearGradient id="hbg" x1="0" y1="0" x2="560" y2="380" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1E40AF" />
      <stop offset="55%" stop-color="#2563EB" />
      <stop offset="100%" stop-color="#0EA5E9" />
    </linearGradient>
  </defs>
  <rect width="560" height="380" rx="24" fill="url(#hbg)" />
  <circle cx="480" cy="70" r="120" fill="#FFFFFF" fill-opacity="0.10" />
  <circle cx="90" cy="330" r="100" fill="#FFFFFF" fill-opacity="0.08" />

  <!-- Floating product card 1: Electronics -->
  <rect x="34" y="36" width="232" height="146" rx="16" fill="#FFFFFF" fill-opacity="0.96" />
  <rect x="52" y="54" width="54" height="96" rx="10" fill="#0F172A" />
  <rect x="57" y="60" width="44" height="84" rx="6" fill="#6366F1" />
  <circle cx="156" cy="94" r="24" fill="#DBEAFE" />
  <rect x="132" y="128" width="108" height="10" rx="5" fill="#1E293B" />
  <rect x="132" y="144" width="76" height="8" rx="4" fill="#64748B" />

  <!-- Floating product card 2: Clothing -->
  <rect x="294" y="36" width="232" height="146" rx="16" fill="#FFFFFF" fill-opacity="0.96" />
  <path d="M358 58 L326 78 L336 108 L352 102 L352 158 H418 L418 102 L434 108 L444 78 L412 58 C400 68 370 68 358 58 Z" fill="#FB7185" />
  <rect x="444" y="132" width="58" height="22" rx="11" fill="#FFE4E6" />
  <text x="473" y="147" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#E11D48">NEW</text>

  <!-- Floating product card 3: Home -->
  <rect x="34" y="200" width="232" height="144" rx="16" fill="#FFFFFF" fill-opacity="0.96" />
  <path d="M88 318 L66 264 L100 228" stroke="#475569" stroke-width="7" stroke-linecap="round" fill="none" />
  <path d="M92 222 L134 240 L118 266 L84 246 Z" fill="#F59E0B" />
  <rect x="150" y="242" width="88" height="12" rx="6" fill="#0F172A" />
  <rect x="150" y="262" width="72" height="8" rx="4" fill="#64748B" />
  <rect x="150" y="286" width="74" height="24" rx="8" fill="#FEF3C7" />
  <text x="187" y="302" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309">HOME</text>

  <!-- Floating product card 4: Sports -->
  <rect x="294" y="200" width="232" height="144" rx="16" fill="#FFFFFF" fill-opacity="0.96" />
  <rect x="322" y="226" width="64" height="92" rx="16" fill="#16A34A" />
  <rect x="332" y="264" width="44" height="36" rx="8" fill="#86EFAC" />
  <rect x="404" y="242" width="94" height="12" rx="6" fill="#0F172A" />
  <rect x="404" y="262" width="76" height="8" rx="4" fill="#64748B" />
  <rect x="404" y="286" width="74" height="24" rx="8" fill="#DCFCE7" />
  <text x="441" y="302" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#15803D">SPORTS</text>
</svg>`;
fs.writeFileSync(path.join(publicImagesDir, "hero-banner.svg"), heroBanner, "utf-8");

const aboutShowcase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 260" fill="none">
  <defs>
    <linearGradient id="abg" x1="0" y1="0" x2="720" y2="260" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0F172A" />
      <stop offset="55%" stop-color="#1E3A8A" />
      <stop offset="100%" stop-color="#2563EB" />
    </linearGradient>
  </defs>
  <rect width="720" height="260" rx="20" fill="url(#abg)" />
  <circle cx="640" cy="44" r="96" fill="#38BDF8" fill-opacity="0.16" />
  <circle cx="80" cy="224" r="76" fill="#60A5FA" fill-opacity="0.12" />
  <rect x="40" y="42" width="190" height="176" rx="16" fill="#FFFFFF" fill-opacity="0.10" stroke="#FFFFFF" stroke-opacity="0.18" />
  <text x="64" y="102" font-family="system-ui, sans-serif" font-size="38" font-weight="800" fill="#FFFFFF">6,050+</text>
  <text x="64" y="132" font-family="system-ui, sans-serif" font-size="14" fill="#BFDBFE">Curated Catalog Items</text>
  <text x="64" y="176" font-family="system-ui, sans-serif" font-size="12" fill="#93C5FD">4 Core Departments</text>

  <rect x="264" y="42" width="190" height="176" rx="16" fill="#FFFFFF" fill-opacity="0.10" stroke="#FFFFFF" stroke-opacity="0.18" />
  <text x="288" y="102" font-family="system-ui, sans-serif" font-size="38" font-weight="800" fill="#38BDF8">24/7</text>
  <text x="288" y="132" font-family="system-ui, sans-serif" font-size="14" fill="#BFDBFE">SSR, ISR &amp; REST API</text>
  <text x="288" y="176" font-family="system-ui, sans-serif" font-size="12" fill="#93C5FD">Next.js App Router</text>

  <rect x="488" y="42" width="192" height="176" rx="16" fill="#FFFFFF" fill-opacity="0.10" stroke="#FFFFFF" stroke-opacity="0.18" />
  <text x="512" y="102" font-family="system-ui, sans-serif" font-size="38" font-weight="800" fill="#4ADE80">100%</text>
  <text x="512" y="132" font-family="system-ui, sans-serif" font-size="14" fill="#BFDBFE">Role-Based Security</text>
  <text x="512" y="176" font-family="system-ui, sans-serif" font-size="12" fill="#93C5FD">NextAuth &amp; Zod Validation</text>
</svg>`;
fs.writeFileSync(path.join(publicImagesDir, "about-showcase.svg"), aboutShowcase, "utf-8");

console.log("Generated hero, about, 4 category, and 24 product SVG images.");
