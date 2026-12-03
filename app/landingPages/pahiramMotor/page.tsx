"use client";
/* eslint-disable @next/next/no-img-element */
/*
=== BRAND BRIEF: PAHIRAM MOTOR RENTAL (TAGAYTAY) ===
Mark: circular roundel. Gold ring with "PAHIRAM MOTOR" arched over the top and "RENTAL" under it, four gold stars,
a TAGAYTAY ribbon, and an inner scene of a navy scooter on a ridge above Taal Lake and volcano at golden hour.
Colors (sampled from the logo):
  #10234A navy   - surfaces (dark bands, hero, nav, footer)
  #0B1630 deep navy - text on gold, deepest surface
  #D8A63A gold   - ACTIONS (buttons) and key highlights
  #F1C96A light gold - highlight text on dark surfaces
  #8A5F00 deep gold - highlight text on light surfaces
  #F7EFDC / #FFFBF1 / #EBDDBB cream, paper, sand - light surfaces (tinted toward the logo's gold)
Personality: heritage, scenic, adventurous. Style: badge-like, warm golden hour, trustworthy.
Shape language: circular and geometric (roundel, ring, stars). Pill buttons, circular masks, star list markers.
Fonts: Cinzel (display: inscriptional caps that echo the roundel lettering) + Figtree (clean, legible body).
Avoid: neon, racing or stunt looks, sharp angular shapes, gradient text, cold greys, dealership styling.

HERO CONCEPT: Fleet scooter parked on a big cream roundel with a gold ring (the logo's circle), a lifestyle road photo
in a small overlapping circle, floating rate tag and pickup chip, headline "Borrow the road to Taal." beside it.

LAYOUT RECIPE:
  Nav: (b) floating pill (full-width bar on mobile)   Hero: (d) bike on logo-motif roundel, headline beside
  Fleet: (a) snap-scroll strip with arrows            Rates: (c) spec-sheet table + inclusions, add-ons, policy
  Requirements: (a) numbered index on dark band       Why: (d) us vs typical rental
  How it works: (a) vertical line that draws on scroll, alternating sides
  About: (b) pull-quote, photo and stats side column  Testimonials: (c) featured review with selectable thumbnails
  FAQ: (a) two columns, sticky heading                Contact: (c) form on a dark panel, map below
  Footer: (b) two rows with link bar
  SectionHeader layouts used: left, split, side-rail, stacked.
*/
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, ReactNode, RefObject } from "react";
import { Cinzel, Figtree } from "next/font/google";

const fontDisplay = Cinzel({
  subsets: ["latin"],
  weight: ["600", "800"],
  display: "swap",
  variable: "--font-mr-display",
  fallback: ["Georgia", "Times New Roman", "serif"],
});
const fontBody = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mr-body",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

interface ImgCfg {
  label: string;
  url: string;
}

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO: ImgCfg = {
  label: "Brand logo (navbar, footer, loading screen, favicon)",
  url: "https://scontent.fmnl17-2.fna.fbcdn.net/v/t39.30808-6/795189525_122100496503482711_1782209743246675576_n.jpg?stp=dst-jpg_tt6&cstp=mx896x896&ctp=s896x896&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=1x-g9TrD_L0Q7kNvwFP9fC8&_nc_oc=AdqZ-m-bKhLltAQnrrgz9smaoOiVEg4LO0n5CBUH8vFP8jRaG_Glkrq-AjreOXS-O3Y&_nc_zt=23&_nc_ht=scontent.fmnl17-2.fna&_nc_gid=tR57PLSBjKjovo4Dmy3W6w&_nc_ss=7b3a8&oh=00_AQVkDtHsVOuHpPFqSoTu3B_viK32JPJXEFMfq7nStJeg5Q&oe=6B16E85F",
};

// ===== SITE IMAGES =====
const SITE_IMAGES: Record<string, ImgCfg> = {
  hero: { label: "HERO - Taal Volcano across Taal Lake seen from the Tagaytay ridge (small circle frame on the hero roundel)", url: "https://i.pinimg.com/1200x/b4/65/8c/b4658c05881e779ccc83ea21cd0e2020.jpg" },
  about: { label: "ABOUT US - white scooter parked beside a grass field", url: "https://unsplash.com/photos/N7ImBKIJJXo/download?force=true&w=1200" },
  contact: { label: "CONTACT - red scooter parked in front of a building (pickup spot)", url: "https://unsplash.com/photos/F8cbdSjjWSU/download?force=true&w=1200" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, ImgCfg> = {
  "bike-1": { label: "MOTORCYCLE - Automatic Scooter 125 (Scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/7f/ee/24/7fee2446382004d9fb0855590b4a01c8.jpg" },
  "bike-2": { label: "MOTORCYCLE - Automatic Scooter 150 (Scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "bike-3": { label: "MOTORCYCLE - Touring Scooter 160 (Scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "bike-4": { label: "MOTORCYCLE - Underbone 115 (Underbone) - white background (verify model and category)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "bike-5": { label: "MOTORCYCLE - Adventure Big Bike 400 (Big Bike) - white background (verify model and category)", url: "https://i.pinimg.com/736x/a1/8d/6a/a18d6a42c5ac0733001359805b1d6102.jpg" },
  "bike-6": { label: "MOTORCYCLE - Maxi Scooter 155 (Scooter) - white background (verify model and category)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in Tagaytay City, Cavite)",
  lat: 14.1153,
  lng: 120.9621,
  zoom: 15,
  markerLabel: "Pahiram Motor Rental",
};

// ===== CSS =====
const CSS = `
.mr-root{
  --mr-navy-900:#0B1630; --mr-navy:#10234A; --mr-navy-700:#1A3262;
  --mr-gold:#D8A63A; --mr-gold-light:#F1C96A; --mr-gold-deep:#8A5F00;
  --mr-cream:#F7EFDC; --mr-cream-2:#EBDDBB; --mr-paper:#FFFBF1;
  --mr-ink:#0F1B36; --mr-muted:#4B5876; --mr-muted-dark:#B9C2D8;
  --mr-border:#D6C6A0; --mr-border-dark:rgba(241,201,106,.3);
  /* pairs: gold bg + navy-900 text ~8:1; navy bg + cream ~14:1; cream bg + ink ~15:1; navy + muted-dark ~8.8:1; cream + muted ~6.3:1; paper + gold-deep ~5.5:1 */
  --mr-action-bg:var(--mr-gold); --mr-on-action:var(--mr-navy-900); --mr-action-hover:var(--mr-gold-light);
  --mr-s1:4px; --mr-s2:8px; --mr-s3:16px; --mr-s4:24px; --mr-s5:32px; --mr-s6:48px; --mr-s7:64px; --mr-s8:96px; --mr-s9:128px;
  --mr-sec-y:var(--mr-s7); --mr-container:1200px; --mr-gutter:20px;
  --mr-r-sm:8px; --mr-r-md:16px; --mr-r-lg:28px; --mr-r-pill:999px;
  --mr-shadow-1:0 8px 24px rgba(11,22,48,.14); --mr-shadow-2:0 20px 48px rgba(11,22,48,.3);
  --mr-z-base:1; --mr-z-raised:5; --mr-z-nav:50; --mr-z-menu:60; --mr-z-loader:100;
  --mr-ease:cubic-bezier(.22,.7,.2,1); --mr-t:240ms;
  --mr-nav-h:60px;
  --mr-fs-xs:12px; --mr-fs-sm:14px; --mr-fs-md:16px; --mr-fs-lg:20px; --mr-fs-xl:28px;
  --mr-fs-2xl:clamp(28px,4.6vw,44px); --mr-fs-3xl:clamp(34px,5vw,64px);
  --mr-bg:var(--mr-navy-900); --mr-fg:var(--mr-cream); --mr-fg-2:var(--mr-muted-dark); --mr-line:var(--mr-border-dark);
  --mr-hl:var(--mr-gold-light); --mr-card:var(--mr-navy-700); --mr-focus:var(--mr-gold-light);
  position:relative; background:var(--mr-bg); color:var(--mr-fg); color-scheme:light;
  font-family:var(--font-mr-body),system-ui,"Segoe UI",Arial,sans-serif; font-size:var(--mr-fs-md); line-height:1.6;
  overflow-x:clip; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
}
@media(min-width:768px){.mr-root{--mr-sec-y:var(--mr-s8);--mr-gutter:32px;--mr-nav-h:64px}}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box}
.mr-root ::selection{background:var(--mr-gold);color:var(--mr-navy-900)}
.mr-root :is(h1,h2,h3,h4,p,ul,ol,dl,dd,dt,figure,blockquote){margin:0;padding:0}
.mr-root :is(ul,ol){list-style:none}
.mr-root :is(h1,h2,h3,h4){font-family:var(--font-mr-display),Georgia,serif;font-weight:800;color:var(--mr-fg);line-height:1.1;letter-spacing:-.005em;overflow-wrap:anywhere}
.mr-root a{color:var(--mr-fg);text-decoration:none}
.mr-root button{font:inherit;cursor:pointer;background:none;border:0;margin:0;padding:0;color:var(--mr-fg);text-align:inherit}
.mr-root img{display:block;max-width:100%}
.mr-root :is(input,select,textarea){font:inherit;margin:0;border-radius:0;appearance:none;-webkit-appearance:none}
.mr-root :focus-visible{outline:3px solid var(--mr-focus);outline-offset:3px}
.mr-wrap{width:100%;max-width:calc(var(--mr-container) + 2 * var(--mr-gutter));margin-inline:auto;padding-inline:var(--mr-gutter)}
.mr-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mr-num{font-variant-numeric:tabular-nums}

/* surfaces: every surface sets bg + matching text tokens */
.mr-s-navy{--mr-bg:var(--mr-navy);--mr-fg:var(--mr-cream);--mr-fg-2:var(--mr-muted-dark);--mr-line:var(--mr-border-dark);--mr-hl:var(--mr-gold-light);--mr-card:var(--mr-navy-700);--mr-focus:var(--mr-gold-light)}
.mr-s-deep{--mr-bg:var(--mr-navy-900);--mr-fg:var(--mr-cream);--mr-fg-2:var(--mr-muted-dark);--mr-line:var(--mr-border-dark);--mr-hl:var(--mr-gold-light);--mr-card:var(--mr-navy);--mr-focus:var(--mr-gold-light)}
.mr-s-cream{--mr-bg:var(--mr-cream);--mr-fg:var(--mr-ink);--mr-fg-2:var(--mr-muted);--mr-line:var(--mr-border);--mr-hl:var(--mr-gold-deep);--mr-card:var(--mr-paper);--mr-focus:var(--mr-navy)}
.mr-s-paper{--mr-bg:var(--mr-paper);--mr-fg:var(--mr-ink);--mr-fg-2:var(--mr-muted);--mr-line:var(--mr-border);--mr-hl:var(--mr-gold-deep);--mr-card:var(--mr-cream);--mr-focus:var(--mr-navy)}
.mr-s-gold{--mr-bg:var(--mr-gold);--mr-fg:var(--mr-navy-900);--mr-fg-2:var(--mr-navy-900);--mr-line:rgba(11,22,48,.35);--mr-hl:var(--mr-navy-900);--mr-card:var(--mr-paper);--mr-focus:var(--mr-navy-900)}
.mr-sec{position:relative;background:var(--mr-bg);color:var(--mr-fg);padding-block:var(--mr-sec-y);scroll-margin-top:88px}
.mr-sec :is(p,li,dd,dt,span){color:inherit}

/* section header */
.mr-sh{display:grid;gap:var(--mr-s3);margin-bottom:var(--mr-s6)}
.mr-eyebrow{display:flex;align-items:center;gap:12px;font-size:var(--mr-fs-xs);letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:var(--mr-hl)}
.mr-eyebrow b{font-weight:700;border:1px solid currentColor;border-radius:var(--mr-r-pill);padding:2px 10px;font-variant-numeric:tabular-nums}
.mr-h2{font-size:var(--mr-fs-2xl);color:var(--mr-fg)}
.mr-intro{color:var(--mr-fg-2);max-width:62ch}
.mr-hl{font-style:normal;color:var(--mr-hl);background:linear-gradient(var(--mr-hl),var(--mr-hl)) 0 94%/100% .07em no-repeat}
.mr-sh--left{max-width:720px}
.mr-sh--stacked{text-align:center;justify-items:center;max-width:700px;margin-inline:auto}
.mr-sh--stacked .mr-eyebrow{justify-content:center}
@media(min-width:900px){
  .mr-sh--split{grid-template-columns:minmax(0,7fr) minmax(0,5fr);align-items:end;gap:var(--mr-s3) var(--mr-s6)}
  .mr-sh--split .mr-eyebrow{grid-column:1/-1}
  .mr-sh--rail{grid-template-columns:minmax(0,3fr) minmax(0,9fr);gap:var(--mr-s3) var(--mr-s5)}
  .mr-sh--rail .mr-eyebrow{grid-column:1;grid-row:1/3;align-self:start;padding-top:12px}
  .mr-sh--rail .mr-h2,.mr-sh--rail .mr-intro{grid-column:2}
}

/* buttons */
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 28px;border-radius:var(--mr-r-pill);border:2px solid transparent;font-weight:700;font-size:15px;letter-spacing:.02em;line-height:1.2;text-align:center;white-space:nowrap;cursor:pointer;transition:background var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease),border-color var(--mr-t) var(--mr-ease),transform var(--mr-t) var(--mr-ease)}
.mr-btn--sm{min-height:44px;padding:0 20px;font-size:var(--mr-fs-sm)}
.mr-btn svg{transition:transform var(--mr-t) var(--mr-ease)}
.mr-btn:hover svg{transform:translateX(3px)}
.mr-btn--primary{background:var(--mr-action-bg);color:var(--mr-on-action);border-color:var(--mr-action-bg)}
.mr-btn--primary:hover,.mr-btn--primary:focus-visible{background:var(--mr-action-hover);color:var(--mr-on-action);border-color:var(--mr-action-hover)}
.mr-btn--primary:active{background:#C0912B;color:var(--mr-navy-900);border-color:#C0912B}
.mr-btn--ghost{background:transparent;color:var(--mr-cream);border-color:rgba(247,239,220,.7)}
.mr-btn--ghost:hover,.mr-btn--ghost:focus-visible{background:var(--mr-cream);color:var(--mr-navy-900);border-color:var(--mr-cream)}
.mr-btn--ghost:active{background:var(--mr-cream-2);color:var(--mr-navy-900)}
.mr-btn--line{background:transparent;color:var(--mr-navy);border-color:var(--mr-navy)}
.mr-btn--line:hover,.mr-btn--line:focus-visible{background:var(--mr-navy);color:var(--mr-cream);border-color:var(--mr-navy)}
.mr-btn--line:active{background:var(--mr-navy-900);color:var(--mr-cream)}
.mr-btn:disabled{background:#9A8A66;color:var(--mr-navy-900);border-color:#9A8A66;cursor:not-allowed}

/* media: lifestyle treatment + placeholders */
.mr-photo{position:relative;aspect-ratio:var(--ar,4/3);border-radius:var(--mr-photo-r,var(--mr-r-lg));overflow:hidden;background:var(--mr-navy-700);border:1px solid var(--mr-border-dark);isolation:isolate}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:saturate(.85) contrast(1.05);transition:transform 400ms var(--mr-ease)}
.mr-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,35,74,.18),rgba(16,35,74,.42)),linear-gradient(135deg,rgba(216,166,58,.2),transparent 60%);pointer-events:none}
.mr-ph{width:100%;height:100%;min-height:120px;display:grid;place-items:center;align-content:center;gap:8px;padding:16px;text-align:center;font-size:var(--mr-fs-xs);background:var(--mr-navy-700);color:var(--mr-cream)}
.mr-ph svg{color:var(--mr-gold-light)}
.mr-star-li{position:relative;padding-left:24px}
.mr-star-li::before{content:"";position:absolute;left:0;top:.5em;width:12px;height:12px;background:var(--mr-hl);clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}

/* reveal */
.mr-reveal{transition:opacity 400ms var(--mr-ease) var(--mr-d,0ms),transform 400ms var(--mr-ease) var(--mr-d,0ms)}
.mr-js .mr-reveal:not(.is-in){opacity:0;transform:translateY(18px)}

/* loader */
.mr-loader{position:fixed;inset:0;z-index:var(--mr-z-loader);display:grid;place-items:center;background:var(--mr-navy);color:var(--mr-cream);transition:opacity 300ms var(--mr-ease)}
.mr-loader.is-out{opacity:0;pointer-events:none}
.mr-ld{display:grid;justify-items:center;gap:var(--mr-s4)}
.mr-ld-mark{position:relative;width:172px;height:172px;display:grid;place-items:center}
.mr-ld-mark img,.mr-ld-mark .mr-logo-fb{width:136px;height:136px;border-radius:50%;object-fit:cover;background:var(--mr-navy-900)}
.mr-ld-ring{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.mr-ld-ring circle{fill:none;stroke-width:3;stroke-linecap:round}
.mr-ld-ring .t{stroke:rgba(241,201,106,.22)}
.mr-ld-ring .p{stroke:var(--mr-gold-light);stroke-dasharray:490;stroke-dashoffset:490;animation:mr-ring 1.2s var(--mr-ease) forwards}
.mr-ld-label{font-size:var(--mr-fs-xs);letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:var(--mr-muted-dark);display:flex;gap:10px;align-items:center}
.mr-ld-label svg{color:var(--mr-gold-light)}
@keyframes mr-ring{to{stroke-dashoffset:0}}
.mr-logo-fb{display:grid;place-items:center;border-radius:50%;background:var(--mr-gold);color:var(--mr-navy-900)}

/* nav */
.mr-nav{position:fixed;top:0;left:0;right:0;z-index:var(--mr-z-nav);pointer-events:none;color:var(--mr-cream)}
.mr-nav-in{pointer-events:auto;height:var(--mr-nav-h);display:flex;align-items:center;justify-content:space-between;gap:var(--mr-s3);padding:0 var(--mr-s3);background:rgba(11,22,48,.86);color:var(--mr-cream);border-bottom:1px solid var(--mr-border-dark);backdrop-filter:blur(10px);transition:background var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease),height var(--mr-t) var(--mr-ease)}
.mr-nav.is-scrolled .mr-nav-in{background:var(--mr-paper);color:var(--mr-ink);box-shadow:var(--mr-shadow-1);border-color:var(--mr-border)}
.mr-brand{display:flex;align-items:center;gap:10px;font-family:var(--font-mr-display),Georgia,serif;font-weight:800;font-size:17px;letter-spacing:.04em;color:var(--mr-cream);white-space:nowrap}
.mr-nav.is-scrolled .mr-brand{color:var(--mr-ink)}
.mr-brand img,.mr-brand .mr-logo-fb{width:40px;height:40px;border-radius:50%;object-fit:cover;flex:none}
.mr-links{display:none}
.mr-links a{position:relative;display:inline-flex;align-items:center;min-height:44px;padding:0 12px;font-size:var(--mr-fs-sm);font-weight:600;color:var(--mr-cream);transition:color var(--mr-t) var(--mr-ease)}
.mr-links a::after{content:"";position:absolute;left:12px;right:12px;bottom:8px;height:2px;background:var(--mr-gold);transform:scaleX(0);transform-origin:left;transition:transform var(--mr-t) var(--mr-ease)}
.mr-links a:hover::after,.mr-links a:focus-visible::after{transform:scaleX(1)}
.mr-nav.is-scrolled .mr-links a{color:var(--mr-ink)}
.mr-nav-cta{display:none}
.mr-burger{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--mr-border-dark);color:var(--mr-cream)}
.mr-nav.is-scrolled .mr-burger{color:var(--mr-ink);border-color:var(--mr-border)}
.mr-nav .mr-burger:focus-visible,.mr-nav .mr-links a:focus-visible{outline-color:var(--mr-gold)}
.mr-menu{position:fixed;inset:0;z-index:var(--mr-z-menu);background:var(--mr-navy-900);color:var(--mr-cream);display:flex;flex-direction:column;padding:var(--mr-s4) var(--mr-gutter);transform:translateX(100%);visibility:hidden;transition:transform 300ms var(--mr-ease),visibility 0s linear 300ms}
.mr-menu.is-open{transform:none;visibility:visible;transition:transform 300ms var(--mr-ease)}
.mr-menu-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--mr-s5)}
.mr-menu-x{width:48px;height:48px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--mr-border-dark);color:var(--mr-cream);background:transparent}
.mr-menu-x:hover{background:var(--mr-cream);color:var(--mr-navy-900)}
.mr-menu nav{display:grid;gap:4px;flex:1;align-content:start}
.mr-menu nav a{display:flex;align-items:center;min-height:56px;font-family:var(--font-mr-display),Georgia,serif;font-weight:800;font-size:24px;color:var(--mr-cream);border-bottom:1px solid var(--mr-border-dark)}
.mr-menu nav a:hover{color:var(--mr-gold-light)}
@media(min-width:1024px){
  .mr-nav{top:12px;padding-inline:16px}
  .mr-nav-in{max-width:var(--mr-container);margin-inline:auto;border-radius:var(--mr-r-pill);border:1px solid var(--mr-border-dark);padding:0 10px 0 16px}
  .mr-nav.is-scrolled .mr-nav-in{height:56px;border-color:var(--mr-border)}
  .mr-links{display:flex;gap:2px}
  .mr-nav-cta{display:inline-flex}
  .mr-burger{display:none}
}

/* hero */
.mr-hero{position:relative;min-height:clamp(640px,100svh,920px);padding-top:calc(var(--mr-nav-h) + 24px);display:flex;flex-direction:column;background:radial-gradient(60% 60% at 76% 46%,rgba(216,166,58,.2),transparent 70%),var(--mr-bg);scroll-margin-top:0}
.mr-hero::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-radial-gradient(circle at 76% 46%,transparent 0 150px,rgba(241,201,106,.09) 151px 152px)}
.mr-hero>*{position:relative}
.mr-hero-main{flex:1;display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s5);align-items:center;padding-block:var(--mr-s3) var(--mr-s6)}
.mr-hero-copy{display:grid;gap:var(--mr-s4);justify-items:start}
.mr-h1{font-size:var(--mr-fs-3xl);line-height:1.04;letter-spacing:-.01em}
.mr-ln{display:block;overflow:hidden;padding-bottom:.12em}
.mr-ln>span{display:block;transition:transform 300ms var(--mr-ease)}
.mr-hero-desc{color:var(--mr-fg-2);max-width:46ch;font-size:17px}
.mr-ctas{display:grid;gap:12px;width:100%}
.mr-ctas .mr-btn{width:100%}
.mr-hero-rail{display:none}
.mr-hero-fade{transition:opacity 400ms var(--mr-ease),transform 400ms var(--mr-ease)}
.mr-js .mr-hero:not(.is-in) .mr-hero-fade{opacity:0;transform:translateY(16px)}
.mr-js .mr-hero:not(.is-in) .mr-stage{opacity:0;transform:translateX(40px)}
.mr-hero.is-in .mr-ln:nth-child(2)>span{transition-delay:90ms}
.mr-hero.is-in .mr-ln:nth-child(3)>span{transition-delay:180ms}
.mr-js .mr-hero:not(.is-in) .mr-ln>span{transform:translateY(108%)}
.mr-hero.is-in .mr-d1{transition-delay:260ms}.mr-hero.is-in .mr-d2{transition-delay:340ms}.mr-hero.is-in .mr-d3{transition-delay:640ms}
.mr-stage{position:relative;width:min(100%,560px);aspect-ratio:1/1;margin-inline:auto;transition:opacity 400ms var(--mr-ease) 200ms,transform 400ms var(--mr-ease) 200ms}
.mr-stage-par{position:absolute;inset:0;transform:translate3d(0,calc(var(--mr-py,0) * -0.04px),0)}
.mr-circle{position:absolute;inset:8%;border-radius:50%;background:radial-gradient(circle at 50% 36%,var(--mr-paper),var(--mr-cream-2));border:6px solid var(--mr-gold);box-shadow:0 0 0 12px rgba(216,166,58,.16),var(--mr-shadow-2);overflow:hidden;isolation:isolate}
.mr-circle::before{content:"";position:absolute;left:22%;right:22%;bottom:23%;height:5%;border-radius:50%;background:radial-gradient(ellipse,rgba(11,22,48,.38),transparent 70%)}
.mr-circle img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:10%;mix-blend-mode:multiply}
.mr-circle .mr-hero-logo{object-fit:cover;padding:0;mix-blend-mode:normal}
.mr-circle .mr-ph{position:absolute;inset:0;background:var(--mr-cream-2);color:var(--mr-ink)}
.mr-stage-photo{position:absolute;left:0;bottom:3%;width:34%;--ar:1/1;--mr-photo-r:50%;border:4px solid var(--mr-gold);z-index:var(--mr-z-raised)}
.mr-tag{position:absolute;top:4%;right:0;z-index:var(--mr-z-raised);display:grid;gap:0;padding:10px 18px;border-radius:var(--mr-r-md);background:var(--mr-gold-deep);color:#fff;border:1px solid rgba(241,201,106,.55);box-shadow:var(--mr-shadow-1)}
.mr-tag small{font-size:var(--mr-fs-xs);letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#fff}
.mr-tag strong{font-family:var(--font-mr-display),Georgia,serif;font-size:22px;line-height:1.1;color:#fff}
.mr-chip{position:absolute;bottom:5%;right:0;z-index:var(--mr-z-raised);display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:var(--mr-r-pill);background:var(--mr-navy-900);color:var(--mr-cream);border:1px solid var(--mr-gold);font-size:13px;font-weight:600}
.mr-chip svg{color:var(--mr-gold-light)}
.mr-trust{border-top:1px solid var(--mr-border-dark);background:rgba(11,22,48,.55);color:var(--mr-cream)}
.mr-trust ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.mr-trust li{display:flex;align-items:center;gap:12px;padding:16px 12px;font-size:var(--mr-fs-sm);font-weight:600;color:var(--mr-cream);border-bottom:1px solid var(--mr-border-dark)}
.mr-trust li:nth-child(odd){border-right:1px solid var(--mr-border-dark)}
.mr-trust li:nth-last-child(-n+2){border-bottom:0}
.mr-trust .ic{flex:none;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;background:var(--mr-gold);color:var(--mr-navy-900)}
@media(min-width:768px){
  .mr-ctas{display:flex;width:auto}.mr-ctas .mr-btn{width:auto}
  .mr-trust ul{grid-template-columns:repeat(4,minmax(0,1fr))}
  .mr-trust li{border-bottom:0;padding:20px 20px;border-right:1px solid var(--mr-border-dark)}
  .mr-trust li:last-child{border-right:0}
}
@media(min-width:1024px){
  .mr-hero-main{grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:var(--mr-s6)}
  .mr-stage{width:min(100%,560px,max(380px,calc(100svh - 300px)))}
}
@media(min-width:1360px){
  .mr-hero-rail{display:block;position:absolute;left:20px;top:50%;writing-mode:vertical-rl;transform:translateY(calc(-50% + var(--mr-py,0) * 0.03px)) rotate(180deg);font-size:var(--mr-fs-xs);letter-spacing:.3em;text-transform:uppercase;font-weight:700;color:var(--mr-muted-dark)}
}

/* fleet */
.mr-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--mr-s3);margin-bottom:var(--mr-s4)}
.mr-chips{display:flex;flex-wrap:wrap;gap:8px}
.mr-chipbtn{min-height:48px;padding:0 26px;border-radius:var(--mr-r-pill);border:2px solid var(--mr-navy);background:transparent;color:var(--mr-navy);font-weight:700;font-size:var(--mr-fs-sm);transition:background var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease)}
.mr-chipbtn:hover{background:rgba(16,35,74,.1);color:var(--mr-navy)}
.mr-chipbtn.is-active{background:var(--mr-navy);color:var(--mr-cream);border-color:var(--mr-navy)}
.mr-arrows{display:flex;gap:8px}
.mr-arrow{width:48px;height:48px;display:grid;place-items:center;border-radius:50%;border:2px solid var(--mr-navy);background:transparent;color:var(--mr-navy);transition:background var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease)}
.mr-arrow:hover{background:var(--mr-navy);color:var(--mr-cream)}
.mr-strip{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px var(--mr-gutter) 28px;margin-inline:calc(-1 * var(--mr-gutter));scroll-padding-inline:var(--mr-gutter);scrollbar-width:thin;scrollbar-color:var(--mr-navy) transparent;overscroll-behavior-x:contain}
.mr-bike{flex:0 0 80vw;max-width:380px;scroll-snap-align:start;display:flex;flex-direction:column;background:var(--mr-paper);color:var(--mr-ink);border:1px solid var(--mr-border);border-radius:var(--mr-r-lg);overflow:hidden;transition:transform var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease)}
.mr-bike:hover{transform:translateY(-4px);box-shadow:var(--mr-shadow-2)}
.mr-bike-stage{position:relative;aspect-ratio:4/3;background:#fff;isolation:isolate;overflow:hidden}
.mr-bike-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:8%;transition:transform 400ms var(--mr-ease);z-index:var(--mr-z-base)}
.mr-bike:hover .mr-bike-stage img{transform:scale(1.05)}
.mr-bike-stage .mr-ph{position:absolute;inset:0;background:var(--mr-cream-2);color:var(--mr-ink)}
.mr-bike-stage .mr-price{position:absolute;top:12px;left:12px;z-index:var(--mr-z-raised);padding:6px 14px;border-radius:var(--mr-r-pill);background:var(--mr-navy-900);color:#fff;font-weight:700;font-size:var(--mr-fs-sm)}
.mr-bike-body{display:flex;flex-direction:column;gap:var(--mr-s3);padding:var(--mr-s4);flex:1}
.mr-cat{font-size:var(--mr-fs-xs);letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--mr-gold-deep)}
.mr-bike h3{font-size:22px;color:var(--mr-ink)}
.mr-specs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-block:1px solid var(--mr-border)}
.mr-specs div{padding:10px 8px;border-right:1px solid var(--mr-border)}
.mr-specs div:first-child{padding-left:0}
.mr-specs div:last-child{border-right:0}
.mr-specs dt{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--mr-muted);font-weight:700}
.mr-specs dd{font-size:var(--mr-fs-sm);font-weight:700;color:var(--mr-ink)}
.mr-desc{color:var(--mr-muted);font-size:15px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.mr-bike-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}
.mr-bike-btns .mr-btn{flex:1 1 auto}
.mr-det{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-t) var(--mr-ease)}
.mr-det.is-open{grid-template-rows:1fr}
.mr-det>div{overflow:hidden;min-height:0}
.mr-det dl{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding-top:var(--mr-s3);border-top:1px dashed var(--mr-border)}
.mr-det dt{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--mr-muted);font-weight:700}
.mr-det dd{font-weight:700;color:var(--mr-ink)}
.mr-det .good{grid-column:1/-1}
@media(min-width:768px){.mr-bike{flex-basis:360px}}

/* rates */
.mr-table{width:100%;border-collapse:collapse;color:var(--mr-ink)}
.mr-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.mr-table,.mr-table tbody,.mr-table tr,.mr-table td{display:block}
.mr-table tr{border:1px solid var(--mr-border);border-radius:var(--mr-r-md);padding:var(--mr-s3);margin-bottom:var(--mr-s3);background:var(--mr-paper)}
.mr-table td{display:flex;justify-content:space-between;align-items:baseline;gap:var(--mr-s3);padding:8px 0;border-bottom:1px solid var(--mr-border);text-align:right}
.mr-table td:last-child{border-bottom:0}
.mr-table td::before{content:attr(data-label);font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--mr-muted);text-align:left}
.mr-table td.cat{display:block;text-align:left;font-family:var(--font-mr-display),Georgia,serif;font-weight:800;font-size:22px;color:var(--mr-ink)}
.mr-table td.cat::before{display:none}
.mr-table td.cat small{display:block;font-family:var(--font-mr-body),system-ui,sans-serif;font-weight:500;font-size:var(--mr-fs-sm);color:var(--mr-muted)}
.mr-rate{font-family:var(--font-mr-display),Georgia,serif;font-weight:800;font-size:24px;color:var(--mr-ink)}
.mr-save{display:block;font-size:var(--mr-fs-xs);font-weight:700;color:var(--mr-gold-deep)}
@media(min-width:900px){
  .mr-table{display:table}
  .mr-table thead{position:static;width:auto;height:auto;overflow:visible;clip:auto;display:table-header-group}
  .mr-table tbody{display:table-row-group}
  .mr-table tr{display:table-row;border:0;border-radius:0;padding:0;margin:0;background:transparent}
  .mr-table th{padding:12px 16px;text-align:left;font-size:var(--mr-fs-xs);letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--mr-muted);border-bottom:2px solid var(--mr-navy)}
  .mr-table td{display:table-cell;padding:24px 16px;text-align:left;border-bottom:1px solid var(--mr-border);vertical-align:middle}
  .mr-table td::before{display:none}
  .mr-table td:last-child{border-bottom:1px solid var(--mr-border)}
  .mr-table td.cat{display:table-cell}
}
.mr-two{display:grid;gap:var(--mr-s4);margin-top:var(--mr-s6)}
@media(min-width:900px){.mr-two{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.mr-panel{background:var(--mr-card);color:var(--mr-fg);border:1px solid var(--mr-line);border-radius:var(--mr-r-lg);padding:var(--mr-s5)}
.mr-panel h3{font-size:var(--mr-fs-xl);margin-bottom:var(--mr-s3)}
.mr-incl{display:grid;gap:12px}
.mr-incl li{display:flex;gap:12px;align-items:flex-start;color:var(--mr-fg)}
.mr-incl .ck{flex:none;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:var(--mr-navy);color:var(--mr-gold-light);margin-top:2px}
.mr-ruled li{display:flex;justify-content:space-between;gap:var(--mr-s3);padding:12px 0;border-bottom:1px solid var(--mr-line);color:var(--mr-fg)}
.mr-ruled li:last-child{border-bottom:0}
.mr-ruled b{font-variant-numeric:tabular-nums;white-space:nowrap}
.mr-policy{margin-top:var(--mr-s4);display:grid;border-radius:var(--mr-r-lg);background:var(--mr-navy);color:var(--mr-cream);padding:var(--mr-s4) var(--mr-s5);--mr-hl:var(--mr-gold-light)}
.mr-policy>div{padding:var(--mr-s3) 0;border-bottom:1px solid var(--mr-border-dark)}
.mr-policy>div:last-child{border-bottom:0}
.mr-policy h3{font-size:var(--mr-fs-lg);color:var(--mr-gold-light);margin-bottom:8px;display:flex;gap:10px;align-items:center}
.mr-policy p{color:var(--mr-muted-dark);font-size:15px}
@media(min-width:900px){.mr-policy{grid-template-columns:repeat(3,minmax(0,1fr));gap:0}.mr-policy>div{padding:var(--mr-s3) var(--mr-s4);border-bottom:0;border-right:1px solid var(--mr-border-dark)}.mr-policy>div:first-child{padding-left:0}.mr-policy>div:last-child{border-right:0;padding-right:0}}

/* requirements index */
.mr-idx{display:grid;gap:0}
.mr-idx li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:var(--mr-s3);padding:var(--mr-s4) 0;border-top:1px solid var(--mr-border-dark)}
.mr-idx .n{font-family:var(--font-mr-display),Georgia,serif;font-weight:800;font-size:44px;line-height:1;color:var(--mr-gold-light);font-variant-numeric:tabular-nums}
.mr-idx h3{font-size:var(--mr-fs-lg);margin-bottom:6px}
.mr-idx p{color:var(--mr-fg-2);max-width:48ch}
@media(min-width:900px){.mr-idx{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:var(--mr-s7)}.mr-idx li{grid-template-columns:88px minmax(0,1fr)}.mr-idx .n{font-size:60px}}

/* why: us vs typical */
.mr-vs-head{display:none}
.mr-vs li{display:grid;gap:var(--mr-s2);padding:var(--mr-s4) 0;border-top:1px solid var(--mr-line)}
.mr-vs h3{font-size:var(--mr-fs-lg)}
.mr-vs-cell{display:flex;gap:12px;align-items:flex-start;color:var(--mr-fg)}
.mr-vs-cell .lbl{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--mr-fg-2)}
.mr-vs-cell .ic{flex:none;width:28px;height:28px;display:grid;place-items:center;border-radius:50%}
.mr-vs-cell.us .ic{background:var(--mr-navy);color:var(--mr-gold-light)}
.mr-vs-cell.them{color:var(--mr-fg-2)}
.mr-vs-cell.them .ic{border:1.5px solid var(--mr-muted);color:var(--mr-muted)}
@media(min-width:768px){
  .mr-vs-head,.mr-vs li{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,4fr) minmax(0,4fr);gap:var(--mr-s4);align-items:start}
  .mr-vs-head{padding-bottom:12px;font-size:var(--mr-fs-xs);letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--mr-hl)}
  .mr-vs-cell .lbl{display:none}
  .mr-vs li{padding:var(--mr-s4) 0}
}

/* how it works */
.mr-steps{position:relative;display:grid;gap:var(--mr-s5);max-width:820px;margin-inline:auto}
.mr-steps-line{position:absolute;left:23px;top:24px;bottom:24px;width:2px;background:var(--mr-border)}
.mr-steps-fill{position:absolute;inset:0;background:var(--mr-gold-deep);transform:scaleY(var(--mr-prog,1));transform-origin:top}
.mr-step{position:relative;display:grid;grid-template-columns:48px minmax(0,1fr);gap:var(--mr-s3);align-items:start}
.mr-step .mr-node{width:48px;height:48px;display:grid;place-items:center;border-radius:50%;background:var(--mr-navy);color:#fff;border:3px solid var(--mr-paper);font-family:var(--font-mr-display),Georgia,serif;font-weight:800;position:relative;z-index:var(--mr-z-base)}
.mr-step-card{background:var(--mr-card);border:1px solid var(--mr-line);border-radius:var(--mr-r-lg);padding:var(--mr-s4);color:var(--mr-fg)}
.mr-step-card .ic{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--mr-gold);color:var(--mr-navy-900);margin:0 10px 0 0;vertical-align:middle}
.mr-step-card h3{display:inline;vertical-align:middle;font-size:var(--mr-fs-lg)}
.mr-step-card h3+p{margin-top:8px}
.mr-step-card p{color:var(--mr-fg-2);font-size:15px}
@media(min-width:900px){
  .mr-steps-line{left:calc(50% - 1px)}
  .mr-step{grid-template-columns:minmax(0,1fr) 48px minmax(0,1fr);gap:var(--mr-s5)}
  .mr-step .mr-node{grid-column:2;grid-row:1}
  .mr-step--l .mr-step-card{grid-column:1;grid-row:1;text-align:center}
  .mr-step--r .mr-step-card{grid-column:3;grid-row:1;text-align:center}
}

/* about */
.mr-about{display:grid;gap:var(--mr-s6)}
.mr-pull{font-family:var(--font-mr-display),Georgia,serif;font-weight:600;font-size:clamp(22px,2.8vw,32px);line-height:1.3;color:var(--mr-cream);border-left:4px solid var(--mr-gold);padding-left:var(--mr-s4);margin-block:var(--mr-s4)}
.mr-about-copy{display:grid;gap:var(--mr-s3);color:var(--mr-fg-2);max-width:62ch}
.mr-about-copy h3{font-size:var(--mr-fs-lg);margin-top:var(--mr-s2)}
.mr-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:var(--mr-s4)}
.mr-stat{padding:var(--mr-s3) var(--mr-s3) var(--mr-s3) 0;border-top:1px solid var(--mr-border-dark)}
.mr-stat strong{display:block;font-family:var(--font-mr-display),Georgia,serif;font-size:40px;line-height:1.1;color:var(--mr-gold-light)}
.mr-stat span{font-size:var(--mr-fs-sm);color:var(--mr-muted-dark)}
@media(min-width:1000px){.mr-about{grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:var(--mr-s7);align-items:start}}

/* testimonials */
.mr-tm{display:grid;gap:var(--mr-s4)}
.mr-tm-main{background:var(--mr-paper);color:var(--mr-ink);border-radius:var(--mr-r-lg);padding:var(--mr-s5);display:grid;gap:var(--mr-s4);align-content:space-between;min-height:320px;box-shadow:var(--mr-shadow-1)}
.mr-stars{display:flex;gap:2px;color:var(--mr-gold-deep)}
.mr-quote{font-size:clamp(20px,2.4vw,26px);line-height:1.45;font-weight:500;color:var(--mr-ink);max-width:40ch}
.mr-who{display:flex;gap:12px;align-items:center}
.mr-avatar{flex:none;width:48px;height:48px;display:grid;place-items:center;border-radius:50%;background:var(--mr-navy);color:var(--mr-gold-light);font-family:var(--font-mr-display),Georgia,serif;font-weight:800}
.mr-who b{display:block;color:var(--mr-ink)}
.mr-who span{font-size:var(--mr-fs-sm);color:var(--mr-muted)}
.mr-tm-list{display:grid;gap:12px;align-content:start}
.mr-thumb{display:flex;gap:12px;align-items:center;width:100%;min-height:64px;padding:10px 16px;border-radius:var(--mr-r-md);border:2px solid var(--mr-navy-900);background:transparent;color:var(--mr-navy-900);transition:background var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease)}
.mr-thumb:hover{background:rgba(11,22,48,.12);color:var(--mr-navy-900)}
.mr-thumb .mr-avatar{background:var(--mr-navy-900);color:var(--mr-gold-light)}
.mr-thumb b{display:block;color:inherit}
.mr-thumb small{color:inherit;font-size:var(--mr-fs-sm)}
.mr-thumb.is-active{background:var(--mr-navy-900);color:var(--mr-cream);border-color:var(--mr-navy-900)}
.mr-thumb.is-active .mr-avatar{background:var(--mr-gold);color:var(--mr-navy-900)}
@media(min-width:900px){.mr-tm{grid-template-columns:minmax(0,8fr) minmax(0,4fr)}.mr-tm-main{padding:var(--mr-s6)}}

/* faq */
.mr-faq{display:grid;gap:var(--mr-s5)}
.mr-faq-head{align-self:start}
.mr-faq-head .mr-sh{margin-bottom:var(--mr-s4)}
.mr-acc{border-top:1px solid var(--mr-line)}
.mr-acc-btn{display:flex;width:100%;align-items:center;justify-content:space-between;gap:var(--mr-s3);min-height:64px;padding:16px 8px;font-size:18px;font-weight:700;color:var(--mr-ink);background:transparent;transition:background var(--mr-t) var(--mr-ease)}
.mr-acc-btn:hover{background:rgba(16,35,74,.07);color:var(--mr-ink)}
.mr-acc-btn .pm{flex:none;width:32px;height:32px;display:grid;place-items:center;border-radius:50%;border:2px solid var(--mr-navy);color:var(--mr-navy);transition:transform var(--mr-t) var(--mr-ease),background var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease)}
.mr-acc-btn[aria-expanded="true"] .pm{transform:rotate(45deg);background:var(--mr-navy);color:var(--mr-cream)}
.mr-acc-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-t) var(--mr-ease)}
.mr-acc-panel.is-open{grid-template-rows:1fr}
.mr-acc-panel>div{overflow:hidden;min-height:0}
.mr-acc-panel p{padding:0 8px 20px;color:var(--mr-muted);max-width:62ch}
.mr-acc-last{border-bottom:1px solid var(--mr-line)}
@media(min-width:1000px){.mr-faq{grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:var(--mr-s7)}.mr-faq-head{position:sticky;top:104px}}

/* contact */
.mr-cpanel{display:grid;gap:var(--mr-s6);background:transparent;border:0;border-radius:0;padding:0}
.mr-info{display:grid;gap:var(--mr-s3);align-content:start}
.mr-info li{display:flex;gap:14px;align-items:flex-start;color:var(--mr-cream)}
.mr-info .ic{flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:var(--mr-gold);color:var(--mr-navy-900)}
.mr-info small{display:block;font-size:var(--mr-fs-xs);letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--mr-gold-light)}
.mr-info a{color:var(--mr-cream);text-decoration:underline;text-decoration-color:var(--mr-gold);text-underline-offset:3px}
.mr-info a:hover{color:var(--mr-gold-light)}
.mr-social{display:flex;gap:10px;margin-top:4px}
.mr-social a{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--mr-gold-light);color:var(--mr-cream);transition:background var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease)}
.mr-social a:hover{background:var(--mr-gold);color:var(--mr-navy-900)}
.mr-form{display:grid;gap:var(--mr-s3);color-scheme:light;background:transparent;border:0}
.mr-fgrid{display:grid;gap:var(--mr-s3)}
.mr-field{display:grid;gap:6px}
.mr-field label{font-size:var(--mr-fs-xs);letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--mr-gold-light)}
.mr-field :is(input,select,textarea){width:100%;min-height:48px;padding:10px 14px;border-radius:var(--mr-r-md);border:1px solid rgba(216,166,58,.85);background:var(--mr-paper);color:var(--mr-navy-900);transition:border-color var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease)}
.mr-field textarea{min-height:128px;resize:vertical}
.mr-field ::placeholder{color:#6B7899;opacity:1}
.mr-field :is(input,select,textarea):focus{border-color:var(--mr-gold-light);box-shadow:0 0 0 3px rgba(241,201,106,.35);outline:none}
.mr-field option{background:var(--mr-paper);color:var(--mr-navy-900)}
.mr-sel{position:relative}
.mr-sel svg{position:absolute;right:14px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--mr-gold-deep)}
.mr-sel select{padding-right:40px}
.mr-map-wrap{position:relative;isolation:isolate;z-index:var(--mr-z-base);height:320px;margin-top:var(--mr-s5);border-radius:var(--mr-r-lg);border:1px solid var(--mr-border-dark);overflow:hidden;box-shadow:var(--mr-shadow-2);background:var(--mr-navy-700)}
.mr-map{position:absolute;inset:0}
.mr-map .leaflet-tile-pane{filter:sepia(.25) saturate(.8) hue-rotate(185deg) brightness(.97)}
.mr-map .leaflet-popup-content-wrapper{background:var(--mr-paper);color:var(--mr-ink);border-radius:var(--mr-r-md)}
.mr-map .leaflet-popup-tip{background:var(--mr-paper)}
.mr-map .leaflet-popup-content{margin:12px 16px;color:var(--mr-ink);font-family:var(--font-mr-body),system-ui,sans-serif;font-size:14px;line-height:1.4}
.mr-map .leaflet-popup-content strong{color:var(--mr-ink);display:block}
.mr-map .leaflet-popup-content span{color:var(--mr-muted)}
.mr-map .leaflet-container{font-family:var(--font-mr-body),system-ui,sans-serif}
.mr-map .leaflet-control-attribution{background:rgba(255,251,241,.9);color:var(--mr-ink)}
.mr-map .leaflet-control-attribution a{color:var(--mr-navy)}
.mr-pin{background:transparent;border:0}
@media(min-width:640px){.mr-fgrid{grid-template-columns:1fr 1fr}.mr-fgrid .full{grid-column:1/-1}}
@media(min-width:1000px){.mr-cpanel{grid-template-columns:minmax(0,5fr) minmax(0,7fr);padding:0;gap:var(--mr-s7)}.mr-map-wrap{height:420px}}

/* footer */
.mr-footer{background:var(--mr-navy-900);color:var(--mr-cream);padding-block:var(--mr-s6) var(--mr-s4);border-top:1px solid var(--mr-border-dark)}
.mr-foot-top{display:grid;gap:var(--mr-s4);padding-bottom:var(--mr-s5);border-bottom:1px solid var(--mr-border-dark)}
.mr-foot-top .mr-brand{color:var(--mr-cream)}
.mr-foot-links{display:flex;flex-wrap:wrap;gap:4px 8px}
.mr-foot-links a{display:inline-flex;align-items:center;min-height:44px;padding:0 10px;color:var(--mr-cream);font-size:var(--mr-fs-sm);font-weight:600}
.mr-foot-links a:hover{color:var(--mr-gold-light)}
.mr-foot-bot{display:grid;gap:var(--mr-s3);padding-top:var(--mr-s4);color:var(--mr-muted-dark);font-size:var(--mr-fs-sm)}
.mr-foot-bot ul{display:flex;flex-wrap:wrap;gap:8px 24px}
.mr-foot-bot li{display:flex;align-items:center;gap:8px;color:var(--mr-muted-dark)}
.mr-foot-bot li svg{color:var(--mr-gold-light)}
.mr-foot-bot a{color:var(--mr-cream)}
.mr-foot-bot p{color:var(--mr-muted-dark)}
@media(min-width:900px){.mr-foot-top{grid-template-columns:auto 1fr;align-items:center}.mr-foot-links{justify-content:flex-end}.mr-foot-bot{grid-template-columns:1fr auto;align-items:center}}

@media(prefers-reduced-motion:reduce){
  .mr-root *,.mr-root *::before,.mr-root *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0ms!important;scroll-behavior:auto!important}
  .mr-js .mr-reveal:not(.is-in),.mr-js .mr-hero:not(.is-in) .mr-hero-fade,.mr-js .mr-hero:not(.is-in) .mr-stage{opacity:1;transform:none}
  .mr-js .mr-hero:not(.is-in) .mr-ln>span{transform:none}
  .mr-ld-ring .p{stroke-dashoffset:0;animation:none}
  .mr-stage-par{transform:none}
}
`;

// ===== DATA =====
interface Bike {
  id: string;
  name: string;
  category: string;
  cc: number;
  trans: string;
  fuel: string;
  daily: number;
  weekly: number;
  monthly: number;
  deposit: number;
  seats: number;
  desc: string;
  good: string;
}

const BIKES: Bike[] = [
  { id: "bike-1", name: "Automatic Scooter 125", category: "Scooter", cc: 125, trans: "Automatic", fuel: "Gasoline", daily: 500, weekly: 3200, monthly: 11500, deposit: 3000, seats: 2, desc: "Light, easy and forgiving. Twist and go for town errands, café stops and short scenic loops.", good: "First-time renters, town rides" },
  { id: "bike-2", name: "Automatic Scooter 150", category: "Scooter", cc: 150, trans: "Automatic", fuel: "Gasoline", daily: 600, weekly: 3800, monthly: 13500, deposit: 3000, seats: 2, desc: "A little more pull on the Tagaytay climbs, with under-seat space for a small backpack and rain gear.", good: "Ridge roads, weekend trips" },
  { id: "bike-3", name: "Touring Scooter 160", category: "Scooter", cc: 160, trans: "Automatic", fuel: "Gasoline", daily: 700, weekly: 4400, monthly: 15500, deposit: 4000, seats: 2, desc: "Longer seat and steadier at highway speed. Made for two-up rides out to the lake viewpoints.", good: "Couples, longer day trips" },
  { id: "bike-4", name: "Underbone 115", category: "Underbone", cc: 115, trans: "Manual (4-speed)", fuel: "Gasoline", daily: 500, weekly: 3000, monthly: 10500, deposit: 3000, seats: 2, desc: "The local favorite. Sturdy, thrifty on fuel and easy to handle, with a simple four-speed gearbox.", good: "Budget riders, daily commutes" },
  { id: "bike-5", name: "Adventure Big Bike 400", category: "Big Bike", cc: 400, trans: "Manual (6-speed)", fuel: "Gasoline", daily: 1800, weekly: 11000, monthly: 38000, deposit: 10000, seats: 2, desc: "For experienced riders chasing winding mountain roads. Big-bike license and rider briefing required.", good: "Experienced riders, long routes" },
  { id: "bike-6", name: "Maxi Scooter 155", category: "Scooter", cc: 155, trans: "Automatic", fuel: "Gasoline", daily: 650, weekly: 4100, monthly: 14500, deposit: 4000, seats: 2, desc: "Roomy footboard and a comfortable seat. A relaxed all-rounder for long days out of the saddle.", good: "Comfort riders, all-day rides" },
];

const php = (n: number) => `PHP ${n.toLocaleString("en-US")}`;

const NAV: { label: string; href: string }[] = [
  { label: "Home", href: "#home" },
  { label: "Our Motorcycles", href: "#fleet" },
  { label: "Rates & Requirements", href: "#rates" },
  { label: "How It Works", href: "#how" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const TRUST: { icon: IconName; text: string }[] = [
  { icon: "helmet", text: "Helmet included" },
  { icon: "shield", text: "No hidden fees" },
  { icon: "clock", text: "Pickup from 8 AM" },
  { icon: "tag", text: "Daily rates from PHP 500" },
];

const RATE_ROWS: { cat: string; note: string; daily: string; weekly: string; weeklySave: string; monthly: string; monthlySave: string; deposit: string }[] = [
  { cat: "Scooter", note: "125 to 160 cc, automatic", daily: "PHP 500", weekly: "PHP 3,200", weeklySave: "Save 9%", monthly: "PHP 11,500", monthlySave: "Save 23%", deposit: "PHP 3,000 to 4,000" },
  { cat: "Underbone", note: "115 cc, manual", daily: "PHP 500", weekly: "PHP 3,000", weeklySave: "Save 14%", monthly: "PHP 10,500", monthlySave: "Save 30%", deposit: "PHP 3,000" },
  { cat: "Big Bike", note: "400 cc, manual", daily: "PHP 1,800", weekly: "PHP 11,000", weeklySave: "Save 13%", monthly: "PHP 38,000", monthlySave: "Save 30%", deposit: "PHP 10,000" },
];

const INCLUSIONS = ["Standard helmet for the rider", "Basic roadside assistance within Calabarzon", "Phone holder on every bike", "Rain gear (poncho) on request", "Mileage terms: unlimited on scooters and underbones, 200 km a day on big bikes"];
const ADDONS: { name: string; price: string }[] = [
  { name: "Extra helmet", price: "PHP 100 / day" },
  { name: "Delivery within Tagaytay", price: "PHP 300" },
  { name: "Top box", price: "PHP 150 / day" },
  { name: "Full rain suit", price: "PHP 120 / day" },
];

const POLICIES: { icon: IconName; title: string; text: string }[] = [
  { icon: "fuel", title: "Fuel policy", text: "Bikes are handed over with a filled tank. Please return them with the same level, or we refuel at pump price plus PHP 100." },
  { icon: "clock", title: "Late returns", text: "One hour of grace. After that PHP 100 per hour, up to the price of one extra rental day. Message us if you will be late." },
  { icon: "wrench", title: "Mileage and damage", text: "No mileage cap on scooters and underbones. Normal wear is on us. Damage beyond it comes out of the deposit." },
];

const REQUIREMENTS: { title: string; text: string }[] = [
  { title: "Valid driver’s license", text: "Riders must be 18 or older and have held a motorcycle license for at least a year. Big bikes require 21+ and a restriction code that covers them." },
  { title: "Government ID", text: "Bring one valid government ID. Foreign guests: your passport, plus your home license and an International Driving Permit." },
  { title: "Security deposit", text: "PHP 3,000 for scooters and underbones, PHP 10,000 for big bikes. Refunded in full at return once we have checked the bike." },
  { title: "Payment methods", text: "Cash, GCash or bank transfer. The rental fee is paid at pickup, and the deposit is held until return." },
  { title: "Rental period", text: "Daily, weekly or monthly. Count in 24-hour blocks from your pickup time, with pickup between 8 AM and 6 PM." },
  { title: "Return condition", text: "Same fuel level, helmet returned, bike reasonably clean. Tell us about any scratches or issues before you hand the keys back." },
];

const VS: { title: string; us: string; them: string }[] = [
  { title: "Affordable rates", us: "Flat daily rates posted on this page, with discounts for weekly and monthly rentals.", them: "Low headline price, then add-on fees at the counter." },
  { title: "Well-maintained bikes", us: "Serviced every 1,000 km and checked by our mechanic before each handover.", them: "Bikes handed over as they are, with little pre-ride checking." },
  { title: "Easy process", us: "Send an inquiry, confirm with the shop, collect the keys. About 15 minutes at pickup.", them: "Long forms, vague terms, waiting for approval." },
  { title: "Flexible rentals", us: "Daily, weekly or monthly. Extend by sending us a message.", them: "Fixed rental blocks, with fees for any change." },
  { title: "Real customer support", us: "Call or message the shop during your rental. We help with breakdowns.", them: "A hotline queue and nobody who knows the roads." },
];

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "helmet", title: "Choose your motorcycle", text: "Browse the fleet and pick the bike and rental length that fit your route." },
  { icon: "mail", title: "Send us an inquiry", text: "Tell us your dates, the bike you like and how many riders. It takes a minute." },
  { icon: "phone", title: "Confirm details with the shop", text: "We reply with the rate, the deposit and the pickup time, and answer your questions." },
  { icon: "key", title: "Pick up your motorcycle", text: "Show your license and ID, get a quick briefing, take the keys and go. Return it when you are done." },
];

const STATS: { to: number; decimals?: number; suffix?: string; label: string }[] = [
  { to: 12, label: "Bikes in the fleet" },
  { to: 1200, suffix: "+", label: "Happy renters" },
  { to: 4, label: "Years operating" },
  { to: 4.9, decimals: 1, label: "Average rating" },
];

const REVIEWS: { name: string; initials: string; bike: string; length: string; stars: number; text: string }[] = [
  { name: "Marco D.", initials: "MD", bike: "Automatic Scooter 125", length: "3 days", stars: 5, text: "Picked up at 9 AM, rolling by 9:15. The bike was clean and ran perfectly on the ridge road. The rate was exactly what the page said." },
  { name: "Hannah L.", initials: "HL", bike: "Touring Scooter 160", length: "1 week", stars: 5, text: "We rode two-up around Taal and Alfonso for a week. They answered my messages in minutes, and the deposit came back the same day." },
  { name: "Jun R.", initials: "JR", bike: "Underbone 115", length: "5 days", stars: 5, text: "I commuted to a work trip on this underbone. Fuel-efficient, simple and sturdy. Very fair pricing for a weekly rental." },
  { name: "Sofia M.", initials: "SM", bike: "Adventure Big Bike 400", length: "2 days", stars: 4, text: "Great bike and a proper briefing before I left. Pickup took a little longer because of the paperwork, but support was excellent." },
];

const FAQS: { q: string; a: string }[] = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Foreign guests bring a passport, their home driver’s license and an International Driving Permit. Local guests bring a valid Philippine license and one government ID." },
  { q: "What happens if the bike breaks down?", a: "Call or message the shop. We send help or swap the bike within Calabarzon, and you are not charged for mechanical faults that are not your doing." },
  { q: "Can I take the bike on a ferry?", a: "Ferry trips need our approval beforehand. Tell us your route when you send your inquiry and we will confirm whether the bike can go." },
  { q: "What if I return late?", a: "You get one hour of grace. After that it is PHP 100 per hour, up to the cost of an extra day. Message us early if you will be late." },
  { q: "Is there a mileage limit?", a: "Scooters and underbones have no mileage cap. Big bikes include 200 km a day, with PHP 8 for every extra kilometer." },
  { q: "How do I get my deposit back?", a: "We inspect the bike when you return it. If it is in the same condition and the tank is at the same level, the deposit is refunded the same day by cash or GCash." },
  { q: "Do I need to pay in advance?", a: "The rental fee and deposit are paid at pickup. No online payment is taken through this website." },
  { q: "Can I extend my rental?", a: "Usually yes. Message the shop before your return time, and we will confirm if the bike is free for longer." },
];

const CONTACT = {
  address: "Aguinaldo Highway, Brgy. Kaybagal South, Tagaytay City, Cavite",
  phone: "+63 917 555 0142",
  phoneHref: "tel:+639175550142",
  email: "hello@pahirammotor.ph",
  hours: "Open daily, 8:00 AM to 7:00 PM",
};

// ===== HOOKS =====
function prefersReduced(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function jump(e: ReactMouseEvent<HTMLAnchorElement>, href: string, after?: () => void) {
  if (!href.startsWith("#")) return;
  const el = document.getElementById(href.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
  if (after) after();
}

function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced() || window.matchMedia("(hover: none)").matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--mr-py", String(Math.min(window.scrollY, 900))));
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) return;
    const on = () => {
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.65 - r.top) / r.height;
      el.style.setProperty("--mr-prog", String(Math.max(0.02, Math.min(1, p))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [ref]);
}

// ===== ICONS =====
type IconName =
  | "helmet" | "key" | "fuel" | "license" | "calendar" | "pin" | "wrench" | "shield" | "phone" | "mail"
  | "clock" | "check" | "cross" | "arrow" | "star" | "menu" | "close" | "left" | "right" | "plus"
  | "tag" | "chevron" | "facebook" | "instagram";

const ICONS: Record<IconName, ReactNode> = {
  helmet: (<><path d="M3.5 16.5V14a8.5 8.5 0 0 1 17 0v3a1 1 0 0 1-1 1H6z" /><path d="M11 10h9.5" /><path d="M3.5 16.5 6 18" /></>),
  key: (<><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M16 7l3 3M14 9l2 2" /></>),
  fuel: (<><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3M8 7h4" /></>),
  license: (<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.5-1.5 1.7-2 3-2s2.5.5 3 2M15 10h3M15 14h3" /></>),
  calendar: (<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  pin: (<><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  wrench: (<><path d="M14.5 5.5a4.5 4.5 0 0 0 5.5 5.5L11 20a2.1 2.1 0 0 1-3-3z" /><path d="m14.5 5.5-3 3" /></>),
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>),
  phone: (<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  check: (<path d="m5 12.5 4.5 4.5L19 7.5" />),
  cross: (<path d="M6 6l12 12M18 6 6 18" />),
  arrow: (<path d="M4 12h16M14 6l6 6-6 6" />),
  star: (<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />),
  menu: (<path d="M4 7h16M4 12h16M4 17h16" />),
  close: (<path d="M6 6l12 12M18 6 6 18" />),
  left: (<path d="m15 5-7 7 7 7" />),
  right: (<path d="m9 5 7 7-7 7" />),
  plus: (<path d="M12 5v14M5 12h14" />),
  tag: (<><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.2" /></>),
  chevron: (<path d="m6 9 6 6 6-6" />),
  facebook: (<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8z" />),
  instagram: (<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.2 6.8h.01" /></>),
};

function Icon({ name, size = 20, fill = false }: { name: IconName; size?: number; fill?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <span className="mr-stars" role="img" aria-label={`${n} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" size={18} fill={i < n} />
      ))}
    </span>
  );
}

// ===== SMALL HELPERS =====
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`mr-reveal${seen ? " is-in" : ""} ${className}`} style={{ "--mr-d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || prefersReduced()) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          setVal(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref} className="mr-num">
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

function Placeholder({ label }: { label: string }) {
  return (
    <div className="mr-ph" role="img" aria-label={label}>
      <Icon name="pin" size={28} />
      <span>{label}</span>
    </div>
  );
}

function Logo({ size = 40 }: { size?: number }) {
  const [bad, setBad] = useState(false);
  if (bad) {
    return (
      <span className="mr-logo-fb" style={{ width: size, height: size }} aria-hidden="true">
        <Icon name="star" size={size / 2} fill />
      </span>
    );
  }
  return <img src={LOGO.url} alt="Pahiram Motor Rental Tagaytay logo" width={size} height={size} decoding="async" onError={() => setBad(true)} />;
}

function Photo({ img, alt, ar = "4 / 3", className = "", eager = false }: { img: ImgCfg; alt: string; ar?: string; className?: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  const priority = eager ? ({ fetchPriority: "high" } as const) : {};
  return (
    <div className={`mr-photo ${className}`} style={{ "--ar": ar } as CSSProperties}>
      {bad ? (
        <Placeholder label={img.label} />
      ) : (
        <img src={img.url} alt={alt} width={1200} height={900} loading={eager ? "eager" : "lazy"} decoding="async" {...priority} onError={() => setBad(true)} />
      )}
    </div>
  );
}

function HeroLogo() {
  const [bad, setBad] = useState(false);
  if (bad) return <Placeholder label={LOGO.label} />;
  return <img className="mr-hero-logo" src={LOGO.url} alt="Pahiram Motor Rental Tagaytay roundel logo" width={900} height={900} loading="eager" decoding="async" fetchPriority="high" onError={() => setBad(true)} />;
}

function FleetImg({ bike, eager = false }: { bike: Bike; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  const cfg = MOTORCYCLE_IMAGES[bike.id];
  if (bad) return <Placeholder label={cfg.label} />;
  return <img src={cfg.url} alt={`${bike.name} motorcycle available for rent`} width={900} height={675} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setBad(true)} />;
}

type HeaderLayout = "left" | "split" | "rail" | "stacked";
function SectionHeader({ n, eyebrow, title, intro, layout }: { n: string; eyebrow: string; title: ReactNode; intro?: string; layout: HeaderLayout }) {
  return (
    <header className={`mr-sh mr-sh--${layout}`}>
      <p className="mr-eyebrow"><b>{n}</b>{eyebrow}</p>
      <h2 className="mr-h2">{title}</h2>
      {intro ? <p className="mr-intro">{intro}</p> : null}
    </header>
  );
}

// ===== LOADER =====
function Loader({ out }: { out: boolean }) {
  return (
    <div className={`mr-loader${out ? " is-out" : ""}`} role="status" aria-live="polite" aria-label="Loading Pahiram Motor Rental">
      <div className="mr-ld">
        <div className="mr-ld-mark">
          <svg className="mr-ld-ring" viewBox="0 0 172 172" aria-hidden="true">
            <circle className="t" cx="86" cy="86" r="78" />
            <circle className="p" cx="86" cy="86" r="78" />
          </svg>
          <Logo size={136} />
        </div>
        <p className="mr-ld-label"><Icon name="star" size={12} fill />Getting your ride ready<Icon name="star" size={12} fill /></p>
      </div>
    </div>
  );
}

// ===== NAVIGATION =====
function Nav({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      <header className={`mr-nav${scrolled ? " is-scrolled" : ""}`}>
        <div className="mr-nav-in">
          <a className="mr-brand" href="#home" onClick={(e) => jump(e, "#home")} aria-label="Pahiram Motor Rental, back to top">
            <Logo size={40} />
            <span>Pahiram Motor</span>
          </a>
          <nav className="mr-links" aria-label="Main navigation">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => jump(e, l.href)}>{l.label}</a>
            ))}
          </nav>
          <a className="mr-btn mr-btn--primary mr-btn--sm mr-nav-cta" href="#contact" onClick={(e) => jump(e, "#contact")}>Contact Us</a>
          <button type="button" className="mr-burger" aria-label="Open menu" aria-expanded={open} aria-controls="mr-menu" onClick={() => setOpen(true)}>
            <Icon name="menu" size={22} />
          </button>
        </div>
      </header>
      <div id="mr-menu" className={`mr-menu${open ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
        <div className="mr-menu-top">
          <span className="mr-brand"><Logo size={40} /><span>Pahiram Motor</span></span>
          <button ref={closeRef} type="button" className="mr-menu-x" aria-label="Close menu" onClick={() => setOpen(false)}>
            <Icon name="close" size={22} />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => jump(e, l.href, () => setOpen(false))}>{l.label}</a>
          ))}
        </nav>
        <a className="mr-btn mr-btn--primary" href="#contact" onClick={(e) => jump(e, "#contact", () => setOpen(false))}>Contact Us<Icon name="arrow" size={18} /></a>
      </div>
    </>
  );
}

// ===== HERO =====
function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);
  return (
    <section id="home" ref={ref} className={`mr-hero mr-s-navy${ready ? " is-in" : ""}`} aria-labelledby="mr-h1">
      <span className="mr-hero-rail" aria-hidden="true">Tagaytay · Taal Lake · Ridge roads</span>
      <div className="mr-wrap mr-hero-main">
        <div className="mr-hero-copy">
          <p className="mr-eyebrow mr-hero-fade"><b>PH</b>Motorcycle rental · Tagaytay City</p>
          <h1 id="mr-h1" className="mr-h1">
            <span className="mr-ln"><span>Borrow</span></span>
            <span className="mr-ln"><span>the road to</span></span>
            <span className="mr-ln"><span><em className="mr-hl">Taal.</em></span></span>
          </h1>
          <p className="mr-hero-desc mr-hero-fade mr-d1">Automatic scooters and manual bikes, helmet included, ready for pickup at our Tagaytay shop and set for ridge roads, lake views and café stops.</p>
          <div className="mr-ctas mr-hero-fade mr-d2">
            <a className="mr-btn mr-btn--primary" href="#fleet" onClick={(e) => jump(e, "#fleet")}>View Our Motorcycles<Icon name="arrow" size={18} /></a>
            <a className="mr-btn mr-btn--ghost" href="#rates" onClick={(e) => jump(e, "#rates")}>Rates &amp; Requirements</a>
          </div>
        </div>
        <div className="mr-stage md:scale-130">
          <div className="mr-stage-par">
            <div className="mr-circle">
              <HeroLogo />
            </div>
            <Photo img={SITE_IMAGES.hero} alt="Taal Volcano and Taal Lake seen from the Tagaytay ridge" ar="1 / 1" className="mr-stage-photo" eager />
            <div className="mr-tag"><small>From</small><strong>PHP 500 / day</strong></div>
            <div className="mr-chip"><Icon name="clock" size={16} />Pickup 8 AM to 7 PM</div>
          </div>
        </div>
      </div>
      <div className="mr-trust mr-hero-fade mr-d3">
        <div className="mr-wrap">
          <ul>
            {TRUST.map((t) => (
              <li key={t.text}><span className="ic"><Icon name={t.icon} size={20} /></span>{t.text}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ===== FLEET =====
function BikeCard({ bike, open, onToggle }: { bike: Bike; open: boolean; onToggle: () => void }) {
  return (
    <article className="mr-bike">
      <div className="mr-bike-stage">
        <span className="mr-price">{php(bike.daily)} / day</span>
        <FleetImg bike={bike} />
      </div>
      <div className="mr-bike-body">
        <div>
          <p className="mr-cat">{bike.category}</p>
          <h3>{bike.name}</h3>
        </div>
        <dl className="mr-specs">
          <div><dt>Engine</dt><dd>{bike.cc} cc</dd></div>
          <div><dt>Gearbox</dt><dd>{bike.trans.split(" ")[0]}</dd></div>
          <div><dt>Fuel</dt><dd>{bike.fuel}</dd></div>
        </dl>
        <p className="mr-desc">{bike.desc}</p>
        <div className={`mr-det${open ? " is-open" : ""}`} id={`mr-det-${bike.id}`} aria-hidden={!open}>
          <div>
            <dl>
              <div><dt>Weekly</dt><dd>{php(bike.weekly)}</dd></div>
              <div><dt>Monthly</dt><dd>{php(bike.monthly)}</dd></div>
              <div><dt>Deposit</dt><dd>{php(bike.deposit)}</dd></div>
              <div><dt>Seats</dt><dd>{bike.seats} riders</dd></div>
              <div className="good"><dt>Gearbox</dt><dd>{bike.trans}</dd></div>
              <div className="good"><dt>Good for</dt><dd>{bike.good}</dd></div>
            </dl>
          </div>
        </div>
        <div className="mr-bike-btns">
          <button type="button" className="mr-btn mr-btn--line mr-btn--sm" aria-expanded={open} aria-controls={`mr-det-${bike.id}`} onClick={onToggle}>{open ? "Hide Details" : "View Details"}</button>
          <a className="mr-btn mr-btn--primary mr-btn--sm" href="#contact" onClick={(e) => jump(e, "#contact")}>Ask About This Bike</a>
        </div>
      </div>
    </article>
  );
}

function Fleet() {
  const cats = ["All", ...Array.from(new Set(BIKES.map((b) => b.category)))];
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const shown = filter === "All" ? BIKES : BIKES.filter((b) => b.category === filter);
  const pick = (c: string) => {
    setFilter(c);
    setOpenId(null);
    strip.current?.scrollTo({ left: 0 });
  };
  const scrollBy = (dir: number) => {
    const el = strip.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card ? card.offsetWidth : 320) + 20), behavior: prefersReduced() ? "auto" : "smooth" });
  };
  return (
    <section id="fleet" className="mr-sec mr-s-cream" aria-labelledby="mr-fleet-h">
      <div className="mr-wrap">
        <Reveal>
          <SectionHeader layout="left" n="01" eyebrow="Our motorcycles" title={<span id="mr-fleet-h">Six bikes, one <em className="mr-hl">honest</em> rate card</span>} intro="Every bike is serviced, fueled and ready for pickup. Pick one, then send us an inquiry to talk dates." />
        </Reveal>
        
        <div ref={strip} className="mr-strip" role="region" aria-label="Motorcycle fleet, scroll sideways" tabIndex={0}>
          {shown.map((b) => (
            <BikeCard key={b.id} bike={b} open={openId === b.id} onToggle={() => setOpenId(openId === b.id ? null : b.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== RATES AND REQUIREMENTS =====
function Rates() {
  return (
    <section id="rates" className="mr-sec mr-s-paper" aria-labelledby="mr-rates-h">
      <div className="mr-wrap">
        <Reveal>
          <SectionHeader layout="split" n="02" eyebrow="Rates & inclusions" title={<span id="mr-rates-h">Simple rates, <em className="mr-hl">no surprises</em></span>} intro="Rates are per bike category and shown in Philippine pesos. Longer rentals cost less per day." />
        </Reveal>
        <Reveal>
          <table className="mr-table">
            <caption className="mr-sr">Rental rates by motorcycle category</caption>
            <thead>
              <tr><th scope="col">Category</th><th scope="col">Daily</th><th scope="col">Weekly (7 days)</th><th scope="col">Monthly (30 days)</th><th scope="col">Deposit</th></tr>
            </thead>
            <tbody>
              {RATE_ROWS.map((r) => (
                <tr key={r.cat}>
                  <td className="cat">{r.cat}<small>{r.note}</small></td>
                  <td data-label="Daily"><span className="mr-rate">{r.daily}</span></td>
                  <td data-label="Weekly"><span className="mr-rate">{r.weekly}</span><span className="mr-save">{r.weeklySave}</span></td>
                  <td data-label="Monthly"><span className="mr-rate">{r.monthly}</span><span className="mr-save">{r.monthlySave}</span></td>
                  <td data-label="Deposit">{r.deposit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="mr-two">
          <Reveal>
            <div className="mr-panel">
              <h3>What’s included</h3>
              <ul className="mr-incl">
                {INCLUSIONS.map((i) => (
                  <li key={i}><span className="ck"><Icon name="check" size={14} /></span>{i}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="mr-panel">
              <h3>Optional add-ons</h3>
              <ul className="mr-ruled">
                {ADDONS.map((a) => (
                  <li key={a.name}><span>{a.name}</span><b>{a.price}</b></li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal>
          <div className="mr-policy">
            {POLICIES.map((p) => (
              <div key={p.title}><h3><Icon name={p.icon} size={22} />{p.title}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Requirements() {
  return (
    <section id="requirements" className="mr-sec mr-s-deep" aria-labelledby="mr-req-h">
      <div className="mr-wrap">
        <Reveal>
          <SectionHeader layout="rail" n="03" eyebrow="Requirements" title={<span id="mr-req-h">What to bring, and <em className="mr-hl">what to expect</em></span>} intro="Six things to know before you pick up the keys. Ask us anything that is unclear." />
        </Reveal>
        <ol className="mr-idx">
          {REQUIREMENTS.map((r, i) => (
            <li key={r.title}>
              <span className="n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div><h3>{r.title}</h3><p>{r.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ===== WHY CHOOSE US =====
function Why() {
  return (
    <section id="why" className="mr-sec mr-s-cream" aria-labelledby="mr-why-h">
      <div className="mr-wrap">
        <Reveal>
          <SectionHeader layout="left" n="04" eyebrow="Why choose us" title={<span id="mr-why-h">The local shop <em className="mr-hl">versus</em> a typical rental</span>} intro="We are small on purpose, so every renter gets a checked bike and a real person to call." />
        </Reveal>
        <Reveal>
          <div className="mr-vs-head" aria-hidden="true"><span>What matters</span><span>Pahiram Motor</span><span>Typical rental</span></div>
          <ul className="mr-vs">
            {VS.map((v) => (
              <li key={v.title}>
                <h3>{v.title}</h3>
                <div className="mr-vs-cell us"><span className="ic"><Icon name="check" size={16} /></span><p><span className="lbl">Pahiram Motor</span>{v.us}</p></div>
                <div className="mr-vs-cell them"><span className="ic"><Icon name="cross" size={14} /></span><p><span className="lbl">Typical rental</span>{v.them}</p></div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
function How() {
  const ref = useRef<HTMLOListElement>(null);
  useScrollProgress(ref);
  return (
    <section id="how" className="mr-sec mr-s-paper" aria-labelledby="mr-how-h">
      <div className="mr-wrap">
        <Reveal>
          <SectionHeader layout="stacked" n="05" eyebrow="How it works" title={<span id="mr-how-h">From inquiry to <em className="mr-hl">keys in hand</em></span>} intro="Four steps, in this order. Most renters are on the road within a day of messaging us." />
        </Reveal>
        <ol ref={ref} className="mr-steps">
          <li className="mr-steps-line" aria-hidden="true" style={{ listStyle: "none" }}><span className="mr-steps-fill" /></li>
          {STEPS.map((s, i) => (
            <li key={s.title} className={`mr-step ${i % 2 === 0 ? "mr-step--l" : "mr-step--r"}`}>
              <span className="mr-node" aria-hidden="true">{i + 1}</span>
              <Reveal className="mr-step-card">
                <span className="ic"><Icon name={s.icon} size={20} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section id="about" className="mr-sec mr-s-navy" aria-labelledby="mr-about-h">
      <div className="mr-wrap mr-about">
        <Reveal>
          <SectionHeader layout="left" n="06" eyebrow="About us" title={<span id="mr-about-h">Lending a ride, <em className="mr-hl">the Tagaytay way</em></span>} />
          <blockquote className="mr-pull">“Pahiram means to borrow. We just wanted visitors to borrow the ridge the way locals ride it.”</blockquote>
          <div className="mr-about-copy">
            <p>Pahiram Motor Rental started with a garage, a handful of scooters and a lot of visitors asking where they could ride to Taal’s viewpoints. Four years on, we are still a small team serving the same road.</p>
            <h3>Our mission</h3>
            <p className="mr-star-li">Make renting a motorcycle in Tagaytay clear, fair and easy for tourists, commuters and weekend riders.</p>
            <h3>Our commitment</h3>
            <p className="mr-star-li">Every bike is checked before it leaves the shop, every rate is posted, and every renter has a number to call.</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <Photo img={SITE_IMAGES.about} alt="A white rental scooter parked beside a grass field near Tagaytay" ar="4 / 3" />
          <div className="mr-stats">
            {STATS.map((s) => (
              <div key={s.label} className="mr-stat"><strong><Counter to={s.to} decimals={s.decimals} suffix={s.suffix} /></strong><span>{s.label}</span></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  const [idx, setIdx] = useState(0);
  const r = REVIEWS[idx];
  return (
    <section id="testimonials" className="mr-sec mr-s-gold" aria-labelledby="mr-tm-h">
      <div className="mr-wrap">
        <Reveal>
          <SectionHeader layout="split" n="07" eyebrow="Renter reviews" title={<span id="mr-tm-h">Riders who <em className="mr-hl">borrowed the road</em></span>} intro="Real feedback from tourists, commuters and weekend riders. Tap a name to read their review." />
        </Reveal>
        <div className="mr-tm">
          <article className="mr-tm-main" aria-live="polite">
            <Stars n={r.stars} />
            <p className="mr-quote">“{r.text}”</p>
            <div className="mr-who">
              <span className="mr-avatar" aria-hidden="true">{r.initials}</span>
              <div><b>{r.name}</b><span>Rented: {r.bike} · {r.length}</span></div>
            </div>
          </article>
          <div className="mr-tm-list" role="group" aria-label="Choose a review">
            {REVIEWS.map((t, i) => (
              <button key={t.name} type="button" className={`mr-thumb${i === idx ? " is-active" : ""}`} aria-pressed={i === idx} onClick={() => setIdx(i)}>
                <span className="mr-avatar" aria-hidden="true">{t.initials}</span>
                <span><b>{t.name}</b><small>{t.bike}</small></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== FAQ =====
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mr-sec mr-s-cream" aria-labelledby="mr-faq-h">
      <div className="mr-wrap mr-faq">
        <div className="mr-faq-head">
          <SectionHeader layout="left" n="08" eyebrow="FAQ" title={<span id="mr-faq-h">Questions renters <em className="mr-hl">actually ask</em></span>} intro="Can’t find your answer? Send us an inquiry and we will reply the same day." />
          <a className="mr-btn mr-btn--line" href="#contact" onClick={(e) => jump(e, "#contact")}>Send an Inquiry<Icon name="arrow" size={18} /></a>
        </div>
        <div className="mr-acc-list">
          {FAQS.map((f, i) => (
            <div key={f.q} className={`mr-acc${i === FAQS.length - 1 ? " mr-acc-last" : ""}`}>
              <h3>
                <button type="button" className="mr-acc-btn" id={`mr-q-${i}`} aria-expanded={open === i} aria-controls={`mr-a-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="pm"><Icon name="plus" size={16} /></span>
                </button>
              </h3>
              <div id={`mr-a-${i}`} role="region" aria-labelledby={`mr-q-${i}`} className={`mr-acc-panel${open === i ? " is-open" : ""}`}>
                <div><p>{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== MAP =====
interface LMap { setView(c: [number, number], z: number): LMap; remove(): void; invalidateSize(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LTile { addTo(m: LMap): LTile }
interface LNS {
  map(el: HTMLElement, o: object): LMap;
  tileLayer(u: string, o: object): LTile;
  marker(c: [number, number], o: object): LMarker;
  divIcon(o: object): object;
}

const PIN_SVG = `<svg width="40" height="48" viewBox="0 0 40 48" aria-hidden="true"><path d="M20 46S4 31 4 18a16 16 0 0 1 32 0c0 13-16 28-16 28z" fill="#D8A63A" stroke="#0B1630" stroke-width="3"/><circle cx="20" cy="18" r="6" fill="#0B1630"/></svg>`;

function PickupMap() {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LMap | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    if (!document.getElementById("mr-leaflet-css")) {
      const l = document.createElement("link");
      l.id = "mr-leaflet-css";
      l.rel = "stylesheet";
      l.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(l);
    }
    const w = window as unknown as { L?: LNS };
    const init = () => {
      if (cancelled || !w.L || mapRef.current) return;
      const L = w.L;
      const map = L.map(el, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      mapRef.current = map;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
      const icon = L.divIcon({ className: "mr-pin", html: PIN_SVG, iconSize: [40, 48], iconAnchor: [20, 46], popupAnchor: [0, -42] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon })
        .addTo(map)
        .bindPopup(`<strong>${MAP_CONFIG.markerLabel}</strong><span>${CONTACT.address}</span>`)
        .openPopup();
      window.setTimeout(() => map.invalidateSize(), 150);
    };
    let script = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if (w.L) {
      init();
    } else if (script) {
      script.addEventListener("load", init);
    } else {
      script = document.createElement("script");
      script.id = "mr-leaflet-js";
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.addEventListener("load", init);
      document.body.appendChild(script);
    }
    return () => {
      cancelled = true;
      if (script) script.removeEventListener("load", init);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);
  return (
    <div className="mr-map-wrap">
      <div ref={ref} className="mr-map" role="region" aria-label={`Map showing ${MAP_CONFIG.markerLabel}, ${CONTACT.address}`} />
    </div>
  );
}

// ===== CONTACT =====
function Contact() {
  return (
    <section id="contact" className="mr-sec mr-s-deep" aria-labelledby="mr-contact-h">
      <div className="mr-wrap">
        <Reveal>
          <SectionHeader layout="left" n="09" eyebrow="Contact & pickup" title={<span id="mr-contact-h">Ask us about <em className="mr-hl">your ride</em></span>} intro="Send an inquiry with your dates and the bike you like. We reply with rates and pickup details." />
        </Reveal>
        <Reveal>
          <div className="mr-cpanel">
            <div className="mr-info-col">
              <ul className="mr-info">
                <li><span className="ic"><Icon name="pin" size={20} /></span><div><small>Pickup shop</small>{CONTACT.address}</div></li>
                <li><span className="ic"><Icon name="phone" size={20} /></span><div><small>Phone</small><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></div></li>
                <li><span className="ic"><Icon name="mail" size={20} /></span><div><small>Email</small><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></li>
                <li><span className="ic"><Icon name="clock" size={20} /></span><div><small>Hours</small>{CONTACT.hours}</div></li>
              </ul>
              <div className="mr-social">
                <a href="#contact" aria-label="Pahiram Motor on Facebook"><Icon name="facebook" size={20} /></a>
                <a href="#contact" aria-label="Pahiram Motor on Instagram"><Icon name="instagram" size={20} /></a>
              </div>
            </div>
            <form className="mr-form" aria-label="Send an inquiry" noValidate>
              <div className="mr-fgrid">
                <div className="mr-field"><label htmlFor="mr-f-name">Full name</label><input id="mr-f-name" type="text" placeholder="Juan Dela Cruz" autoComplete="name" /></div>
                <div className="mr-field"><label htmlFor="mr-f-email">Email</label><input id="mr-f-email" type="email" placeholder="you@email.com" autoComplete="email" /></div>
                <div className="mr-field"><label htmlFor="mr-f-phone">Phone number</label><input id="mr-f-phone" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></div>
                <div className="mr-field">
                  <label htmlFor="mr-f-bike">Motorcycle of interest</label>
                  <div className="mr-sel">
                    <select id="mr-f-bike" defaultValue="">
                      <option value="" disabled>Choose a motorcycle</option>
                      {BIKES.map((b) => (
                        <option key={b.id} value={b.name}>{b.name}</option>
                      ))}
                      <option value="not-sure">Not sure yet</option>
                    </select>
                    <Icon name="chevron" size={18} />
                  </div>
                </div>
                <div className="mr-field full"><label htmlFor="mr-f-period">Rental period</label><input id="mr-f-period" type="text" placeholder="For example: 3 days, starting Dec 12" /></div>
                <div className="mr-field full"><label htmlFor="mr-f-msg">Message</label><textarea id="mr-f-msg" placeholder="Tell us about your route, number of riders or any questions." /></div>
              </div>
              <button type="button" className="mr-btn mr-btn--primary">Send Inquiry<Icon name="arrow" size={18} /></button>
            </form>
          </div>
        </Reveal>
        <PickupMap />
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="mr-footer mr-s-deep">
      <div className="mr-wrap">
        <div className="mr-foot-top">
          <a className="mr-brand" href="#home" onClick={(e) => jump(e, "#home")}><Logo size={48} /><span>Pahiram Motor Rental</span></a>
          <nav className="mr-foot-links" aria-label="Footer navigation">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => jump(e, l.href)}>{l.label}</a>
            ))}
          </nav>
        </div>
        <div className="mr-foot-bot">
          <ul>
            <li><Icon name="pin" size={16} />Tagaytay City, Cavite</li>
            <li><Icon name="phone" size={16} /><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
            <li><Icon name="mail" size={16} /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
          <p>© 2026 Pahiram Motor Rental. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [out, setOut] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Marks the page as JS-ready so reveal animations may hide content, then runs the loader timing.
  useEffect(() => {
    rootRef.current?.classList.add("mr-js");
    const timers: number[] = [];
    const start = performance.now();
    let fired = false;
    const finish = () => {
      if (fired) return;
      fired = true;
      const wait = Math.max(0, 1200 - (performance.now() - start));
      timers.push(
        window.setTimeout(() => {
          setOut(true);
          timers.push(window.setTimeout(() => setLoading(false), 350));
        }, wait)
      );
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    timers.push(window.setTimeout(finish, 3000));
    return () => {
      window.removeEventListener("load", finish);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Favicon from the logo.
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = LOGO.url;
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div ref={rootRef} className={`mr-root ${fontDisplay.variable} ${fontBody.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {loading ? <Loader out={out} /> : null}
      <Nav scrolled={scrolled} />
      <main>
        <Hero ready={!loading} />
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