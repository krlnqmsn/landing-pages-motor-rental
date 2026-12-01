"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF - Motorcycle Rental Cavite
Mark: a shield badge. Gold "CAVITE" plaque with two navy stars, a navy panel reading
MOTORCYCLE (white, heavy condensed caps) and RENTAL (gold outline caps), a gold
classic motorcycle, and a chevron-pointed base. The chamfered corners and the
downward chevron are the signature motif (used on buttons, photos and section edges).
Colors (sampled from logo):
  Gold  #F2C400 - action (buttons) and highlights
  Navy  #171A30 - surfaces (dark sections, nav, footer)
  White #FFFFFF - text on navy
  Paper #F7F4EA - light surfaces (navy-tinted-warm neutral)
Personality: Rugged, Dependable, Local. Style: badge-like, bold, slightly retro.
Fonts: Barlow Condensed (display, matches the logo letterforms), Barlow (body).
Avoid: purple/blue gradients, neon, glass effects, emoji icons, chrome/silver,
       racing or stunt imagery, centered-everything layouts, booking widgets.
*/

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";

const fDisplay = Barlow_Condensed({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--mr-f-display",
  display: "swap",
  fallback: ["Arial Narrow", "Impact", "sans-serif"],
});
const fBody = Barlow({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--mr-f-body",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// Helper for Unsplash photo IDs (the ID is the last part of an Unsplash photo page link).
const UNSPLASH = (id: string) => `https://unsplash.com/photos/${id}/download?force=true&w=1400`;

// ===== LOGO =====
const LOGO = {
  label: "Brand logo (navbar, footer, favicon, loading screen)",
  url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.99422-6/764845099_1662251568169262_5333249106382292777_n.png?stp=dst-jpg_tt6&cstp=mx960x960&ctp=s960x960&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=IYv5-ufOMiEQ7kNvwGOSZnk&_nc_oc=AdpWstiKZgsbODqyd37U8kHbhi8qutN5mUfocL2qXNwCPKG4WJ49pwMwf1GIop6nBmI&_nc_zt=14&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=bN2tyrXb8dZh2PHxmc2CDw&_nc_ss=7b389&oh=00_AQUx1FEyud2yaaXnG_ytqONp1_v700GFdK1eDxaru9h_yw&oe=6B12FEFF",
};

// ===== SITE IMAGES =====
const SITE_IMAGES = {
  hero: { label: "HERO - scooter parked on an empty winding road", url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.99422-6/764845099_1662251568169262_5333249106382292777_n.png?stp=dst-jpg_tt6&cstp=mx960x960&ctp=s960x960&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=IYv5-ufOMiEQ7kNvwGOSZnk&_nc_oc=AdpWstiKZgsbODqyd37U8kHbhi8qutN5mUfocL2qXNwCPKG4WJ49pwMwf1GIop6nBmI&_nc_zt=14&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=bN2tyrXb8dZh2PHxmc2CDw&_nc_ss=7b389&oh=00_AQUx1FEyud2yaaXnG_ytqONp1_v700GFdK1eDxaru9h_yw&oe=6B12FEFF" },
  about: { label: "ABOUT US - white scooter parked, shop/garage feel", url: UNSPLASH("3bFdHpV6Xc0") },
  whyUs: { label: "WHY CHOOSE US - rider on a motorcycle between buildings", url: UNSPLASH("RT6CGt4YV4k") },
  contact: { label: "CONTACT - pickup location scooter on grass", url: "https://i.pinimg.com/736x/06/1d/e1/061de101e74efb7afbfa42e6e1760978.jpg" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  "click-125": { label: "MOTORCYCLE - Honda Click 125 (scooter)", url: "https://i.pinimg.com/736x/61/05/42/610542fad36a1e80c809ce74c0574860.jpg" },
  "nmax-155": { label: "MOTORCYCLE - Yamaha NMAX 155 (scooter)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "raider-150": { label: "MOTORCYCLE - Suzuki Raider R150 (underbone)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "sniper-155": { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone)", url: "https://i.pinimg.com/736x/0c/e2/12/0ce2124a975352f52d3c4e5274d057be.jpg" },
  "cb500x": { label: "MOTORCYCLE - Honda CB500X (big bike)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "ninja-400": { label: "MOTORCYCLE - Kawasaki Ninja 400 (big bike)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in Imus, Cavite, Philippines)",
  lat: 14.4297,
  lng: 120.9367,
  zoom: 15,
  markerLabel: "Motorcycle Rental Cavite",
};

// ============================================================
// STYLES (all tokens and classes scoped to .mr-root)
// ============================================================
const CSS = `
.mr-root{
  --mr-gold:#F2C400;--mr-gold-deep:#C79A00;--mr-navy:#000000;--mr-navy-2:#0a0a0a;--mr-paper:#0a0a0a;--mr-paper-2:#141414;
  --mr-white:#fff;--mr-text:#f5f5f5;--mr-muted:#b9b9b9;--mr-muted-dark:#8a8a8a;--mr-border:#2b2b2b;--mr-border-dark:#1a1a1a;
  --mr-focus:#171A30;
  --mr-s1:4px;--mr-s2:8px;--mr-s3:16px;--mr-s4:24px;--mr-s5:32px;--mr-s6:48px;--mr-s7:64px;--mr-s8:96px;--mr-s9:128px;
  --mr-t12:12px;--mr-t14:14px;--mr-t16:16px;--mr-t20:20px;--mr-t28:28px;--mr-t40:40px;--mr-t64:64px;--mr-t96:96px;
  --mr-container:1200px;--mr-gutter:20px;--mr-cut:14px;--mr-r:4px;
  --mr-shadow1:0 2px 0 rgba(23,26,48,.12);--mr-shadow2:0 18px 40px -18px rgba(23,26,48,.45);
  --mr-ease:cubic-bezier(.2,.7,.2,1);--mr-fast:160ms;--mr-mid:280ms;--mr-slow:400ms;
  font-family:var(--mr-f-body),Helvetica,Arial,sans-serif;font-size:var(--mr-t16);line-height:1.55;color:var(--mr-text);background:var(--mr-paper);
  overflow-x:hidden;position:relative;
}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box;margin:0;padding:0}
.mr-root img{display:block;max-width:100%}
.mr-root a{color:inherit;text-decoration:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-root ul,.mr-root ol{list-style:none}
.mr-root :focus-visible{outline:3px solid var(--mr-focus);outline-offset:3px}
.mr-dark{--mr-focus:#F2C400;background:var(--mr-navy);color:var(--mr-white)}
.mr-container{max-width:var(--mr-container);margin:0 auto;padding:0 var(--mr-gutter)}
.mr-section{padding:var(--mr-s8) 0;position:relative}
.mr-section[id]{scroll-margin-top:72px}
.mr-h{font-family:var(--mr-f-display),Impact,sans-serif;font-weight:800;text-transform:uppercase;letter-spacing:-.01em;line-height:.95}
.mr-h2{font-size:clamp(var(--mr-t40),7vw,var(--mr-t64))}
.mr-h3{font-size:var(--mr-t28);line-height:1}
.mr-lead{font-size:var(--mr-t20);line-height:1.5;color:var(--mr-muted);max-width:54ch}
.mr-dark .mr-lead{color:var(--mr-muted-dark)}
.mr-chev{clip-path:polygon(0 0,calc(100% - var(--mr-cut)) 0,100% var(--mr-cut),100% 100%,var(--mr-cut) 100%,0 calc(100% - var(--mr-cut)))}

/* section header */
.mr-sh{display:grid;gap:var(--mr-s3);margin-bottom:var(--mr-s7)}
.mr-eyebrow{display:flex;align-items:center;gap:var(--mr-s3);font-family:var(--mr-f-display),sans-serif;font-weight:700;font-size:var(--mr-t14);letter-spacing:.18em;text-transform:uppercase}
.mr-eyebrow b{background:var(--mr-gold);color:var(--mr-navy);padding:2px var(--mr-s2);letter-spacing:.06em}
.mr-eyebrow i{height:2px;width:var(--mr-s7);background:currentColor;opacity:.35}

/* buttons */
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--mr-s2);min-height:48px;padding:0 var(--mr-s4);border:0;cursor:pointer;font-family:var(--mr-f-display),sans-serif;font-weight:700;font-size:var(--mr-t16);letter-spacing:.08em;text-transform:uppercase;transition:transform var(--mr-mid) var(--mr-ease),background var(--mr-mid) var(--mr-ease),color var(--mr-mid) var(--mr-ease);clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));white-space:nowrap}
.mr-btn:focus-visible{outline-offset:-6px}
.mr-btn svg{transition:transform var(--mr-mid) var(--mr-ease)}
.mr-btn:hover svg{transform:translateX(4px)}
.mr-btn:active{transform:translateY(1px)}
.mr-btn-p{background:var(--mr-gold);color:var(--mr-navy)}
.mr-btn-p:hover{background:var(--mr-navy);color:var(--mr-gold);box-shadow:inset 0 0 0 2px var(--mr-gold)}
.mr-btn-s{background:var(--mr-navy);color:var(--mr-white)}
.mr-btn-s:hover{background:var(--mr-gold);color:var(--mr-navy)}
.mr-dark .mr-btn-s{background:transparent;color:var(--mr-white);box-shadow:inset 0 0 0 2px var(--mr-gold)}
.mr-dark .mr-btn-s:hover{background:var(--mr-gold);color:var(--mr-navy)}
.mr-link{display:inline-flex;align-items:center;gap:var(--mr-s2);min-height:44px;background:none;border:0;cursor:pointer;font-family:var(--mr-f-display),sans-serif;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:var(--mr-t14);border-bottom:2px solid var(--mr-gold);transition:color var(--mr-fast) var(--mr-ease)}
.mr-link:hover{color:var(--mr-gold-deep)}

/* photo treatment: navy tint + chevron corners */
.mr-photo{position:relative;overflow:hidden;background:var(--mr-navy-2);clip-path:polygon(0 0,calc(100% - var(--mr-cut)) 0,100% var(--mr-cut),100% 100%,var(--mr-cut) 100%,0 calc(100% - var(--mr-cut)))}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:saturate(.85) contrast(1.05);transition:transform var(--mr-slow) var(--mr-ease)}
.mr-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,26,48,.05),rgba(23,26,48,.45));mix-blend-mode:multiply;pointer-events:none}

/* reveal */
.mr-rv{opacity:0;transform:translateY(24px);transition:opacity var(--mr-slow) var(--mr-ease),transform var(--mr-slow) var(--mr-ease)}
.mr-rv.mr-in{opacity:1;transform:none}

/* loader */
.mr-loader{position:fixed;inset:0;z-index:100;background:var(--mr-navy);display:grid;place-items:center;transition:opacity var(--mr-slow) var(--mr-ease),visibility var(--mr-slow)}
.mr-loader.mr-out{opacity:0;visibility:hidden}
.mr-loader-in{display:grid;gap:var(--mr-s4);justify-items:center}
.mr-loader img{width:clamp(160px,40vw,240px);height:auto;animation:mr-pulse 1.6s var(--mr-ease) infinite}
.mr-loader-bar{width:min(240px,60vw);height:6px;background:var(--mr-navy-2);overflow:hidden;clip-path:polygon(0 0,100% 0,calc(100% - 6px) 100%,0 100%)}
.mr-loader-bar span{display:block;height:100%;width:40%;background:var(--mr-gold);animation:mr-slide 1.1s var(--mr-ease) infinite}
.mr-loader p{font-family:var(--mr-f-display),sans-serif;font-weight:700;letter-spacing:.24em;text-transform:uppercase;font-size:var(--mr-t12);color:var(--mr-muted-dark)}
@keyframes mr-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
@keyframes mr-slide{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}

/* nav */
.mr-nav{position:fixed;top:0;left:0;right:0;z-index:50;background:var(--mr-navy);color:var(--mr-white);border-bottom:2px solid var(--mr-gold);transition:padding var(--mr-mid) var(--mr-ease),box-shadow var(--mr-mid) var(--mr-ease);padding:var(--mr-s2) 0;--mr-focus:#F2C400}
.mr-nav.mr-sc{box-shadow:var(--mr-shadow2)}
.mr-nav-in{display:flex;align-items:center;justify-content:space-between;gap:var(--mr-s4)}
.mr-logo img{width:72px;height:72px;object-fit:contain;transition:width var(--mr-mid) var(--mr-ease),height var(--mr-mid) var(--mr-ease)}
.mr-nav.mr-sc .mr-logo img{width:48px;height:48px}
.mr-links{display:none;gap:var(--mr-s4);align-items:center}
.mr-links a{font-family:var(--mr-f-display),sans-serif;font-weight:600;letter-spacing:.08em;text-transform:uppercase;font-size:var(--mr-t14);min-height:44px;display:inline-flex;align-items:center;border-bottom:2px solid transparent;transition:border-color var(--mr-fast) var(--mr-ease),color var(--mr-fast) var(--mr-ease)}
.mr-links a:hover{color:var(--mr-gold);border-color:var(--mr-gold)}
.mr-burger{background:none;border:2px solid var(--mr-gold);color:var(--mr-gold);width:48px;height:48px;display:grid;place-items:center;cursor:pointer}
.mr-nav-cta{display:none}
.mr-drawer{position:fixed;top:0;right:0;bottom:0;width:min(86vw,360px);z-index:60;background:var(--mr-navy);color:var(--mr-white);padding:var(--mr-s5) var(--mr-s4);transform:translateX(100%);transition:transform var(--mr-mid) var(--mr-ease);display:flex;flex-direction:column;gap:var(--mr-s2);border-left:2px solid var(--mr-gold);--mr-focus:#F2C400;visibility:hidden}
.mr-drawer.mr-open{transform:none;visibility:visible}
.mr-drawer a.mr-dl{font-family:var(--mr-f-display),sans-serif;font-weight:800;text-transform:uppercase;font-size:var(--mr-t28);min-height:48px;display:flex;align-items:center;border-bottom:1px solid var(--mr-border-dark)}
.mr-drawer .mr-burger{align-self:flex-end;margin-bottom:var(--mr-s3)}
.mr-scrim{position:fixed;inset:0;background:rgba(14,16,32,.6);z-index:55;opacity:0;pointer-events:none;transition:opacity var(--mr-mid) var(--mr-ease)}
.mr-scrim.mr-open{opacity:1;pointer-events:auto}

/* hero */
.mr-hero{padding:calc(var(--mr-s8) + 40px) 0 0;overflow:hidden;position:relative}
.mr-hero-grid{display:grid;gap:var(--mr-s2);position:relative}
.mr-hero h1{font-size:clamp(54px,13vw,96px);position:relative;z-index:2;margin-bottom:0}
.mr-hero h1 em{font-style:normal;color:var(--mr-gold)}
.mr-hero-copy{display:grid;gap:var(--mr-s3);position:relative;z-index:2}
.mr-hero-copy .mr-lead{max-width:56ch}
.mr-hero-cta{display:flex;flex-wrap:wrap;gap:var(--mr-s3)}
.mr-hero-img{position:relative;z-index:1;margin:0 calc(var(--mr-gutter) * -1);height:320px}
.mr-hero-img .mr-photo{height:100%;--mr-cut:40px;background:#000;clip-path:polygon(0 0,calc(100% - var(--mr-cut)) 0,100% var(--mr-cut),100% 100%,0 100%)}
.mr-hero-img .mr-photo::after{display:none}
.mr-hero-img img{width:100%;height:100%;object-fit:contain;transform:none}
.mr-trust{margin-top:var(--mr-s5);display:grid;grid-template-columns:1fr;gap:var(--mr-s3)}
.mr-trust li{display:grid;grid-template-columns:auto 1fr;gap:var(--mr-s3);align-items:center;padding:var(--mr-s4);background:rgba(255,255,255,.05);border:1px solid var(--mr-border);border-left:4px solid var(--mr-gold);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--mr-cut)),calc(100% - var(--mr-cut)) 100%,0 100%);transition:background var(--mr-fast) var(--mr-ease),transform var(--mr-fast) var(--mr-ease)}
.mr-trust li:hover{background:rgba(255,255,255,.09);transform:translateY(-2px)}
.mr-trust-ico{display:grid;place-items:center;width:48px;height:48px;background:var(--mr-gold);color:var(--mr-navy);clip-path:polygon(0 0,calc(100% - var(--mr-cut)) 0,100% var(--mr-cut),100% 100%,var(--mr-cut) 100%,0 calc(100% - var(--mr-cut)))}
.mr-trust svg{color:inherit;flex:none}
.mr-trust-txt{display:grid;gap:2px;line-height:1.15;font-size:var(--mr-t14);font-weight:500;color:var(--mr-muted-dark)}
.mr-trust strong{display:block;color:var(--mr-white);font-family:var(--mr-f-display),sans-serif;font-size:var(--mr-t20);text-transform:uppercase;line-height:1.1}
.mr-edge{height:40px;background:var(--mr-navy-2);clip-path:polygon(0 100%,50% 0,100% 100%)}

/* fleet */
#fleet{padding-top:var(--mr-s6)}
.mr-filters{display:flex;gap:var(--mr-s2);flex-wrap:wrap;margin-bottom:var(--mr-s5)}
.mr-chip{min-height:44px;padding:0 var(--mr-s4);background:transparent;border:2px solid var(--mr-navy);cursor:pointer;font-family:var(--mr-f-display),sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.08em;transition:background var(--mr-fast) var(--mr-ease),color var(--mr-fast) var(--mr-ease)}
.mr-chip:hover{background:var(--mr-navy-2)}
.mr-chip[aria-pressed="true"]{background:var(--mr-navy);color:var(--mr-gold)}
.mr-fleet{display:grid;grid-template-columns:1fr;gap:var(--mr-s4)}
.mr-bike-wrap{display:flex}
.mr-bike{flex:1;background:#0a0a0a;border:1px solid var(--mr-border);display:flex;flex-direction:column;transition:transform var(--mr-mid) var(--mr-ease),box-shadow var(--mr-mid) var(--mr-ease)}
.mr-bike:hover{transform:translateY(-6px);box-shadow:var(--mr-shadow2)}
.mr-bike:hover .mr-photo img{transform:scale(1.06)}
.mr-bike .mr-photo{aspect-ratio:4/3;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--mr-cut)),calc(100% - var(--mr-cut)) 100%,0 100%)}
.mr-bike-pic{position:relative}
.mr-bike-head{display:flex;align-items:center;justify-content:space-between;gap:var(--mr-s3)}
.mr-rate{display:inline-flex;align-items:baseline;gap:2px;background:var(--mr-gold);color:var(--mr-navy);padding:var(--mr-s1) var(--mr-s3);clip-path:polygon(0 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%);font-family:var(--mr-f-display),sans-serif;font-weight:800;font-size:var(--mr-t20);line-height:1.15;white-space:nowrap}
.mr-rate small{font-size:var(--mr-t12);letter-spacing:.1em;margin-left:2px}
.mr-bike-b{padding:var(--mr-s4);display:grid;gap:var(--mr-s3);flex:1;align-content:start}
.mr-bike .mr-h3{font-size:var(--mr-t20)}
.mr-cat{font-family:var(--mr-f-display),sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.14em;font-size:var(--mr-t12);color:var(--mr-muted)}
.mr-specs{display:flex;flex-wrap:wrap;gap:var(--mr-s2)}
.mr-specs li{display:inline-flex;gap:6px;align-items:center;font-size:var(--mr-t14);font-weight:600;background:var(--mr-navy-2);padding:2px var(--mr-s2)}
.mr-bike p{color:var(--mr-muted);font-size:var(--mr-t14)}
.mr-bike-act{display:flex;gap:var(--mr-s3);align-items:center;flex-wrap:wrap;margin-top:auto}
.mr-more{display:grid;gap:var(--mr-s2);padding:var(--mr-s3);background:var(--mr-navy-2);border-left:4px solid var(--mr-gold);font-size:var(--mr-t14)}
.mr-more dt{font-weight:600}
.mr-more div{display:flex;justify-content:space-between;gap:var(--mr-s3);border-bottom:1px dashed var(--mr-border);padding-bottom:var(--mr-s1)}

/* rates: receipt */
.mr-rates-grid{display:grid;gap:var(--mr-s6)}
.mr-receipt{background:#0a0a0a;color:var(--mr-text);padding:var(--mr-s5) var(--mr-s4);position:relative;font-variant-numeric:tabular-nums;--mr-focus:#F2C400;
  clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),97% 100%,94% calc(100% - 12px),91% 100%,88% calc(100% - 12px),85% 100%,82% calc(100% - 12px),79% 100%,76% calc(100% - 12px),73% 100%,70% calc(100% - 12px),67% 100%,64% calc(100% - 12px),61% 100%,58% calc(100% - 12px),55% 100%,52% calc(100% - 12px),49% 100%,46% calc(100% - 12px),43% 100%,40% calc(100% - 12px),37% 100%,34% calc(100% - 12px),31% 100%,28% calc(100% - 12px),25% 100%,22% calc(100% - 12px),19% 100%,16% calc(100% - 12px),13% 100%,10% calc(100% - 12px),7% 100%,4% calc(100% - 12px),0 100%);padding-bottom:var(--mr-s7)}
.mr-receipt h3{margin-bottom:var(--mr-s1)}
.mr-rc-head{display:flex;justify-content:space-between;font-size:var(--mr-t12);letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:var(--mr-muted);border-bottom:2px dashed var(--mr-border);padding-bottom:var(--mr-s3);margin-bottom:var(--mr-s3)}
.mr-rc-table{width:100%;border-collapse:collapse}
.mr-rc-table th{font-size:var(--mr-t12);text-transform:uppercase;letter-spacing:.12em;text-align:right;color:var(--mr-muted);font-weight:600;padding:var(--mr-s1) 0}
.mr-rc-table th:first-child,.mr-rc-table td:first-child{text-align:left}
.mr-rc-table td{padding:var(--mr-s3) 0;border-bottom:1px dashed var(--mr-border);text-align:right;font-weight:600}
.mr-rc-table td:first-child{font-family:var(--mr-f-display),sans-serif;font-weight:800;font-size:var(--mr-t20);text-transform:uppercase}
.mr-rc-table td small{display:block;font-family:var(--mr-f-body),sans-serif;font-weight:400;font-size:var(--mr-t12);color:var(--mr-muted);text-transform:none}
.mr-save{color:var(--mr-navy);background:var(--mr-gold);padding:0 6px;font-size:var(--mr-t12);margin-left:4px}
.mr-rc-note{margin-top:var(--mr-s3);font-size:var(--mr-t14);color:var(--mr-muted)}
.mr-incl h3{margin-bottom:var(--mr-s3);color:var(--mr-gold)}
.mr-checks{display:grid;gap:var(--mr-s3);margin-bottom:var(--mr-s5)}
.mr-checks li{display:flex;gap:var(--mr-s3);align-items:flex-start}
.mr-checks svg{color:var(--mr-gold);flex:none;margin-top:2px}
.mr-addons li{display:flex;justify-content:space-between;gap:var(--mr-s3);padding:var(--mr-s2) 0;border-bottom:1px dashed var(--mr-border-dark)}
.mr-addons b{color:var(--mr-gold);font-family:var(--mr-f-display),sans-serif;font-size:var(--mr-t20)}
.mr-policy{margin-top:var(--mr-s5);display:grid;gap:var(--mr-s3);font-size:var(--mr-t14);color:var(--mr-muted-dark)}
.mr-policy strong{color:var(--mr-white)}

/* requirements: ticket */
.mr-ticket{display:grid;background:#0a0a0a;border:2px solid var(--mr-navy-2);position:relative}
.mr-ticket-main{padding:var(--mr-s5) var(--mr-s4)}
.mr-req{display:grid;grid-template-columns:48px 1fr;gap:var(--mr-s3);padding:var(--mr-s3) 0;border-bottom:1px dashed var(--mr-border)}
.mr-req:last-child{border:0}
.mr-req-n{font-family:var(--mr-f-display),sans-serif;font-weight:800;font-size:var(--mr-t40);color:var(--mr-gold-deep);line-height:1}
.mr-req h3{font-size:var(--mr-t20);margin-bottom:var(--mr-s1)}
.mr-req p{color:var(--mr-muted);font-size:var(--mr-t14)}
.mr-ticket-stub{background:var(--mr-navy);color:var(--mr-white);padding:var(--mr-s5) var(--mr-s4);display:grid;gap:var(--mr-s3);align-content:start;border-top:3px dashed var(--mr-gold)}
.mr-stub-big{font-family:var(--mr-f-display),sans-serif;font-weight:800;font-size:var(--mr-t64);color:var(--mr-gold);line-height:.9}
.mr-stub-row{display:flex;gap:var(--mr-s3);align-items:center;color:var(--mr-muted-dark);font-size:var(--mr-t14)}
.mr-stub-row svg{color:var(--mr-gold);flex:none}

/* why */
.mr-why{display:grid;gap:var(--mr-s6)}
.mr-why-img{aspect-ratio:4/5}
.mr-why-img .mr-photo{height:100%}
.mr-why-list li{display:grid;grid-template-columns:64px 1fr;gap:var(--mr-s3);padding:var(--mr-s4) 0;border-top:2px solid var(--mr-navy)}
.mr-why-list li:nth-child(even){padding-left:var(--mr-s5)}
.mr-why-list .n{font-family:var(--mr-f-display),sans-serif;font-weight:800;font-size:var(--mr-t40);line-height:1;color:var(--mr-gold-deep)}
.mr-why-list h3{margin-bottom:var(--mr-s1);font-size:var(--mr-t28)}
.mr-why-list p{color:var(--mr-muted)}

/* how */
.mr-steps{position:relative;display:grid;gap:var(--mr-s6);padding-left:var(--mr-s7)}
.mr-line{position:absolute;left:23px;top:8px;bottom:8px;width:4px;background:var(--mr-border-dark)}
.mr-line span{position:absolute;inset:0;background:var(--mr-gold);transform-origin:top;transform:scaleY(var(--mr-p,0))}
.mr-step{position:relative}
.mr-step-n{position:absolute;left:calc(var(--mr-s7) * -1);top:0;width:50px;height:50px;background:var(--mr-navy);border:3px solid var(--mr-gold);color:var(--mr-gold);display:grid;place-items:center;font-family:var(--mr-f-display),sans-serif;font-weight:800;font-size:var(--mr-t20);clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))}
.mr-step h3{margin-bottom:var(--mr-s2)}
.mr-step p{color:var(--mr-muted-dark);max-width:44ch}

/* about */
.mr-about{display:grid;gap:var(--mr-s6)}
.mr-about-img{aspect-ratio:16/10}
.mr-about-img .mr-photo{height:100%}
.mr-about-copy{display:grid;gap:var(--mr-s3);max-width:60ch}
.mr-mission{border-left:6px solid var(--mr-gold);padding-left:var(--mr-s4);font-family:var(--mr-f-display),sans-serif;font-weight:700;font-size:var(--mr-t28);line-height:1.1;text-transform:uppercase;margin:var(--mr-s3) 0}
.mr-stats{display:grid;grid-template-columns:1fr 1fr;margin-top:var(--mr-s6);border-top:2px solid var(--mr-navy)}
.mr-stat{padding:var(--mr-s4) 0;border-bottom:1px solid var(--mr-border)}
.mr-stat b{display:block;font-family:var(--mr-f-display),sans-serif;font-weight:800;font-size:var(--mr-t64);line-height:.9}
.mr-stat span{font-size:var(--mr-t14);color:var(--mr-muted);text-transform:uppercase;letter-spacing:.1em;font-weight:600}

/* testimonials */
.mr-tm{display:grid;gap:var(--mr-s4)}
.mr-quote{background:var(--mr-navy-2);padding:var(--mr-s5) var(--mr-s4);display:grid;gap:var(--mr-s3);align-content:space-between;border-top:4px solid var(--mr-gold)}
.mr-quote.mr-big{background:var(--mr-gold);color:var(--mr-navy)}
.mr-quote.mr-big .mr-stars{color:var(--mr-navy)}
.mr-quote.mr-big .mr-who span{color:var(--mr-navy)}
.mr-quote.mr-big .mr-av{background:var(--mr-navy);color:var(--mr-gold)}
.mr-quote blockquote{font-size:var(--mr-t20);line-height:1.4}
.mr-quote.mr-big blockquote{font-family:var(--mr-f-display),sans-serif;font-weight:700;font-size:var(--mr-t28);line-height:1.1;text-transform:uppercase}
.mr-stars{display:flex;gap:2px;color:var(--mr-gold)}
.mr-who{display:flex;align-items:center;gap:var(--mr-s3)}
.mr-av{width:44px;height:44px;background:var(--mr-gold);color:var(--mr-navy);display:grid;place-items:center;font-family:var(--mr-f-display),sans-serif;font-weight:800;clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))}
.mr-who strong{display:block;line-height:1.2}
.mr-who span{font-size:var(--mr-t14);color:var(--mr-muted-dark)}

/* faq */
.mr-faq-grid{display:grid;gap:var(--mr-s6)}
.mr-acc{border-top:2px solid var(--mr-navy)}
.mr-acc-i{border-bottom:1px solid var(--mr-border)}
.mr-acc-q{width:100%;min-height:64px;display:flex;justify-content:space-between;align-items:center;gap:var(--mr-s3);padding:var(--mr-s3) 0;background:none;border:0;cursor:pointer;text-align:left;font-family:var(--mr-f-display),sans-serif;font-weight:700;font-size:var(--mr-t20);text-transform:uppercase;letter-spacing:.02em}
.mr-acc-q svg{flex:none;transition:transform var(--mr-mid) var(--mr-ease);color:var(--mr-gold-deep)}
.mr-acc-q[aria-expanded="true"] svg{transform:rotate(45deg)}
.mr-acc-p{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-mid) var(--mr-ease)}
.mr-acc-p.mr-open{grid-template-rows:1fr}
.mr-acc-p>div{overflow:hidden}
.mr-acc-p p{padding-bottom:var(--mr-s4);color:var(--mr-muted);max-width:60ch}

/* contact */
.mr-contact-grid{display:grid;gap:var(--mr-s6)}
.mr-info{display:grid;gap:var(--mr-s4)}
.mr-info li{display:flex;gap:var(--mr-s3);align-items:flex-start}
.mr-info svg{color:var(--mr-gold);flex:none;margin-top:2px}
.mr-info strong{display:block;font-family:var(--mr-f-display),sans-serif;text-transform:uppercase;letter-spacing:.1em;font-size:var(--mr-t14);color:var(--mr-gold)}
.mr-info a:hover{color:var(--mr-gold)}
.mr-social{display:flex;gap:var(--mr-s2)}
.mr-social a{width:44px;height:44px;display:grid;place-items:center;border:2px solid var(--mr-gold);color:var(--mr-gold);transition:background var(--mr-fast) var(--mr-ease),color var(--mr-fast) var(--mr-ease)}
.mr-social a:hover{background:var(--mr-gold);color:var(--mr-navy)}
.mr-form{background:#0a0a0a;color:var(--mr-text);padding:var(--mr-s5) var(--mr-s4);display:grid;gap:var(--mr-s3);--mr-focus:#F2C400}
.mr-form h3{margin-bottom:var(--mr-s1)}
.mr-f{display:grid;gap:6px}
.mr-f label{font-weight:600;font-size:var(--mr-t14)}
.mr-f input,.mr-f select,.mr-f textarea{min-height:48px;padding:var(--mr-s2) var(--mr-s3);background:#000;border:2px solid var(--mr-border);border-radius:var(--mr-r);width:100%;transition:border-color var(--mr-fast) var(--mr-ease)}
.mr-f textarea{min-height:120px;resize:vertical}
.mr-f input:hover,.mr-f select:hover,.mr-f textarea:hover{border-color:var(--mr-navy)}
.mr-f input:focus-visible,.mr-f select:focus-visible,.mr-f textarea:focus-visible{outline:3px solid var(--mr-gold);outline-offset:0;border-color:var(--mr-navy)}
.mr-two{display:grid;gap:var(--mr-s3)}
.mr-map{height:380px;margin-top:var(--mr-s6);border:3px solid var(--mr-gold);box-shadow:var(--mr-shadow2);border-radius:var(--mr-r);overflow:hidden;position:relative;z-index:0;background:var(--mr-navy-2)}
.mr-map .leaflet-tile-pane{filter:grayscale(.7) sepia(.25) hue-rotate(190deg) saturate(.9) contrast(1.05)}
.mr-pin{background:none;border:0}
.mr-contact-img{aspect-ratio:16/9;margin-top:var(--mr-s5)}
.mr-contact-img .mr-photo{height:100%}

/* footer */
.mr-foot{padding:var(--mr-s7) 0 var(--mr-s4);border-top:4px solid var(--mr-gold)}
.mr-foot-grid{display:grid;gap:var(--mr-s5)}
.mr-foot img{width:96px;height:96px;object-fit:contain}
.mr-foot h4{font-family:var(--mr-f-display),sans-serif;text-transform:uppercase;letter-spacing:.14em;font-size:var(--mr-t14);color:var(--mr-gold);margin-bottom:var(--mr-s2)}
.mr-foot li a{display:inline-flex;min-height:36px;align-items:center;color:var(--mr-muted-dark);font-size:var(--mr-t14)}
.mr-foot li a:hover{color:var(--mr-white)}
.mr-foot p{color:var(--mr-muted-dark);font-size:var(--mr-t14)}
.mr-copy{margin-top:var(--mr-s6);padding-top:var(--mr-s3);border-top:1px solid var(--mr-border-dark);font-size:var(--mr-t12);color:var(--mr-muted-dark);display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--mr-s2)}

@media(min-width:768px){
  .mr-root{--mr-gutter:32px}
  .mr-trust{grid-template-columns:repeat(3,1fr);gap:var(--mr-s5)}
  .mr-fleet{grid-template-columns:repeat(2,1fr)}
  .mr-ticket{grid-template-columns:1fr 300px}
  .mr-ticket-stub{border-top:0;border-left:3px dashed var(--mr-gold)}
  .mr-stats{grid-template-columns:repeat(4,1fr)}
  .mr-stat{border-bottom:0;padding-right:var(--mr-s3)}
  .mr-tm{grid-template-columns:repeat(6,1fr)}
  .mr-tm .mr-quote{grid-column:span 3}
  .mr-tm .mr-quote.mr-big{grid-column:span 4}
  .mr-tm .mr-quote.mr-sm{grid-column:span 2}
  .mr-two{grid-template-columns:1fr 1fr}
  .mr-foot-grid{grid-template-columns:1.4fr 1fr 1fr 1.2fr}
  .mr-hero-img{height:420px}
}
@media(min-width:1024px){
  .mr-section{padding:var(--mr-s9) 0}
  .mr-links{display:flex}
  .mr-nav-cta{display:inline-flex}
  .mr-burger{display:none}
  .mr-hero{padding-top:calc(var(--mr-s9) + 16px)}
  .mr-hero-grid{grid-template-columns:repeat(12,1fr);gap:0 var(--mr-s4);align-items:center}
  .mr-hero h1{grid-column:1/9;grid-row:1;font-size:96px;align-self:end}
  #fleet{padding-top:var(--mr-s7)}
  .mr-hero-copy{grid-column:1/6;grid-row:2;margin-top:var(--mr-s2);align-self:start}
  .mr-hero-cta{flex-direction:column;align-items:flex-start}
  .mr-hero-img{grid-column:6/13;grid-row:1/3;height:520px;margin:0 calc(var(--mr-gutter) * -1) 0 0;align-self:end}
  .mr-fleet{grid-template-columns:repeat(4,1fr)}
  .mr-hero h1 .mr-ov{display:block;margin-right:-160px}
  .mr-sh{grid-template-columns:repeat(12,1fr);align-items:end}
  .mr-sh .mr-eyebrow{grid-column:1/-1}
  .mr-sh h2{grid-column:1/8}
  .mr-sh p{grid-column:8/13}
  .mr-rates-grid{grid-template-columns:7fr 5fr;align-items:start;gap:var(--mr-s7)}
  .mr-why{grid-template-columns:5fr 7fr;align-items:start}
  .mr-why-img{position:sticky;top:96px}
  .mr-about{grid-template-columns:6fr 6fr;align-items:center}
  .mr-faq-grid{grid-template-columns:4fr 8fr}
  .mr-contact-grid{grid-template-columns:5fr 7fr;align-items:start}
  .mr-steps{grid-template-columns:repeat(4,1fr);padding:var(--mr-s7) 0 0;gap:var(--mr-s5)}
  .mr-line{left:0;right:0;top:24px;bottom:auto;width:auto;height:4px}
  .mr-line span{transform-origin:left;transform:scaleX(var(--mr-p,0))}
  .mr-step-n{left:0;top:-64px}
}
@media(prefers-reduced-motion:reduce){
  .mr-root *,.mr-root *::before,.mr-root *::after{animation:none!important;transition-duration:1ms!important}
  .mr-rv{opacity:1;transform:none}
  .mr-hero-img img{transform:none}
}
`;

// ============================================================
// DATA
// ============================================================
interface Bike {
  id: string;
  name: string;
  cat: "scooter" | "underbone" | "big bike";
  cc: number;
  trans: string;
  fuel: string;
  rate: number;
  desc: string;
  deposit: string;
  license: string;
}
const BIKES: Bike[] = [
  { id: "click-125", name: "Honda Click 125", cat: "scooter", cc: 125, trans: "Automatic", fuel: "Gasoline", rate: 500, desc: "Light, easy and kind on fuel. Good for first-time renters and city errands around Imus and Bacoor.", deposit: "PHP 3,000", license: "Non-Pro or Pro" },
  { id: "nmax-155", name: "Yamaha NMAX 155", cat: "scooter", cc: 155, trans: "Automatic (CVT)", fuel: "Gasoline", rate: 800, desc: "Comfortable seat and under-seat storage. Suited for longer rides to Tagaytay with a passenger.", deposit: "PHP 5,000", license: "Non-Pro or Pro" },
  { id: "raider-150", name: "Suzuki Raider R150", cat: "underbone", cc: 150, trans: "6-speed manual", fuel: "Gasoline", rate: 700, desc: "Quick off the line and easy to filter through traffic. For riders comfortable with a clutch.", deposit: "PHP 4,000", license: "Pro license" },
  { id: "sniper-155", name: "Yamaha Sniper 155", cat: "underbone", cc: 155, trans: "6-speed manual", fuel: "Gasoline", rate: 800, desc: "Light handling with good road feel. A favorite for weekend rides along the coast.", deposit: "PHP 5,000", license: "Pro license" },
  { id: "cb500x", name: "Honda CB500X", cat: "big bike", cc: 471, trans: "6-speed manual", fuel: "Gasoline", rate: 2500, desc: "Upright adventure bike with a tall screen. Handles highway and rough road for multi-day trips.", deposit: "PHP 15,000", license: "Pro license, 2+ yrs" },
  { id: "ninja-400", name: "Kawasaki Ninja 400", cat: "big bike", cc: 399, trans: "6-speed manual", fuel: "Gasoline", rate: 2800, desc: "Forgiving sport-touring bike for experienced riders. Helmet and gloves provided.", deposit: "PHP 15,000", license: "Pro license, 2+ yrs" },
];
const FEATURED_BIKE_IDS = ["click-125", "nmax-155", "raider-150", "cb500x"];

const RATE_ROWS = [
  { cat: "Scooter", note: "Click 125, NMAX 155", day: 500, week: 3000, month: 10500 },
  { cat: "Underbone", note: "Raider R150, Sniper 155", day: 700, week: 4200, month: 14700 },
  { cat: "Big bike", note: "CB500X, Ninja 400", day: 2500, week: 15000, month: 52500 },
];
const INCLUSIONS = [
  "One helmet for the rider (full-face or open-face)",
  "Basic roadside assistance within Cavite",
  "150 km per day, then PHP 5 per extra km",
  "Phone holder, on request",
  "Rain gear (poncho), on request",
  "Registration papers and OR/CR copy in the top box",
];
const ADDONS = [
  { n: "Extra helmet (passenger)", p: "PHP 100/day" },
  { n: "Delivery or pickup within Cavite", p: "PHP 300" },
  { n: "Top box", p: "PHP 150/day" },
  { n: "Riding gloves", p: "PHP 50/day" },
];
const REQS = [
  { t: "Valid driver's license", d: "Philippine license (Non-Pro for up to 125cc, Pro for manual and 150cc+). Renter must be at least 18; big bikes need 21 and 2 years riding." },
  { t: "Government ID", d: "One valid ID with photo and address. We take a photo of it at pickup." },
  { t: "Passport for foreign guests", d: "Passport plus an International Driving Permit or a valid home-country motorcycle license." },
  { t: "Security deposit", d: "PHP 3,000 to 15,000 depending on the bike. Refunded in full on return, same day, if there is no new damage and the tank is at the pickup level." },
  { t: "Payment", d: "Cash, GCash, Maya, or bank transfer. Rental fee is paid at pickup; deposit can be cash or e-wallet." },
  { t: "Return condition", d: "Return clean enough to inspect, with all accessories. Report scratches or issues right away. Tickets and fines are the renter's responsibility." },
];
const WHY = [
  { t: "Affordable, posted rates", d: "Our daily, weekly and monthly rates are public. No surprise charges at pickup." },
  { t: "Bikes we service ourselves", d: "Every bike is checked before it leaves: brakes, tires, chain, oil and lights." },
  { t: "A short process", d: "Send an inquiry, confirm with us, show your documents, ride. Most renters are on the road in 20 minutes." },
  { t: "Flexible rental periods", d: "Half-day, one week, or a full month. Extend by messaging us before your return time." },
  { t: "Someone who answers", d: "Call or message during shop hours. If a bike breaks down, we come to you or swap the unit." },
];
const STEPS = [
  { t: "Choose your motorcycle", d: "Browse the fleet and note the bike, the rental period and your pickup date." },
  { t: "Send us an inquiry", d: "Fill in the form below or call. Tell us your license type and how long you will ride." },
  { t: "Confirm with the shop", d: "We reply with the final rate, deposit amount and pickup time. No payment online." },
  { t: "Pick up your motorcycle", d: "Bring your documents, do a quick walk-around, and take the keys. Return it by the agreed time." },
];
interface Review { name: string; bike: string; len: string; text: string; size: "big" | "sm" | "md"; }
const REVIEWS: Review[] = [
  { name: "Marco D.", bike: "Honda Click 125", len: "5 days", text: "Rented for a Tagaytay and Nasugbu trip. Bike was clean, tank was full, and the owner answered my messages at night.", size: "big" },
  { name: "Aisha K.", bike: "Yamaha NMAX 155", len: "3 days", text: "First time renting as a tourist. Paperwork took ten minutes.", size: "sm" },
  { name: "Jun R.", bike: "Suzuki Raider R150", len: "2 weeks", text: "Used it to commute to Dasmariñas. The weekly rate saved me a lot compared to Grab.", size: "md" },
  { name: "Leah M.", bike: "Honda CB500X", len: "4 days", text: "Great condition and fair deposit, which I got back the same afternoon.", size: "md" },
];
const FAQS = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Bring your passport and a valid motorcycle license from your country, or an International Driving Permit. We keep a photo copy, not the originals." },
  { q: "What happens if the bike breaks down?", a: "Call the shop number on your rental slip. Within Cavite we come to you or swap the unit. Breakdowns that are not your fault cost you nothing." },
  { q: "Can I take the bike on a ferry?", a: "Yes, but tell us the route first. Trips to Batangas, Mindoro or Palawan need written approval and may need a higher deposit." },
  { q: "What if I return late?", a: "A grace period of one hour. After that it is PHP 100 per hour, up to one extra day's rate. Message us if you need more time and we will often extend." },
  { q: "Is there a mileage limit?", a: "150 km per day. Extra kilometers are PHP 5 each. Weekly and monthly rentals are averaged over the period." },
  { q: "How do I get my deposit back?", a: "We inspect the bike with you at return. If nothing new is damaged and the fuel is at pickup level, we hand it back right away in cash or e-wallet." },
  { q: "Is fuel included?", a: "No. You receive the bike with a set fuel level and return it at the same level. Photos are taken at both ends." },
  { q: "Do you offer delivery?", a: "Yes, within Cavite for PHP 300. Outside Cavite, ask us about the rate." },
];
const NAV = [
  { id: "home", l: "Home" },
  { id: "fleet", l: "Our Motorcycles" },
  { id: "rates", l: "Rates & Requirements" },
  { id: "how", l: "How It Works" },
  { id: "about", l: "About Us" },
  { id: "contact", l: "Contact" },
];
const ADDRESS = "Aguinaldo Highway, Palico, Imus, Cavite 4103";
const PHONE = "+63 917 555 0142";
const EMAIL = "hello@motorcyclerentalcavite.ph";
const php = (n: number) => `PHP ${n.toLocaleString("en-PH")}`;
const imgOf = (id: string) => MOTORCYCLE_IMAGES[id];

// ============================================================
// HOOKS
// ============================================================
function useInView<T extends HTMLElement>(once = true) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); if (once) io.disconnect(); } }),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return [ref, seen] as const;
}
function useScrolled(limit: number) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const f = () => setS(window.scrollY > limit);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [limit]);
  return s;
}
function useCounter(target: number, run: boolean, decimals = 0) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - t0) / 1400, 1);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return decimals ? v.toFixed(decimals) : Math.round(v).toString();
}
function goTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

// ============================================================
// ICONS (one 24px grid, 2px stroke)
// ============================================================
type IconName = "helmet" | "key" | "fuel" | "license" | "calendar" | "pin" | "wrench" | "shield" | "phone" | "mail" | "clock" | "star" | "check" | "arrow" | "menu" | "close" | "plus" | "fb" | "ig" | "gear";
const PATHS: Record<IconName, ReactNode> = {
  helmet: <><path d="M3 15a9 9 0 0 1 18 0v3H9l-3-3z" /><path d="M10 11h11" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3" /></>,
  fuel: <><path d="M4 21V4h9v17M2 21h13M13 9h3l2 2v7a2 2 0 0 0 4 0V8l-3-3" /><path d="M7 8h3" /></>,
  license: <><rect x="2" y="5" width="20" height="14" rx="1" /><circle cx="8" cy="11" r="2" /><path d="M13 10h6M13 14h6M5 16h6" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="1" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  pin: <><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>,
  wrench: <path d="M14 6a4 4 0 0 0 5 5l-9 9a2.8 2.8 0 0 1-4-4l9-9a4 4 0 0 0-1-1z" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 7l9 6 9-6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  check: <path d="M4 12.5l5 5L20 6" />,
  arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
  plus: <path d="M12 4v16M4 12h16" />,
  fb: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
  ig: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
};
function Icon({ name, size = 24, fill = false }: { name: IconName; size?: number; fill?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}

// ============================================================
// SMALL HELPERS
// ============================================================
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const st: CSSProperties = { transitionDelay: `${delay}ms` };
  return <div ref={ref} style={st} className={`mr-rv ${seen ? "mr-in" : ""} ${className}`}>{children}</div>;
}
function Photo({ img, alt, w, h, eager = false }: { img: { label: string; url: string }; alt: string; w: number; h: number; eager?: boolean }) {
  return (
    <div className="mr-photo">
      <img src={img.url} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} />
    </div>
  );
}
function SectionHeader({ n, eyebrow, title, intro }: { n: string; eyebrow: string; title: string; intro: string }) {
  return (
    <Reveal>
      <header className="mr-sh">
        <div className="mr-eyebrow"><b>{n}</b>{eyebrow}<i /></div>
        <h2 className="mr-h mr-h2">{title}</h2>
        <p className="mr-lead">{intro}</p>
      </header>
    </Reveal>
  );
}
function Stat({ value, decimals = 0, suffix, label, run }: { value: number; decimals?: number; suffix: string; label: string; run: boolean }) {
  const v = useCounter(value, run, decimals);
  return <div className="mr-stat"><b>{v}{suffix}</b><span>{label}</span></div>;
}

// ============================================================
// LOADER: shows the logo on first load
// ============================================================
function Loader() {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const a = window.setTimeout(() => setOut(true), 1500);
    const b = window.setTimeout(() => setGone(true), 2000);
    return () => { window.clearTimeout(a); window.clearTimeout(b); };
  }, []);
  if (gone) return null;
  return (
    <div className={`mr-loader ${out ? "mr-out" : ""}`} role="status" aria-live="polite">
      <div className="mr-loader-in">
        <img src={LOGO.url} alt="Motorcycle Rental Cavite logo" width={240} height={240} decoding="async" fetchPriority="high" />
        <div className="mr-loader-bar" aria-hidden="true"><span /></div>
        <p>Warming up the engines</p>
      </div>
    </div>
  );
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const click = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); goTo(id); };
  return (
    <>
      <header className={`mr-nav ${scrolled ? "mr-sc" : ""}`}>
        <div className="mr-container mr-nav-in">
          <a className="mr-logo" href="#home" onClick={click("home")} aria-label="Motorcycle Rental Cavite, home">
            <img src={LOGO.url} alt="Motorcycle Rental Cavite logo" width={72} height={72} decoding="async" />
          </a>
          <nav aria-label="Main" className="mr-links">
            {NAV.map((n) => <a key={n.id} href={`#${n.id}`} onClick={click(n.id)}>{n.l}</a>)}
          </nav>
          <a href="#contact" onClick={click("contact")} className="mr-btn mr-btn-p mr-nav-cta">Contact Us</a>
          <button className="mr-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" /></button>
        </div>
      </header>
      <div className={`mr-scrim ${open ? "mr-open" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`mr-drawer ${open ? "mr-open" : ""}`} aria-label="Mobile menu" aria-hidden={!open}>
        <button className="mr-burger" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="close" /></button>
        {NAV.map((n) => <a key={n.id} className="mr-dl" href={`#${n.id}`} onClick={click(n.id)}>{n.l}</a>)}
        <a href="#contact" onClick={click("contact")} className="mr-btn mr-btn-p" style={{ marginTop: "var(--mr-s4)" }}>Contact Us</a>
      </aside>
    </>
  );
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  const facts: { i: IconName; a: string; b: string }[] = [
    { i: "helmet", a: "Helmet", b: "included" },
    { i: "shield", a: "No hidden", b: "fees" },
    { i: "clock", a: "Pickup from", b: "8 AM" },
  ];
  return (
    <section id="home" className="mr-section mr-hero mr-dark" aria-labelledby="mr-hero-h">
      <div className="mr-container">
        <div className="mr-hero-grid">
          <h1 id="mr-hero-h" className="mr-h">
            <span className="mr-ov">Rent a ride</span> <em>around Cavite.</em>
          </h1>
          <div className="mr-hero-copy">
            <p className="mr-lead">Scooters, underbones and big bikes for tourists, commuters and weekend riders. Helmet included, posted rates, pickup in Imus.</p>
            <div className="mr-hero-cta">
              <a href="#fleet" onClick={(e) => { e.preventDefault(); goTo("fleet"); }} className="mr-btn mr-btn-p">View Our Motorcycles <Icon name="arrow" size={20} /></a>
              <a href="#rates" onClick={(e) => { e.preventDefault(); goTo("rates"); }} className="mr-btn mr-btn-s">Rates &amp; Requirements</a>
            </div>
          </div>
          <div className="mr-hero-img">
            <Photo img={SITE_IMAGES.hero} alt="Rental scooter parked on a quiet winding road, ready for pickup" w={1400} h={900} eager />
          </div>
        </div>
        <ul className="mr-trust">
          {facts.map((f) => (
            <li key={f.i}><span className="mr-trust-ico"><Icon name={f.i} size={26} /></span><span className="mr-trust-txt"><strong>{f.a}</strong>{f.b}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ============================================================
// FLEET
// ============================================================
function Fleet() {
  const [cat, setCat] = useState<"all" | Bike["cat"]>("all");
  const [open, setOpen] = useState<string | null>(null);
  const list = BIKES.filter((b) => FEATURED_BIKE_IDS.includes(b.id) && (cat === "all" || b.cat === cat));
  const cats: ("all" | Bike["cat"])[] = ["all", "scooter", "underbone", "big bike"];
  return (
    <section id="fleet" className="mr-section" aria-labelledby="mr-fleet-h">
      <div className="mr-container">
        <SectionHeader n="01" eyebrow="The fleet" title="Our Motorcycles" intro="Every bike is serviced in our own garage and comes with a helmet. Daily rates shown; weekly and monthly are lower." />
        <div className="mr-filters" role="group" aria-label="Filter by category">
          {cats.map((c) => <button key={c} className="mr-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c === "all" ? "All bikes" : c}</button>)}
        </div>
        <div className="mr-fleet">
          {list.map((b, i) => (
            <Reveal key={b.id} delay={i * 60} className="mr-bike-wrap">
              <article className="mr-bike">
                <div className="mr-bike-pic">
                  <Photo img={imgOf(b.id)} alt={`${b.name} ${b.cat} available for rent`} w={800} h={600} />
                </div>
                <div className="mr-bike-b">
                  <div className="mr-bike-head">
                    <span className="mr-cat">{b.cat}</span>
                    <div className="mr-rate">{php(b.rate)}<small>/DAY</small></div>
                  </div>
                  <h3 className="mr-h mr-h3">{b.name}</h3>
                  <ul className="mr-specs">
                    <li><Icon name="gear" size={16} />{b.cc}cc</li>
                    <li>{b.trans}</li>
                    <li><Icon name="fuel" size={16} />{b.fuel}</li>
                  </ul>
                  <p>{b.desc}</p>
                  {open === b.id && (
                    <dl className="mr-more" id={`mr-more-${b.id}`}>
                      <div><dt>Security deposit</dt><dd>{b.deposit}</dd></div>
                      <div><dt>License needed</dt><dd>{b.license}</dd></div>
                      <div><dt>Weekly rate</dt><dd>{php(b.rate * 6)}</dd></div>
                      <div><dt>Mileage</dt><dd>150 km/day</dd></div>
                    </dl>
                  )}
                  <div className="mr-bike-act">
                    <button className="mr-link" aria-expanded={open === b.id} aria-controls={`mr-more-${b.id}`} onClick={() => setOpen(open === b.id ? null : b.id)}>{open === b.id ? "Hide Details" : "View Details"}</button>
                    <a href="#contact" onClick={(e) => { e.preventDefault(); goTo("contact"); }} className="mr-btn mr-btn-s">Ask About This Bike</a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// RATES AND INCLUSIONS (receipt)
// ============================================================
function Rates() {
  return (
    <section id="rates" className="mr-section mr-dark" aria-labelledby="mr-rates-h">
      <div className="mr-container">
        <SectionHeader n="02" eyebrow="Rates & inclusions" title="What you pay, line by line" intro="Rates are per bike category. Weekly and monthly rentals get a built-in discount, no code needed." />
        <div className="mr-rates-grid">
          <Reveal>
            <div className="mr-receipt">
              <div className="mr-rc-head"><span>Rate card</span><span>PHP / pesos</span></div>
              <h3 className="mr-h mr-h3">Rental rates</h3>
              <table className="mr-rc-table">
                <thead><tr><th scope="col">Category</th><th scope="col">Day</th><th scope="col">Week</th><th scope="col">Month</th></tr></thead>
                <tbody>
                  {RATE_ROWS.map((r) => (
                    <tr key={r.cat}>
                      <td>{r.cat}<small>{r.note}</small></td>
                      <td>{r.day.toLocaleString("en-PH")}</td>
                      <td>{r.week.toLocaleString("en-PH")}<span className="mr-save">-14%</span></td>
                      <td>{r.month.toLocaleString("en-PH")}<span className="mr-save">-30%</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mr-rc-note">Rates cover the rider&apos;s helmet and 150 km per day. Fuel is not included.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="mr-incl">
              <h3 className="mr-h mr-h3">Included with every rental</h3>
              <ul className="mr-checks">
                {INCLUSIONS.map((t) => <li key={t}><Icon name="check" size={22} />{t}</li>)}
              </ul>
              <h3 className="mr-h mr-h3">Optional add-ons</h3>
              <ul className="mr-addons">
                {ADDONS.map((a) => <li key={a.n}><span>{a.n}</span><b>{a.p}</b></li>)}
              </ul>
              <div className="mr-policy">
                <p><strong>Fuel policy.</strong> Return with the same fuel level you received. Missing fuel is charged at pump price plus PHP 50.</p>
                <p><strong>Late returns.</strong> One-hour grace, then PHP 100 per hour up to one day&apos;s rate.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// REQUIREMENTS (ticket)
// ============================================================
function Requirements() {
  return (
    <section id="requirements" className="mr-section" aria-labelledby="mr-req-h">
      <div className="mr-container">
        <SectionHeader n="03" eyebrow="Before you come" title="Rental checklist" intro="Bring these to the shop. Screenshot this list or print it; it is the same one our staff uses at pickup." />
        <Reveal>
          <div className="mr-ticket">
            <ol className="mr-ticket-main">
              {REQS.map((r, i) => (
                <li key={r.t} className="mr-req">
                  <span className="mr-req-n">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3 className="mr-h">{r.t}</h3><p>{r.d}</p></div>
                </li>
              ))}
            </ol>
            <div className="mr-ticket-stub">
              <span className="mr-cat" style={{ color: "var(--mr-muted-dark)" }}>Deposit from</span>
              <span className="mr-stub-big">PHP 3,000</span>
              <div className="mr-stub-row"><Icon name="shield" />Refunded at return</div>
              <div className="mr-stub-row"><Icon name="license" />ID + license at pickup</div>
              <div className="mr-stub-row"><Icon name="clock" />Pickup 8 AM to 6 PM</div>
              <div className="mr-stub-row"><Icon name="key" />Keys handed over on site</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================
// WHY CHOOSE US
// ============================================================
function Why() {
  return (
    <section className="mr-section" style={{ background: "var(--mr-paper-2)" }} aria-labelledby="mr-why-h">
      <div className="mr-container">
        <SectionHeader n="04" eyebrow="Why renters pick us" title="Plain, fair, well-kept" intro="We are a small local shop. These are the things we care about when you take our keys." />
        <div className="mr-why">
          <Reveal className="mr-why-img"><Photo img={SITE_IMAGES.whyUs} alt="Rider with a helmet on a rental motorcycle in the city" w={800} h={1000} /></Reveal>
          <ul className="mr-why-list">
            {WHY.map((w, i) => (
              <Reveal key={w.t} delay={i * 60}>
                <li><span className="n">{String(i + 1).padStart(2, "0")}</span><div><h3 className="mr-h mr-h3">{w.t}</h3><p>{w.d}</p></div></li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// HOW IT WORKS (line draws on scroll)
// ============================================================
function How() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight * 0.75 - r.top) / r.height, 0), 1);
      el.style.setProperty("--mr-p", String(p));
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("resize", f);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, []);
  return (
    <section id="how" className="mr-section mr-dark" aria-labelledby="mr-how-h">
      <div className="mr-container">
        <SectionHeader n="05" eyebrow="How it works" title="Four steps to the keys" intro="No online payment and no app. You talk to the shop, then pick up." />
        <div className="mr-steps" ref={ref}>
          <div className="mr-line" aria-hidden="true"><span /></div>
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <div className="mr-step">
                <span className="mr-step-n">{i + 1}</span>
                <h3 className="mr-h mr-h3">{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ABOUT
// ============================================================
function About() {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <section id="about" className="mr-section" aria-labelledby="mr-about-h">
      <div className="mr-container">
        <SectionHeader n="06" eyebrow="About us" title="Born in a Cavite garage" intro="Motorcycle Rental Cavite started with three bikes and a lot of friends asking to borrow them." />
        <div className="mr-about">
          <Reveal className="mr-about-img"><Photo img={SITE_IMAGES.about} alt="Rental scooter parked outside the shop in Imus, Cavite" w={1000} h={625} /></Reveal>
          <Reveal delay={100}>
            <div className="mr-about-copy">
              <p>We began renting out our own bikes to visiting friends and relatives, then to their friends. Today we run a small fleet from Imus and still service every motorcycle ourselves.</p>
              <p className="mr-mission">Fair price, clean bike, honest return.</p>
              <p>Our commitment is simple: a safe bike, a clear contract, and a quick reply when you need help on the road, whether you are riding to Tagaytay or just across town.</p>
            </div>
          </Reveal>
        </div>
        <div className="mr-stats" ref={ref}>
          <Stat value={24} suffix="" label="Bikes in the fleet" run={seen} />
          <Stat value={1800} suffix="+" label="Happy renters" run={seen} />
          <Stat value={6} suffix="" label="Years operating" run={seen} />
          <Stat value={4.8} decimals={1} suffix="/5" label="Average rating" run={seen} />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TESTIMONIALS
// ============================================================
function Testimonials() {
  return (
    <section className="mr-section mr-dark" aria-labelledby="mr-tm-h">
      <div className="mr-container">
        <SectionHeader n="07" eyebrow="Renter reviews" title="Heard on the road" intro="Reviews from people who rented, rode and returned." />
        <div className="mr-tm">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 60} className={`mr-quote ${r.size === "big" ? "mr-big" : r.size === "sm" ? "mr-sm" : ""}`}>
              <div className="mr-stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" size={18} fill />)}</div>
              <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              <div className="mr-who">
                <span className="mr-av" aria-hidden="true">{r.name.charAt(0)}</span>
                <div><strong>{r.name}</strong><span>{r.bike} &middot; {r.len}</span></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FAQ
// ============================================================
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mr-section" aria-labelledby="mr-faq-h">
      <div className="mr-container">
        <div className="mr-faq-grid">
          <SectionHeader n="08" eyebrow="Questions" title="Renter FAQ" intro="Short answers to what people ask us most. Still unsure? Send an inquiry." />
          <div className="mr-acc">
            {FAQS.map((f, i) => (
              <div key={f.q} className="mr-acc-i">
                <h3>
                  <button className="mr-acc-q" aria-expanded={open === i} aria-controls={`mr-faq-${i}`} id={`mr-faq-b-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                    {f.q}<Icon name="plus" />
                  </button>
                </h3>
                <div className={`mr-acc-p ${open === i ? "mr-open" : ""}`} id={`mr-faq-${i}`} role="region" aria-labelledby={`mr-faq-b-${i}`}>
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CONTACT + LEAFLET MAP (loaded from CDN inside useEffect)
// ============================================================
interface LMap { remove(): void }
interface LeafletLib {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap & { setView(c: [number, number], z: number): LMap };
  tileLayer(u: string, o: { attribution: string; maxZoom: number }): { addTo(m: LMap): unknown };
  divIcon(o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
  marker(c: [number, number], o: { icon: unknown }): { addTo(m: LMap): { bindPopup(h: string): { openPopup(): void } } };
}
type LWin = Window & { L?: LeafletLib };

function MapBox() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let dead = false;
    const base = "https://unpkg.com/leaflet@1.9.4/dist/";
    if (!document.querySelector("link[data-mr-leaflet]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet"; l.href = base + "leaflet.css"; l.setAttribute("data-mr-leaflet", "1");
      document.head.appendChild(l);
    }
    const init = () => {
      const L = (window as LWin).L;
      if (dead || !L || !el.current || map) return;
      const m = L.map(el.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      map = m;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(m);
      const icon = L.divIcon({
        className: "mr-pin",
        html: '<svg width="40" height="48" viewBox="0 0 24 28" xmlns="http://www.w3.org/2000/svg"><path d="M12 27s9-8 9-15a9 9 0 0 0-18 0c0 7 9 15 9 15z" fill="#F2C400" stroke="#171A30" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="#171A30"/></svg>',
        iconSize: [40, 48], iconAnchor: [20, 46], popupAnchor: [0, -42],
      });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(m).bindPopup(`<strong>${MAP_CONFIG.markerLabel}</strong><br/>${ADDRESS}`).openPopup();
    };
    if ((window as LWin).L) init();
    else {
      let s = document.querySelector<HTMLScriptElement>("script[data-mr-leaflet]");
      if (!s) {
        s = document.createElement("script");
        s.src = base + "leaflet.js"; s.async = true; s.setAttribute("data-mr-leaflet", "1");
        document.body.appendChild(s);
      }
      s.addEventListener("load", init);
    }
    return () => {
      dead = true;
      if (map) { map.remove(); map = null; }
    };
  }, []);
  return <div className="mr-map" ref={el} role="region" aria-label={`Map showing ${MAP_CONFIG.markerLabel} at ${ADDRESS}`} />;
}

function Contact() {
  return (
    <section id="contact" className="mr-section mr-dark" aria-labelledby="mr-contact-h">
      <div className="mr-container">
        <SectionHeader n="09" eyebrow="Contact & pickup" title="Send an inquiry" intro="Tell us the bike and dates. We reply with the final rate and pickup time, usually within the hour." />
        <div className="mr-contact-grid">
          <Reveal>
            <ul className="mr-info">
              <li><Icon name="pin" /><div><strong>Pickup shop</strong>{ADDRESS}</div></li>
              <li><Icon name="phone" /><div><strong>Phone / Viber</strong><a href="tel:+639175550142">{PHONE}</a></div></li>
              <li><Icon name="mail" /><div><strong>Email</strong><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></li>
              <li><Icon name="clock" /><div><strong>Hours</strong>Mon to Sun, 8 AM to 6 PM<br />Returns until 8 PM by arrangement</div></li>
              <li><Icon name="wrench" /><div><strong>Follow us</strong>
                <div className="mr-social" style={{ marginTop: "var(--mr-s2)" }}>
                  <a href="#" aria-label="Facebook"><Icon name="fb" /></a>
                  <a href="#" aria-label="Instagram"><Icon name="ig" /></a>
                </div></div></li>
            </ul>
            <div className="mr-contact-img"><Photo img={SITE_IMAGES.contact} alt="Pickup area at the Motorcycle Rental Cavite shop" w={800} h={450} /></div>
          </Reveal>
          <Reveal delay={100}>
            <div className="mr-form" role="group" aria-labelledby="mr-form-h">
              <h3 id="mr-form-h" className="mr-h mr-h3">Rental inquiry</h3>
              <div className="mr-f"><label htmlFor="mr-name">Full name</label><input id="mr-name" type="text" placeholder="Juan dela Cruz" autoComplete="name" /></div>
              <div className="mr-two">
                <div className="mr-f"><label htmlFor="mr-email">Email</label><input id="mr-email" type="email" placeholder="you@email.com" autoComplete="email" /></div>
                <div className="mr-f"><label htmlFor="mr-phone">Phone number</label><input id="mr-phone" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></div>
              </div>
              <div className="mr-f"><label htmlFor="mr-bike">Motorcycle of interest</label>
                <select id="mr-bike" defaultValue="">
                  <option value="" disabled>Choose a motorcycle</option>
                  {BIKES.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.cat})</option>)}
                </select>
              </div>
              <div className="mr-f"><label htmlFor="mr-period">Rental period</label><input id="mr-period" type="text" placeholder="e.g. 3 days, starting Dec 12" /></div>
              <div className="mr-f"><label htmlFor="mr-msg">Message or question</label><textarea id="mr-msg" placeholder="Tell us about your trip, license type, or any questions." /></div>
              <button type="button" className="mr-btn mr-btn-p">Send Inquiry <Icon name="arrow" size={20} /></button>
            </div>
          </Reveal>
        </div>
        <MapBox />
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  // Read the year after mount: reading the current time during prerender is an error.
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return (
    <footer className="mr-foot mr-dark">
      <div className="mr-container">
        <div className="mr-foot-grid">
          <div>
            <img src={LOGO.url} alt="Motorcycle Rental Cavite logo" width={96} height={96} loading="lazy" decoding="async" />
            <p style={{ marginTop: "var(--mr-s2)" }}>Motorcycle rentals in Imus, Cavite.</p>
          </div>
          <nav aria-label="Footer">
            <h4>Explore</h4>
            <ul>{NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); goTo(n.id); }}>{n.l}</a></li>)}</ul>
          </nav>
          <div>
            <h4>Contact</h4>
            <p>{ADDRESS}</p>
            <p><a href="tel:+639175550142">{PHONE}</a></p>
            <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          </div>
          <div>
            <h4>Follow</h4>
            <div className="mr-social">
              <a href="#" aria-label="Facebook"><Icon name="fb" /></a>
              <a href="#" aria-label="Instagram"><Icon name="ig" /></a>
            </div>
          </div>
        </div>
        <div className="mr-copy"><span>&copy; {year} Motorcycle Rental Cavite. All rights reserved.</span><span>Open daily, 8 AM to 6 PM</span></div>
      </div>
    </footer>
  );
}

// ============================================================
// PAGE
// ============================================================
export default function Page() {
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon'][data-mr]");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      link.setAttribute("data-mr", "1");
      document.head.appendChild(link);
    }
    link.href = LOGO.url;
  }, []);
  return (
    <div className={`mr-root ${fDisplay.variable} ${fBody.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <div className="mr-edge" aria-hidden="true" style={{ marginTop: -1 }} />
        <Fleet />
        <Rates />
        <Requirements />
        <Why />
        <How />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}