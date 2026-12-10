"use client";
/* eslint-disable @next/next/no-img-element */
/*
=====================================================================
BRAND BRIEF - CENTRAL AUTO
- Mark: a windshield-shaped shield (black outer arc, red inner arc, angled left edge) beside a heavy geometric wordmark: "Central" in black, "Auto" in red.
- Colors: Ink #141211 (surfaces, secondary buttons, text) | Signal Red #A3161B (actions, highlights; white labels, ~7.8:1) | Red-on-dark #F2575B (highlight text on dark bands, ~5.5:1) | Light grey #F7F7F7 and Stage #E5E5E5 (neutral light surfaces, a shade darker than white).
- Personality: bold, dependable, urban. Style: confident, clean, road-ready.
- Shape language: angular with a windshield slope. Signature motif = the "windshield cut": two opposite corners sliced at 45 degrees (buttons, stages, photo frames, loader bar, step nodes) plus a slanted stripe before eyebrows.
- Fonts: Red Hat Display (heavy geometric display, close to the wordmark) + DM Sans (body).
- Avoid: gradients on text, rounded pills, pastel or blue accents, racing imagery, dealership showroom feel.

HERO CONCEPT: White photo-poster hero - the CentralAuto wordmark as headline (Central in ink, Auto in red) with a smaller tagline, CTAs, rating and a call link on the left; a windshield-cut fleet photo on the right with a live availability chip and a dark price bar carrying the daily rate, model and a link into the fleet. The four trust items sit in their own light-grey band just below the hero.

LAYOUT RECIPE
- Navigation: single sticky white bar (logo, links, contact CTA), no utility strip
- Hero: (c) white poster with the brand wordmark headline, photo card and price bar
- Trust band: centered 4-up cluster on light grey, directly under the hero
- Fleet: (a) horizontal snap-scroll strip with arrow buttons (light-grey/white band)
- Rates: (c) spec-sheet table (stacked list on mobile) + inclusions / exclusions blocks
- Requirements: (d) dark full-bleed band with numerals and hairline dividers
- Why choose us: (a) one big statement beside stacked supporting rows
- How it works: (b) horizontal line on desktop that becomes vertical on mobile
- About: (b) pull-quote with small photo and stats side column (dark band)
- Testimonials: (c) one large featured review with selectable thumbnails
- TikTok: (d) dark media deck on the light band with a tilted horizontal reel rail
- FAQ: (c) grouped by topic (before, during, after)
- Contact: (c) form on a dark panel with the map below it
- Footer: (c) logo and contact left, links right
- SectionHeader layouts used: split, left, stacked
=====================================================================
*/

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { Red_Hat_Display, DM_Sans } from "next/font/google";

const displayFont = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["600", "800", "900"],
  variable: "--cr-font-display",
  display: "swap",
  fallback: ["Arial Black", "system-ui", "sans-serif"],
});
const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--cr-font-body",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "Arial", "sans-serif"],
});

interface ImgEntry {
  label: string;
  url: string;
}

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO: ImgEntry = {
  label: "Brand logo (navbar, footer, loading screen, favicon)",
  url: "/centralAuto/logo.jpg",
};

// ===== HERO IMAGE =====
// This is the only value to change for the big hero photo.
const HERO_IMAGE: ImgEntry = {
  label: "HERO - the large photo in the hero card",
  url: "/centralAuto/heroimg.jpg",
};

// ===== SITE IMAGES =====
// Stock photos load straight from the Pexels CDN. Paste any full image URL to swap one.
const pexels = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const SITE_IMAGES: Record<string, ImgEntry> = {
  about: { label: "ABOUT US - Central Auto logo", url: "/centralAuto/logo.jpg" },
  contact: { label: "CONTACT - handing over the keys at the office", url: pexels(36730205) },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Marites D.", url: pexels(3785838, 240) },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Daniel R.", url: pexels(2379004, 240) },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Jopay S.", url: pexels(40027139, 240) },
  testimonial4: { label: "TESTIMONIAL 4 - customer: Liza M.", url: pexels(32420851, 240) },
};

// ===== CAR IMAGES =====
// Real fleet photos (side or three-quarter views), one per car in CARS order.
const CAR_IMAGES: Record<string, ImgEntry> = {
  "car-1": { label: "CAR - Nissan Sylphy (Sedan)", url: "/centralAuto/car/SYLPHY.jpeg" },
  "car-2": { label: "CAR - Honda City RS (Sedan)", url: "/centralAuto/car/city%20rs.jpeg" },
  "car-3": { label: "CAR - Mitsubishi Mirage GLS (Hatchback)", url: "/centralAuto/car/mirage%20gls.jpeg" },
  "car-4": { label: "CAR - Mitsubishi Mirage G4 (Sedan)", url: "/centralAuto/car/mirageg4.jpeg" },
  "car-5": { label: "CAR - Mitsubishi Destinator GLX (SUV)", url: "/centralAuto/car/destiantor%20glx.jpeg" },
  "car-6": { label: "CAR - Toyota Innova XE (MPV)", url: "/centralAuto/car/inovaxe.jpeg" },
  "car-7": { label: "CAR - Toyota Innova XE Red (MPV)", url: "/centralAuto/car/inovaxe%20red.jpeg" },
  "car-8": { label: "CAR - Mitsubishi Xpander GLS (MPV)", url: "/centralAuto/car/xpander%20gls.jpeg" },
  "car-9": { label: "CAR - Mitsubishi Xpander GLS Gray (MPV)", url: "/centralAuto/car/xpandergls%20gray.jpeg" },
  "car-10": { label: "CAR - Mitsubishi Xpander GLS White (MPV)", url: "/centralAuto/car/xpander%20gls%20white.jpeg" },
  "car-11": { label: "CAR - Nissan Navara (Pickup)", url: "/centralAuto/car/navara.jpeg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (Malolos, Bulacan)",
  lat: 14.878642399342548,
  lng: 120.81301886542047,
  zoom: 15,
  markerLabel: "Pickup office",
};

// ===== DESIGN TOKENS + CSS =====
const CSS = `
.cr-root{
  --cr-display:var(--cr-font-display),"Arial Black",system-ui,sans-serif;
  --cr-body:var(--cr-font-body),"Segoe UI",system-ui,Arial,sans-serif;
  /* palette (all derived from the logo) */
  --cr-ink:#141211; --cr-ink-2:#211D1C; --cr-red:#A3161B; --cr-red-deep:#7C0F13; --cr-red-press:#5E0B0F; --cr-red-lite:#F2575B;
  --cr-white:#FFFFFF; --cr-cream:#F7F7F7; --cr-stage:#E5E5E5; --cr-numeral:#D3D3D3;
  --cr-line:#DDDDDD; --cr-line-dark:#3B3534;
  /* text pairs */
  --cr-on-light:#1B1816;      /* on white ~17:1, on light grey ~16:1 */
  --cr-muted-light:#5E5551;   /* on white ~7.2:1, on light grey ~6.7:1 */
  --cr-on-dark:#FFFFFF;       /* on ink ~18:1 */
  --cr-muted-dark:#C2B8B3;    /* on ink ~9:1 */
  --cr-action-bg:var(--cr-red); --cr-on-action:#FFFFFF;  /* ~7.8:1 */
  --cr-highlight-light:var(--cr-red);   /* red text on light grey/white ~6.8:1 */
  --cr-highlight-dark:var(--cr-red-lite); /* red text on ink ~5.5:1 */
  /* band-scoped roles, overridden by band classes */
  --cr-fg:var(--cr-on-light); --cr-fg-2:var(--cr-muted-light); --cr-ln:var(--cr-line); --cr-accent:var(--cr-highlight-light);
  /* spacing */
  --cr-s1:4px; --cr-s2:8px; --cr-s3:16px; --cr-s4:24px; --cr-s5:32px; --cr-s6:48px; --cr-s7:64px; --cr-s8:96px; --cr-s9:128px;
  --cr-sec:var(--cr-s7); --cr-gut:20px; --cr-max:1240px;
  --cr-nav-h:64px; --cr-anchor:80px;
  /* type scale */
  --cr-t12:.75rem; --cr-t14:.875rem; --cr-t16:1rem; --cr-t20:1.25rem; --cr-t28:1.75rem; --cr-t40:2.5rem;
  /* shape */
  --cr-cut:20px; --cr-r-sm:4px; --cr-r-md:8px; --cr-r-lg:14px;
  --cr-sh1:0 1px 2px rgba(20,18,17,.08),0 6px 16px rgba(20,18,17,.07);
  --cr-sh2:0 14px 36px rgba(20,18,17,.18);
  /* z-index scale */
  --cr-z-base:1; --cr-z-raised:5; --cr-z-nav:50; --cr-z-menu:60; --cr-z-loader:100;
  /* motion */
  --cr-ease:cubic-bezier(.2,.7,.2,1); --cr-dur:240ms;

  font-family:var(--cr-body); font-size:var(--cr-t16); line-height:1.6;
  color:var(--cr-fg); background:var(--cr-white); color-scheme:light;
  overflow-x:clip; position:relative; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
}
@media (min-width:768px){.cr-root{--cr-gut:32px}}
@media (min-width:1024px){.cr-root{--cr-sec:var(--cr-s8);--cr-nav-h:76px;--cr-anchor:96px}}

/* host-safety reset (low specificity so cr- classes always win) */
:where(.cr-root) *,:where(.cr-root) *::before,:where(.cr-root) *::after{box-sizing:border-box}
:where(.cr-root) h1,:where(.cr-root) h2,:where(.cr-root) h3,:where(.cr-root) h4,:where(.cr-root) p,:where(.cr-root) ul,:where(.cr-root) ol,:where(.cr-root) dl,:where(.cr-root) dd,:where(.cr-root) figure,:where(.cr-root) blockquote{margin:0;padding:0;font-weight:inherit}
:where(.cr-root) ul,:where(.cr-root) ol{list-style:none}
:where(.cr-root) a{color:var(--cr-fg);text-decoration:none;background:none}
:where(.cr-root) button{font:inherit;color:var(--cr-fg);background:none;border:0;padding:0;margin:0;cursor:pointer;text-transform:none;-webkit-appearance:none;appearance:none}
:where(.cr-root) input,:where(.cr-root) select,:where(.cr-root) textarea{font:inherit;margin:0;color:var(--cr-fg);background:var(--cr-white);border-radius:0}
:where(.cr-root) img,:where(.cr-root) svg{display:block;max-width:100%}
:where(.cr-root) h1,:where(.cr-root) h2,:where(.cr-root) h3,:where(.cr-root) h4{color:var(--cr-fg);font-family:var(--cr-display)}
.cr-root ::selection{background:var(--cr-red);color:#fff}
.cr-root :focus-visible{outline:3px solid var(--cr-fg);outline-offset:3px}

/* layout helpers */
.cr-wrap{width:100%;max-width:calc(var(--cr-max) + 2*var(--cr-gut));margin-inline:auto;padding-inline:var(--cr-gut)}
.cr-sec{padding-block:var(--cr-sec);scroll-margin-top:var(--cr-anchor);color:var(--cr-fg)}
.cr-band--white{background:var(--cr-white)}
.cr-band--cream{background:var(--cr-cream)}
.cr-band--dark{background:var(--cr-ink);--cr-fg:var(--cr-on-dark);--cr-fg-2:var(--cr-muted-dark);--cr-ln:var(--cr-line-dark);--cr-accent:var(--cr-highlight-dark);color:var(--cr-on-dark)}
.cr-num{font-variant-numeric:tabular-nums}

/* eyebrow + section header (one component, four layouts) */
.cr-eyebrow{display:flex;align-items:center;gap:12px;font:700 var(--cr-t12)/1.2 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-accent)}
.cr-eyebrow::before{content:"";width:24px;height:8px;background:currentColor;transform:skewX(-32deg);flex:none}
.cr-h2{font:800 clamp(2rem,4.4vw,3.5rem)/1.04 var(--cr-display);letter-spacing:-.028em;color:var(--cr-fg);overflow-wrap:anywhere}
.cr-intro{font-size:var(--cr-t16);color:var(--cr-fg-2);max-width:62ch}
.cr-mark{background:linear-gradient(var(--cr-accent),var(--cr-accent)) 0 94%/100% .09em no-repeat;color:var(--cr-accent);-webkit-box-decoration-break:clone;box-decoration-break:clone}
.cr-sh{display:grid;gap:var(--cr-s3);margin-bottom:var(--cr-s6)}
.cr-sh-main{display:grid;gap:var(--cr-s3);align-content:start}
.cr-sh--stacked{text-align:center;justify-items:center}
.cr-sh--stacked .cr-eyebrow{justify-content:center}
.cr-sh-num{font:900 3rem/1 var(--cr-display);color:var(--cr-accent);font-variant-numeric:tabular-nums}
@media (min-width:900px){
  .cr-sh--split{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--cr-s4);align-items:end}
  .cr-sh--split .cr-sh-main{grid-column:1/8}
  .cr-sh--split .cr-intro{grid-column:9/13}
  .cr-sh--side-rail{grid-template-columns:auto minmax(0,1fr);column-gap:var(--cr-s5)}
  .cr-sh--side-rail .cr-sh-num{font-size:5rem;grid-row:1/3}
  .cr-sh--side-rail .cr-intro{grid-column:2}
}
@media (max-width:899px){.cr-sh--side-rail{grid-template-columns:auto minmax(0,1fr);column-gap:var(--cr-s3)}.cr-sh--side-rail .cr-intro{grid-column:1/-1}}

/* buttons: one system, windshield-cut corners */
.cr-btn{--cr-cut:12px;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 var(--cr-s4);font:700 .9375rem/1.1 var(--cr-body);letter-spacing:.01em;text-align:center;text-decoration:none;border:0;cursor:pointer;border-radius:0;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease),transform var(--cr-dur) var(--cr-ease)}
.cr-btn svg{flex:none;transition:transform var(--cr-dur) var(--cr-ease)}
.cr-btn:hover svg{transform:translateX(3px)}
.cr-btn:focus-visible{clip-path:none;outline:3px solid var(--cr-fg);outline-offset:3px}
.cr-btn--primary{background:var(--cr-action-bg);color:var(--cr-on-action);border-color:var(--cr-action-bg)}
.cr-btn--primary:hover{background:var(--cr-red-deep);color:#fff}
.cr-btn--primary:active{background:var(--cr-red-press);color:#fff}
.cr-btn--ink{background:var(--cr-ink);color:#fff}
.cr-btn--ink:hover{background:var(--cr-red);color:#fff}
.cr-btn--ink:active{background:var(--cr-red-press);color:#fff}
.cr-btn--light{background:#fff;color:var(--cr-ink)}
.cr-btn--light:hover{background:var(--cr-stage);color:var(--cr-ink)}
.cr-btn--light:active{background:var(--cr-line);color:var(--cr-ink)}
.cr-btn:disabled{background:var(--cr-stage);color:var(--cr-muted-light);cursor:not-allowed}
.cr-btn--ghost{background:transparent;color:var(--cr-ink);box-shadow:inset 0 0 0 2px var(--cr-ink)}
.cr-btn--ghost:hover{background:var(--cr-ink);color:#fff}
.cr-btn--ghost:active{background:var(--cr-red-press);color:#fff;box-shadow:none}
.cr-btn--block{width:100%}
.cr-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:700;color:var(--cr-fg);text-decoration:underline;text-decoration-color:var(--cr-accent);text-decoration-thickness:2px;text-underline-offset:5px;transition:color var(--cr-dur) var(--cr-ease)}
.cr-link:hover{color:var(--cr-accent)}

/* reveal on scroll (hidden state only when JS has run) */
.cr-js .cr-reveal{opacity:0;transform:translateY(16px);transition:opacity 400ms var(--cr-ease),transform 400ms var(--cr-ease)}
.cr-js .cr-reveal.is-in{opacity:1;transform:none}

/* placeholder + photo treatments */
.cr-ph{width:100%;height:100%;min-height:120px;display:grid;place-content:center;justify-items:center;gap:8px;padding:var(--cr-s3);text-align:center;background:var(--cr-stage);color:var(--cr-muted-light);font-size:var(--cr-t12);line-height:1.4}
.cr-photo{--cr-cut:22px;position:relative;isolation:isolate;overflow:hidden;background:var(--cr-stage);width:100%;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-photo img{width:100%;height:100%;object-fit:cover;filter:grayscale(.35) contrast(1.05)}
.cr-photo--logo{background:#fff}
.cr-photo--logo img{object-fit:contain;filter:none;padding:0;transform:scale(1.4)}
.cr-photo--logo::after{display:none}
.cr-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(20,18,17,.3),rgba(163,22,27,.24));mix-blend-mode:multiply;pointer-events:none}
.cr-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;flex:none;display:grid;place-items:center;background:var(--cr-ink);color:#fff;font:800 var(--cr-t14)/1 var(--cr-display)}
.cr-avatar img{width:100%;height:100%;object-fit:cover}

/* logo (crop of the square logo file to the wordmark band) */
.cr-logo{position:relative;display:block;aspect-ratio:12/5;overflow:hidden;isolation:isolate}
.cr-logo img{position:absolute;left:50%;top:50%;width:118%;max-width:none;height:auto;transform:translate(-50%,-50%);mix-blend-mode:multiply}
.cr-logo-fallback{display:inline-block;font:900 1.5rem/1 var(--cr-display);color:var(--cr-ink)}
.cr-logo-fallback b{color:var(--cr-red);font-weight:900}

/* loader */
.cr-loader{position:fixed;inset:0;z-index:var(--cr-z-loader);background:#fff;color:var(--cr-ink);display:grid;place-items:center;padding:var(--cr-s4);transition:opacity 300ms var(--cr-ease)}
.cr-loader.is-leaving{opacity:0}
.cr-loader-in{display:grid;justify-items:center;gap:var(--cr-s3)}
.cr-loader .cr-logo{width:min(260px,64vw)}
.cr-loader-bar{--cr-cut:10px;width:min(260px,64vw);height:10px;background:var(--cr-stage);clip-path:polygon(0 0,100% 0,calc(100% - var(--cr-cut)) 100%,0 100%)}
.cr-loader-bar span{display:block;height:100%;background:var(--cr-red);transform-origin:left;animation:cr-fill 1.2s var(--cr-ease) forwards}
.cr-loader p{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-ink)}
@keyframes cr-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}

/* navigation (two-tier) */
.cr-header{--cr-bar-h:var(--cr-nav-h);position:fixed;top:0;left:0;right:0;z-index:var(--cr-z-nav);background:var(--cr-white)}
.cr-header.is-scrolled{--cr-bar-h:calc(var(--cr-nav-h) - 12px)}

.cr-bar{height:var(--cr-bar-h);background:var(--cr-white);border-bottom:1px solid var(--cr-line);color:var(--cr-on-light);transition:height var(--cr-dur) var(--cr-ease),background-color var(--cr-dur) var(--cr-ease),box-shadow var(--cr-dur) var(--cr-ease),border-color var(--cr-dur) var(--cr-ease)}
.cr-header.is-scrolled .cr-bar{background:var(--cr-white);border-bottom-color:var(--cr-line);box-shadow:var(--cr-sh1)}
.cr-bar-in{height:100%;display:flex;align-items:center;justify-content:space-between;gap:var(--cr-s4)}
.cr-brand{display:block;flex:none;min-height:44px}
.cr-brand .cr-logo{width:calc(var(--cr-bar-h)*1.9);transition:width var(--cr-dur) var(--cr-ease)}
.cr-links{display:none}
.cr-links a{position:relative;display:inline-flex;align-items:center;min-height:44px;font:600 .9375rem/1 var(--cr-body);color:var(--cr-on-light);transition:color var(--cr-dur) var(--cr-ease)}
.cr-links a::after{content:"";position:absolute;left:0;right:0;bottom:6px;height:3px;background:var(--cr-red);transform:scaleX(0);transform-origin:left;transition:transform var(--cr-dur) var(--cr-ease)}
.cr-links a:hover{color:var(--cr-red)}
.cr-links a:hover::after{transform:scaleX(1)}
.cr-bar-cta{display:none}
.cr-burger{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;background:var(--cr-ink);color:#fff;border-radius:var(--cr-r-sm)}
.cr-burger:hover{background:var(--cr-red);color:#fff}
.cr-menu{position:fixed;top:0;right:0;bottom:0;width:min(88vw,360px);z-index:var(--cr-z-menu);background:var(--cr-white);color:var(--cr-on-light);padding:var(--cr-s4);display:flex;flex-direction:column;gap:var(--cr-s3);transform:translateX(100%);visibility:hidden;transition:transform var(--cr-dur) var(--cr-ease),visibility 0s linear var(--cr-dur);box-shadow:var(--cr-sh2)}
.cr-menu.is-open{transform:none;visibility:visible;transition:transform var(--cr-dur) var(--cr-ease),visibility 0s}
.cr-menu-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--cr-s2)}
.cr-menu-top .cr-logo{width:130px}
.cr-menu-close{width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;background:var(--cr-stage);color:var(--cr-ink);border-radius:var(--cr-r-sm)}
.cr-menu-close:hover{background:var(--cr-ink);color:#fff}
.cr-menu nav{display:grid}
.cr-menu nav a{display:flex;align-items:center;min-height:52px;font:800 1.25rem/1 var(--cr-display);color:var(--cr-on-light);border-bottom:1px solid var(--cr-line)}
.cr-menu nav a:hover{color:var(--cr-red)}
.cr-scrim{position:fixed;inset:0;z-index:calc(var(--cr-z-menu) - 1);background:rgba(20,18,17,.55)}
@media (min-width:1024px){
  .cr-links{display:flex;gap:var(--cr-s4)}
  .cr-bar-cta{display:inline-flex}
  .cr-burger{display:none}
}

/* hero */
.cr-hero{--cr-fg:var(--cr-on-light);position:relative;background:var(--cr-white);color:var(--cr-fg);min-height:clamp(640px,100svh,960px);padding-top:calc(var(--cr-nav-h) + var(--cr-s3));display:flex;flex-direction:column;scroll-margin-top:0;overflow:clip}
.cr-hero-main{flex:1;display:grid;align-content:center;padding-block:var(--cr-s5) var(--cr-s6)}
.cr-hero-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--cr-s5);align-items:center}
.cr-hero-copy{display:grid;gap:var(--cr-s4);align-content:start}
.cr-hero-brand{font:900 clamp(2.9rem,8.2vw,6rem)/.82 var(--cr-display);letter-spacing:-.05em;color:var(--cr-ink);overflow-wrap:anywhere}
.cr-hero-brand b{color:var(--cr-red);font-weight:900}
.cr-hero-sub{font:800 clamp(1.0625rem,2vw,1.5rem)/1.35 var(--cr-display);letter-spacing:-.01em;color:var(--cr-muted-light);max-width:36ch}
@media (max-width:599px){.cr-hero-sub{font-size:.9375rem}}
.cr-hero-desc{font-size:1.0625rem;color:var(--cr-muted-light);max-width:46ch}
.cr-hero-cta{display:grid;gap:var(--cr-s2);justify-items:stretch}
.cr-hero-proof{display:flex;flex-wrap:wrap;align-items:center;gap:var(--cr-s2) var(--cr-s4);padding-top:var(--cr-s2)}
.cr-hero-rating{display:inline-flex;align-items:center;gap:8px;font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-hero-rating .cr-stars{gap:2px}
.cr-hero-rating b{font:800 var(--cr-t16)/1 var(--cr-display);color:var(--cr-on-light)}
.cr-hero-call{display:inline-flex;align-items:center;gap:8px;min-height:44px;font:700 var(--cr-t14)/1.2 var(--cr-body);color:var(--cr-on-light);text-decoration:underline;text-decoration-color:var(--cr-line);text-decoration-thickness:2px;text-underline-offset:4px;transition:color var(--cr-dur) var(--cr-ease)}
.cr-hero-call svg{color:var(--cr-red);flex:none}
.cr-hero-call:hover{color:var(--cr-red);text-decoration-color:var(--cr-red)}

/* hero photo card */
.cr-hero-stage{position:relative;isolation:isolate}
.cr-hero-card{--cr-cut:22px;position:relative;isolation:isolate;overflow:hidden;aspect-ratio:4/3;width:100%;background:var(--cr-stage);
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  filter:drop-shadow(0 20px 32px rgba(20,18,17,.22));transform:translate3d(0,calc(var(--cr-py,0)*-.02px),0)}
.cr-hero-card .cr-carimg{width:100%;height:100%;object-fit:cover;object-position:center 50%}
.cr-hero-card .cr-ph{background:var(--cr-stage)}
.cr-hero-card::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,18,17,.34) 0%,rgba(20,18,17,0) 32%,rgba(20,18,17,.08) 55%,rgba(20,18,17,.92) 100%);pointer-events:none}
.cr-live{position:absolute;top:12px;left:12px;z-index:var(--cr-z-raised);display:inline-flex;align-items:center;gap:7px;background:#fff;color:var(--cr-on-light);padding:8px 12px;font:700 var(--cr-t12)/1 var(--cr-body);--cr-cut:8px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-live i{width:7px;height:7px;border-radius:50%;background:#1E8A4C;animation:cr-pulse 2.4s var(--cr-ease) infinite}
@keyframes cr-pulse{0%,100%{box-shadow:0 0 0 2px rgba(30,138,76,.3)}50%{box-shadow:0 0 0 6px rgba(30,138,76,.06)}}
.cr-hero-bar{position:absolute;left:0;right:0;bottom:0;z-index:var(--cr-z-raised);display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:var(--cr-s2) var(--cr-s3);padding:var(--cr-s5) var(--cr-s3) var(--cr-s4)}
.cr-hero-price small{display:block;margin-bottom:6px;font:700 .625rem/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.78)}
.cr-hero-price>span{display:flex;align-items:baseline;gap:6px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.06em;color:rgba(255,255,255,.86)}
.cr-hero-price b{font:900 var(--cr-t16)/.9 var(--cr-display);letter-spacing:-.04em;color:#fff;font-variant-numeric:tabular-nums}
.cr-hero-model{display:none;flex:1;min-width:0}
.cr-hero-model b{display:block;font:800 var(--cr-t16)/1.2 var(--cr-display);color:#fff}
.cr-hero-model span{display:block;font-size:var(--cr-t12);color:rgba(255,255,255,.8)}
.cr-hero-see{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;background:#fff;color:var(--cr-ink);font:700 var(--cr-t14)/1 var(--cr-body);--cr-cut:10px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-hero-see:hover{background:var(--cr-stage);color:var(--cr-ink)}
.cr-hero-see svg{transition:transform var(--cr-dur) var(--cr-ease)}
.cr-hero-see:hover svg{transform:translateX(3px)}
@media (min-width:600px){.cr-hero-model{display:block}}

/* trust band (compact, headerless strip below the hero) */
.cr-trustband{background:var(--cr-cream);border-block:1px solid var(--cr-line);padding-block:var(--cr-s4)}
.cr-trust-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.cr-trust-item{display:grid;justify-items:center;align-content:start;gap:10px;text-align:center;padding:var(--cr-s3) var(--cr-s2);border-top:1px solid var(--cr-line)}
.cr-trust-item:first-child{border-top:0}
.cr-trust-item:nth-child(2n){border-left:1px solid var(--cr-line)}
.cr-trust-item:nth-child(-n+2){border-top:0}
.cr-trust-ico{width:40px;height:40px;display:grid;place-items:center;background:var(--cr-red);color:#fff;--cr-cut:9px;clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-trust-item div{display:grid;justify-items:center;gap:3px}
.cr-trust-item b{font:800 var(--cr-t14)/1.25 var(--cr-display);color:var(--cr-on-light)}
.cr-trust-item div span{font-size:var(--cr-t12);line-height:1.4;color:var(--cr-muted-light);max-width:26ch}
@media (min-width:1024px){
  .cr-trust-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  .cr-trust-item{border-top:0;border-left:1px solid var(--cr-line)}
  .cr-trust-item:first-child{border-left:0}
}

/* hero entrance */
.cr-js .cr-hero .cr-hero-stage,.cr-js .cr-hero .cr-fade{opacity:0}
.cr-js .cr-hero .cr-hero-stage{transform:translateY(24px)}
.cr-js .cr-hero .cr-fade{transform:translateY(12px)}
.cr-ready .cr-hero .cr-hero-stage{opacity:1;transform:none;transition:opacity 400ms var(--cr-ease) 120ms,transform 450ms var(--cr-ease) 120ms}
.cr-ready .cr-hero .cr-fade{opacity:1;transform:none;transition:opacity 350ms var(--cr-ease) var(--cr-d,0ms),transform 350ms var(--cr-ease) var(--cr-d,0ms)}
@media (min-width:600px){.cr-hero-cta{grid-template-columns:repeat(2,max-content);gap:var(--cr-s3);justify-items:start}}
@media (min-width:1024px){
  .cr-hero-main{padding-block:var(--cr-s6)}
  .cr-hero-grid{grid-template-columns:minmax(0,5.5fr) minmax(0,6.5fr);column-gap:clamp(32px,4vw,64px);align-items:center}
  .cr-hero-card{aspect-ratio:16/11}
  .cr-hero-bar{padding:var(--cr-s6) var(--cr-s4) var(--cr-s4)}
}

/* fleet strip */
.cr-fleet-controls{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:var(--cr-s3);margin-bottom:var(--cr-s4)}
.cr-chips{display:flex;flex-wrap:wrap;gap:var(--cr-s2)}
.cr-filter{min-height:44px;padding:0 var(--cr-s3);background:var(--cr-white);color:var(--cr-on-light);border:2px solid var(--cr-ink);font:700 var(--cr-t14)/1 var(--cr-body);border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-filter:hover{background:var(--cr-stage);color:var(--cr-on-light)}
.cr-filter[aria-pressed="true"]{background:var(--cr-ink);color:#fff;border-color:var(--cr-ink)}
.cr-arrows{display:flex;gap:var(--cr-s2)}
.cr-arrow{width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;background:var(--cr-ink);color:#fff;border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-arrow:hover{background:var(--cr-red);color:#fff}
.cr-arrow--prev svg{transform:rotate(180deg)}
.cr-strip{display:flex;gap:var(--cr-s4);overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:calc(-1*var(--cr-gut));padding:var(--cr-s1) var(--cr-gut) var(--cr-s4);scroll-padding-inline:var(--cr-gut);align-items:flex-start;overscroll-behavior-x:contain}
.cr-car{flex:0 0 80vw;max-width:380px;scroll-snap-align:start;display:flex;align-items:flex-start}
@media (min-width:768px){.cr-car{flex-basis:380px}}
.cr-card{width:100%;display:flex;flex-direction:column;background:var(--cr-white);color:var(--cr-on-light);border:1px solid var(--cr-line);border-radius:var(--cr-r-md);overflow:hidden;box-shadow:var(--cr-sh1);transition:transform var(--cr-dur) var(--cr-ease),box-shadow var(--cr-dur) var(--cr-ease)}
.cr-card:hover{transform:translateY(-4px);box-shadow:var(--cr-sh2)}
.cr-fstage{position:relative;isolation:isolate;aspect-ratio:16/10;background:var(--cr-stage);display:grid;place-items:center;overflow:hidden}
.cr-fstage .cr-carimg{width:100%;height:100%;object-fit:cover;object-position:center top;transform:translateY(-16%);transition:transform 400ms var(--cr-ease)}
.cr-card:hover .cr-fstage .cr-carimg{transform:translateY(-16%) scale(1.05)}
.cr-fstage::after{content:"";position:absolute;left:0;right:0;bottom:0;height:32%;background:linear-gradient(180deg,rgba(20,18,17,0),rgba(20,18,17,.32));z-index:0;pointer-events:none}
.cr-fstage .cr-ph{background:transparent}
.cr-chip{position:absolute;top:12px;left:12px;z-index:var(--cr-z-base);background:var(--cr-ink);color:var(--cr-on-dark);padding:6px 10px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase}
.cr-card-body{display:flex;flex-direction:column;padding:var(--cr-s4);flex:1}
.cr-card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--cr-s3);margin-bottom:var(--cr-s2)}
.cr-card h3{font:800 var(--cr-t20)/1.15 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.01em}
.cr-rate{text-align:right;flex:none}
.cr-rate b{display:block;font:900 1.125rem/1.15 var(--cr-display);color:var(--cr-red);font-variant-numeric:tabular-nums;white-space:nowrap}
.cr-rate small{display:block;font-size:var(--cr-t12);color:var(--cr-muted-light)}
@media (max-width:767px){
  .cr-card-head{gap:var(--cr-s2)}
  .cr-card h3{font-size:var(--cr-t16);line-height:1.2}
  .cr-rate b{font-size:.9375rem}
  .cr-rate small{font-size:.6875rem}
}
.cr-specs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2) var(--cr-s3);padding-block:var(--cr-s3);border-block:1px solid var(--cr-line)}
.cr-specs li{display:flex;align-items:center;gap:8px;font-size:var(--cr-t14);color:var(--cr-on-light);min-width:0}
.cr-specs svg{color:var(--cr-red);flex:none}
.cr-card-actions{display:grid;gap:var(--cr-s2);margin-top:var(--cr-s2)}
/* car detail (full-screen modal) */
.cr-detail{position:fixed;inset:0;z-index:130;background:var(--cr-white);color:var(--cr-on-light);overflow-y:auto;overscroll-behavior:contain;animation:cr-modal-in 200ms var(--cr-ease)}
.cr-detail-bar{position:sticky;top:0;z-index:var(--cr-z-raised);display:flex;align-items:center;justify-content:space-between;gap:var(--cr-s3);padding:var(--cr-s2) var(--cr-gut);background:var(--cr-ink);color:var(--cr-on-dark)}
.cr-detail-bar>div{display:grid;gap:2px;min-width:0}
.cr-detail-bar small{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-red-lite)}
.cr-detail-bar b{font:800 clamp(1.125rem,2.8vw,1.5rem)/1.1 var(--cr-display);color:#fff;overflow-wrap:anywhere}
.cr-detail-close{width:44px;height:44px;display:grid;place-items:center;flex:none;background:#fff;color:var(--cr-ink);border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-detail-close:hover{background:var(--cr-red);color:#fff}
.cr-detail-hero{position:relative;aspect-ratio:16/9;background:var(--cr-stage);overflow:hidden;--cr-cut:20px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-detail-hero img{width:100%;height:100%;object-fit:cover;transform:translateY(-10%)}
.cr-detail-hero .cr-ph{background:transparent}
.cr-detail-hero .cr-ph{background:transparent}
.cr-detail-hero-tag{position:absolute;top:12px;left:12px;z-index:var(--cr-z-base);background:var(--cr-ink);color:#fff;padding:7px 10px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase}
.cr-detail-hero-price{position:absolute;right:12px;bottom:12px;z-index:var(--cr-z-base);background:rgba(20,18,17,.88);color:#fff;padding:10px 14px;display:grid;gap:2px;text-align:right}
.cr-detail-hero-price small{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.72)}
.cr-detail-hero-price b{font:900 clamp(1.5rem,3.6vw,2rem)/1 var(--cr-display);color:#fff;font-variant-numeric:tabular-nums}
.cr-detail-fig{position:relative;aspect-ratio:2/1;background:var(--cr-stage);overflow:hidden;--cr-cut:20px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-detail-fig img{width:100%;height:100%;object-fit:cover;object-position:center center}
.cr-detail-fig .cr-ph{background:transparent}
.cr-detail-tag{position:absolute;top:12px;left:12px;z-index:var(--cr-z-base);background:var(--cr-ink);color:#fff;padding:7px 10px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase}
.cr-detail-wrap{width:100%;max-width:calc(var(--cr-max) + 2*var(--cr-gut));margin-inline:auto;padding:var(--cr-s4) var(--cr-gut) var(--cr-s4);display:grid;gap:var(--cr-s5);align-content:start}
.cr-detail-body{display:grid;gap:var(--cr-s5);align-content:start}
.cr-detail-col{display:grid;gap:var(--cr-s4);align-content:start}
.cr-detail-title{font:900 clamp(1.75rem,4vw,2.5rem)/1.05 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.02em}
.cr-detail-sub{font:700 var(--cr-t14)/1.3 var(--cr-body);color:var(--cr-muted-light)}
.cr-fee-note{margin-top:var(--cr-s3);font-size:var(--cr-t14);line-height:1.6;color:var(--cr-muted-light);max-width:70ch}
.cr-fee-note b{color:var(--cr-on-light)}
.cr-calc{margin-top:var(--cr-s4);border-top:3px solid var(--cr-ink);padding-top:var(--cr-s3);display:grid;gap:var(--cr-s3)}
.cr-calc h4{font:800 var(--cr-t16)/1.2 var(--cr-display);color:var(--cr-on-light)}
.cr-calc-sub{font-size:var(--cr-t12);line-height:1.4;color:var(--cr-muted-light)}
.cr-calc-grid{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--cr-s3);align-items:start}
.cr-calc-days{display:grid;gap:6px;justify-items:start}
.cr-calc-days label{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase;color:var(--cr-muted-light)}
.cr-daystep{display:flex;flex-direction:row;flex-wrap:nowrap;align-items:stretch;width:max-content}
.cr-daystep button{flex:0 0 auto;width:44px;height:44px;display:grid;place-items:center;background:var(--cr-ink);color:#fff;transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-daystep button:hover:not(:disabled){background:var(--cr-red)}
.cr-daystep button:disabled{background:var(--cr-stage);color:var(--cr-muted-light);cursor:not-allowed}
.cr-daystep input{flex:0 0 auto;width:68px;height:44px;padding:0;text-align:center;background:var(--cr-white);color:var(--cr-on-light);border:0;font:800 var(--cr-t16)/1 var(--cr-display);font-variant-numeric:tabular-nums;-moz-appearance:textfield;appearance:textfield}
.cr-daystep input::-webkit-outer-spin-button,.cr-daystep input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.cr-daystep input:focus-visible{outline:2px solid var(--cr-red);outline-offset:-6px}
.cr-calc-rows{display:grid}
.cr-calc-rows>div{display:flex;justify-content:space-between;align-items:baseline;gap:var(--cr-s2);padding:9px 0;border-bottom:1px solid var(--cr-line)}
.cr-calc-rows>div:first-child{padding-top:0}
.cr-calc-rows>div:last-child{border-bottom:0;padding-bottom:0}
.cr-calc-rows dt{font-size:var(--cr-t14);color:var(--cr-muted-light);min-width:0}
.cr-calc-rows dt small{display:block;font:700 var(--cr-t12)/1.3 var(--cr-body);letter-spacing:.04em;text-transform:uppercase;color:var(--cr-muted-light)}
.cr-calc-rows dt small.is-promo{color:var(--cr-red)}
.cr-calc-rows dd{font:800 var(--cr-t16)/1.1 var(--cr-display);color:var(--cr-on-light);font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}
.cr-calc-rows .is-total dt{color:var(--cr-on-light);font-weight:700}
.cr-calc-rows .is-total dd{font-size:var(--cr-t20)}
.cr-calc-rows .is-save dd,.cr-calc-rows .is-fee dd{color:var(--cr-on-light)}
@media (max-width:479px){
  .cr-calc-grid{gap:var(--cr-s2)}
  .cr-daystep button{width:38px;height:40px}
  .cr-daystep input{width:56px;height:40px}
  .cr-calc-rows dt{font-size:var(--cr-t12)}
  .cr-calc-rows dd{font-size:var(--cr-t14)}
  .cr-calc-rows .is-total dd{font-size:var(--cr-t16)}
}
.cr-promo-hint{margin-top:var(--cr-s2);font-size:var(--cr-t14);line-height:1.6;color:var(--cr-muted-light);max-width:70ch}
.cr-promo-hint b{color:var(--cr-red)}
.cr-detail-desc{color:var(--cr-muted-light);max-width:62ch;line-height:1.6}
.cr-detail-sec{display:grid;gap:var(--cr-s2);align-content:start}
.cr-detail-sec h3{font:900 var(--cr-t18,1.125rem)/1.15 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.01em}
.cr-detail-specs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2) var(--cr-s3);padding-block:var(--cr-s3);border-block:1px solid var(--cr-line);list-style:none}
.cr-detail-specs li{display:flex;align-items:center;gap:8px;font-size:var(--cr-t14);color:var(--cr-on-light);min-width:0}
.cr-detail-specs svg{color:var(--cr-red);flex:none}
.cr-detail-note{display:flex;gap:8px;align-items:flex-start;margin-top:var(--cr-s2);font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-detail-note svg{color:var(--cr-red);flex:none;margin-top:3px}
.cr-detail-perks{display:grid;gap:8px}
.cr-detail-perks li{display:flex;gap:8px;align-items:flex-start;font-size:var(--cr-t14);color:var(--cr-on-light)}
.cr-detail-perks svg{color:var(--cr-red);flex:none;margin-top:3px}
.cr-price-table{display:grid}
.cr-price-head,.cr-price-row{display:grid;grid-template-columns:minmax(0,1fr) 1fr}
.cr-price-head{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase;color:var(--cr-muted-light);border-bottom:1px solid var(--cr-line)}
.cr-price-head span{padding:6px 0}
.cr-price-head span:not(:first-child){text-align:right}
.cr-price-row{border-bottom:1px solid var(--cr-line)}
.cr-price-row:last-child{border-bottom:0}
.cr-price-row span{padding:8px 0;font-size:var(--cr-t14);color:var(--cr-on-light)}
.cr-price-row span:not(:first-child){text-align:right;font:800 var(--cr-t14)/1.2 var(--cr-display);font-variant-numeric:tabular-nums}
.cr-price-row span:first-child{color:var(--cr-on-light);font-weight:700}
.cr-price-row.is-promo span{color:var(--cr-red)}
.cr-price-note{margin-left:6px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.02em;color:var(--cr-red)}
.cr-detail-cta{display:grid;gap:var(--cr-s2);margin-top:var(--cr-s2)}
.cr-detail-cta--mobile{display:none}
@media (max-width:899px){.cr-detail-cta--desktop{display:none}.cr-detail-cta--mobile{display:grid}}
.cr-detail-titleblock{display:grid;gap:var(--cr-s2)}
.cr-detail-titleblock--mobile{display:none}
.cr-detail-nav{display:grid;grid-template-columns:1fr 1fr;gap:var(--cr-s2);padding:var(--cr-s4) var(--cr-gut) var(--cr-s6);border-top:1px solid var(--cr-line);background:transparent}
@media (max-width:899px){
  .cr-detail-titleblock--mobile{display:grid}
  .cr-detail-titleblock--desktop{display:none}
  .cr-detail-navname{display:none !important}
}
.cr-detail-navbtn{display:grid;grid-template-columns:56px 1fr;gap:var(--cr-s2);align-items:center;padding:var(--cr-s2);background:#fff;color:var(--cr-on-light);border:1px solid var(--cr-line);text-align:left;transition:background-color var(--cr-dur) var(--cr-ease),border-color var(--cr-dur) var(--cr-ease),transform var(--cr-dur) var(--cr-ease)}
.cr-detail-navbtn:hover:not(:disabled){border-color:var(--cr-ink);background:var(--cr-stage)}
.cr-detail-navbtn:disabled{opacity:.35;cursor:not-allowed}
.cr-detail-navbtn img{width:56px;height:44px;object-fit:cover}
.cr-detail-navbtn small{display:block;font:700 var(--cr-t12)/1.2 var(--cr-body);letter-spacing:.12em;text-transform:uppercase;color:var(--cr-muted-light)}
.cr-detail-navbtn b{display:block;font:800 var(--cr-t14)/1.25 var(--cr-display);color:var(--cr-on-light);overflow-wrap:anywhere}
.cr-detail-navbtn--next{grid-template-columns:1fr 56px;text-align:right}
.cr-detail-navbtn--next img{order:2}
.cr-detail-navbtn--next>div{order:1}

@media (min-width:900px){
  .cr-detail-wrap{padding:var(--cr-s5) var(--cr-gut) var(--cr-s4)}
  .cr-detail-body{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:var(--cr-s6)}
  .cr-detail-nav{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding-inline:var(--cr-gut)}
}

/* rates */
.cr-rt-grid{display:none;gap:var(--cr-s5)}
.cr-rt{width:100%;border-collapse:collapse;color:var(--cr-on-light)}
.cr-rt th,.cr-rt td{text-align:left;padding:var(--cr-s3) 6px;vertical-align:middle;border-bottom:1px solid var(--cr-line)}
.cr-rt thead th{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.14em;text-transform:uppercase;color:var(--cr-muted-light);border-bottom:3px solid var(--cr-ink);padding-block:var(--cr-s3)}
.cr-rt thead th:not(:first-child),.cr-rt td{text-align:right}
.cr-rt tbody th{font-weight:700;color:var(--cr-on-light);width:34%}
.cr-rt-car{display:flex;align-items:center;gap:8px;margin-top:0}
.cr-rt-car img,.cr-rt-car .cr-ph{width:56px;height:38px;min-height:0;flex:none;object-fit:cover;border:1px solid var(--cr-line)}
.cr-rt-car .cr-ph{padding:0;gap:0}
.cr-rt-car .cr-ph span,.cr-rt-name .cr-ph span{display:none}
.cr-rt-name{display:grid;gap:3px;min-width:0}
.cr-rt-name b{font:800 var(--cr-t14)/1.2 var(--cr-display);color:var(--cr-on-light)}
.cr-rt .cr-big{font:900 var(--cr-t14)/1.1 var(--cr-display);color:var(--cr-on-light);font-variant-numeric:tabular-nums;white-space:nowrap}
.cr-rt thead th.cr-rt-promo{color:var(--cr-red)}
.cr-promo-headlink{color:inherit}
.cr-promo-headlink:hover{text-decoration:underline;text-underline-offset:4px}
.cr-rt td.cr-rt-promo .cr-big{color:var(--cr-red)}
.cr-promo-cell{position:relative;display:inline-flex;justify-content:flex-end;width:100%;color:var(--cr-red)}
.cr-promo-cell::after{content:"Minimum of 25 days";position:absolute;bottom:calc(100% + 8px);right:0;z-index:var(--cr-z-raised);padding:6px 10px;background:var(--cr-ink);color:#fff;font:700 var(--cr-t12)/1.2 var(--cr-body);letter-spacing:.02em;white-space:nowrap;opacity:0;visibility:hidden;pointer-events:none;transition:opacity var(--cr-dur) var(--cr-ease),visibility var(--cr-dur) var(--cr-ease)}
.cr-promo-cell:hover::after,.cr-promo-cell:focus-visible::after{opacity:1;visibility:visible}
.cr-rstack{display:grid;gap:var(--cr-s4)}
.cr-rstack>div{border-top:3px solid var(--cr-ink);padding-top:var(--cr-s3);display:grid;gap:var(--cr-s2)}
.cr-rstack-head{display:flex;align-items:center;gap:12px}
.cr-rstack-head img,.cr-rstack-head .cr-ph{width:68px;height:44px;min-height:0;flex:none;object-fit:cover;border:1px solid var(--cr-line)}
.cr-rstack-head .cr-ph{padding:0;gap:0}
.cr-rstack-head .cr-ph span{display:none}
.cr-rstack h3{font:800 var(--cr-t20)/1.15 var(--cr-display);color:var(--cr-on-light)}
.cr-rstack p{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-rstack dl>div{display:flex;justify-content:space-between;align-items:baseline;gap:var(--cr-s3);padding:10px 0;border-bottom:1px solid var(--cr-line)}
.cr-rstack dt{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-rstack dd{font:800 var(--cr-t20)/1 var(--cr-display);color:var(--cr-on-light);font-variant-numeric:tabular-nums;text-align:right}
.cr-rstack dd small{display:block;font:700 var(--cr-t12)/1.4 var(--cr-body);color:var(--cr-red)}
.cr-rstack dt small{margin-left:6px;font:700 var(--cr-t12)/1 var(--cr-body);color:var(--cr-muted-light)}
.cr-rstack dl>div.is-promo{position:relative}
.cr-promo-rowlink{position:absolute;inset:0;z-index:var(--cr-z-base)}
.cr-rstack dl>div.is-promo dt,.cr-rstack dl>div.is-promo dd{color:var(--cr-red)}
.cr-rstack dl>div.is-promo dt small{color:var(--cr-red)}
.cr-rates-grid{display:grid;gap:var(--cr-s6);margin-top:var(--cr-s7)}
.cr-panel{display:grid;gap:var(--cr-s2);align-content:start;border-top:3px solid var(--cr-ink);padding-top:var(--cr-s3)}
.cr-panel h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light);margin-bottom:var(--cr-s2)}
.cr-inc-grid{display:grid;gap:var(--cr-s5)}
.cr-inc-main,.cr-inc-side{display:grid;gap:var(--cr-s3);align-content:start}
.cr-incl h4{display:flex;gap:6px;align-items:baseline;font:800 var(--cr-t16)/1.25 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.01em}
.cr-incl h4 span{color:var(--cr-red)}
.cr-incl p{font-size:var(--cr-t14);line-height:1.6;color:var(--cr-muted-light)}
.cr-inc-opt{display:grid;gap:6px;padding:var(--cr-s2) 0 var(--cr-s2) var(--cr-s3);border-left:3px solid var(--cr-red)}
.cr-inc-minor{display:grid;gap:6px}
.cr-inc-item{display:grid;gap:var(--cr-s2);padding-top:var(--cr-s4);border-top:1px dashed var(--cr-line)}
.cr-inc-opt h5,.cr-inc-minor h5{font:800 var(--cr-t14)/1.3 var(--cr-display);color:var(--cr-on-light)}
.cr-incl .cr-inc-note{font-size:var(--cr-t12)}
.cr-incl ul{display:grid;gap:4px;padding-left:1.15em;list-style:disc}
.cr-incl ul li{font-size:var(--cr-t14);line-height:1.5;color:var(--cr-muted-light)}
@media (min-width:900px){
  .cr-inc-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--cr-s6);align-items:start}
  .cr-inc-side{padding-left:var(--cr-s6);border-left:1px solid var(--cr-line)}
}
.cr-excl{display:grid;gap:var(--cr-s3)}
.cr-excl li{position:relative;padding-left:1.2em;font-size:var(--cr-t14);line-height:1.6;color:var(--cr-muted-light)}
.cr-excl li::before{content:"–";position:absolute;left:0;top:0;color:var(--cr-red);font-weight:800}
.cr-excl b{color:var(--cr-on-light)}
@media (min-width:768px){.cr-rt-grid{display:grid}.cr-rstack{display:none}}
@media (min-width:1024px){
  .cr-rt-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* promo (dark band) */
.cr-promo{position:relative;overflow:hidden}
.cr-promo::before{content:"";position:absolute;inset:0;background:radial-gradient(700px 440px at 6% 0%,rgba(163,22,27,.42),transparent 68%);pointer-events:none}
.cr-promo::after{content:"";position:absolute;top:-70px;right:-60px;width:300px;height:300px;border:38px solid rgba(242,87,91,.14);transform:rotate(18deg);pointer-events:none}
.cr-promo .cr-wrap{position:relative;z-index:var(--cr-z-base)}
.cr-promo-grid{display:grid;gap:var(--cr-s6)}
.cr-promo-copy{display:grid;gap:var(--cr-s3);align-content:start;justify-items:start}
.cr-promo-badge{display:inline-flex;align-items:center;gap:8px;background:var(--cr-red);color:#fff;padding:10px 16px;font:900 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;--cr-cut:10px;clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-promo-badge svg{color:#fff}
.cr-promo-copy .cr-h2{max-width:20ch}
.cr-promo-perks{display:grid;gap:12px;margin-block:var(--cr-s1)}
.cr-promo-perks li{display:flex;align-items:center;gap:10px;font-weight:600;color:var(--cr-fg)}
.cr-promo-perks svg{color:var(--cr-accent);flex:none}
.cr-promo-prices{position:relative;background:var(--cr-cream);color:var(--cr-on-light);padding:var(--cr-s4);border-top:6px solid var(--cr-red);--cr-cut:22px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-promo-prices-head{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--cr-s3);padding-bottom:var(--cr-s3);border-bottom:3px solid var(--cr-ink)}
.cr-promo-prices-head b{display:block;font:900 var(--cr-t20)/1.1 var(--cr-display);letter-spacing:-.01em;color:var(--cr-on-light)}
.cr-promo-kicker{display:block;margin-top:2px;font:700 var(--cr-t12)/1.4 var(--cr-body);letter-spacing:.14em;text-transform:uppercase;color:var(--cr-muted-light)}
.cr-promo-tag{flex:none;background:var(--cr-red);color:#fff;padding:8px 12px;font:900 var(--cr-t12)/1 var(--cr-display);letter-spacing:.12em;text-transform:uppercase;transform:rotate(-3deg)}
.cr-promo-prices ul{display:grid}
.cr-promo-prices li{display:flex;align-items:center;justify-content:space-between;gap:var(--cr-s3);padding:var(--cr-s3) 0;border-bottom:1px solid var(--cr-line)}
.cr-promo-prices li:last-child{border-bottom:0}
.cr-promo-car{display:grid;gap:2px;min-width:0}
.cr-promo-car b{font:800 var(--cr-t16)/1.2 var(--cr-display);color:var(--cr-on-light);overflow-wrap:anywhere}
.cr-promo-car span{font-size:var(--cr-t12);color:var(--cr-muted-light)}
.cr-promo-price{display:grid;justify-items:end;gap:3px;flex:none;text-align:right}
.cr-promo-was{display:flex;align-items:center;gap:6px;font-size:var(--cr-t12);line-height:1.1;color:var(--cr-muted-light)}
.cr-promo-was s{text-decoration-color:var(--cr-red);text-decoration-thickness:1.5px}
.cr-promo-off{background:rgba(163,22,27,.1);color:var(--cr-red);padding:2px 6px;font:800 var(--cr-t12)/1.2 var(--cr-body)}
.cr-promo-now{display:flex;align-items:baseline;gap:4px;white-space:nowrap}
.cr-promo-now b{font:900 clamp(1.25rem,2.4vw,1.75rem)/1 var(--cr-display);color:var(--cr-red);font-variant-numeric:tabular-nums}
.cr-promo-now small{font:700 var(--cr-t12)/1 var(--cr-body);color:var(--cr-muted-light)}
.cr-promo-fine{margin-top:var(--cr-s3);font-size:var(--cr-t12);line-height:1.5;color:var(--cr-muted-light)}
@media (min-width:900px){
  .cr-promo-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:var(--cr-s7);align-items:center}
  .cr-promo-prices{padding:var(--cr-s5) var(--cr-s5) var(--cr-s4)}
}

/* requirements (dark band) */
.cr-req{display:grid;border-top:1px solid var(--cr-ln)}
.cr-req li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:var(--cr-s3);padding:var(--cr-s4) 0;border-bottom:1px solid var(--cr-ln)}
.cr-req-n{font:900 2.25rem/1 var(--cr-display);color:var(--cr-accent);font-variant-numeric:tabular-nums}
.cr-req h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-fg);margin-bottom:8px}
.cr-req-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px var(--cr-s3);margin-bottom:8px}
.cr-req-head h3{margin-bottom:0}
.cr-req p{font-size:var(--cr-t14);color:var(--cr-fg-2);max-width:56ch}
.cr-req-example{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0;background:none;color:var(--cr-fg-2);font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.04em;transition:color var(--cr-dur) var(--cr-ease)}
.cr-req-example svg{color:var(--cr-accent);transition:color var(--cr-dur) var(--cr-ease)}
.cr-req-example:hover{color:var(--cr-accent);text-decoration:underline;text-underline-offset:4px}
.cr-modal{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:var(--cr-s4);background:rgba(20,18,17,.86);overflow-y:auto;animation:cr-modal-in 200ms var(--cr-ease)}
.cr-modal-in{width:min(720px,100%);background:#fff;color:var(--cr-on-light);box-shadow:var(--cr-sh2);border-top:6px solid var(--cr-red);
  clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px);animation:cr-modal-pop 220ms var(--cr-ease)}
.cr-modal.is-closing{animation:cr-modal-out 180ms var(--cr-ease) forwards}
.cr-modal.is-closing .cr-modal-in{animation:cr-modal-pop-out 180ms var(--cr-ease) forwards}
@keyframes cr-modal-in{from{opacity:0}to{opacity:1}}
@keyframes cr-modal-out{from{opacity:1}to{opacity:0}}
@keyframes cr-modal-pop{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}
@keyframes cr-modal-pop-out{from{opacity:1;transform:none}to{opacity:0;transform:translateY(8px) scale(.98)}}
.cr-modal-head{display:flex;align-items:center;justify-content:space-between;gap:var(--cr-s3);padding:var(--cr-s4)}
.cr-modal-head h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light)}
.cr-modal-close{width:44px;height:44px;display:grid;place-items:center;flex:none;background:var(--cr-ink);color:#fff;border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-modal-close:hover{background:var(--cr-red);color:#fff}
.cr-modal-img{display:block;width:100%;max-height:70vh;object-fit:contain;background:var(--cr-cream)}
@media (min-width:900px){.cr-req{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:var(--cr-s8)}.cr-req li{grid-template-columns:88px minmax(0,1fr)}.cr-req-n{font-size:3rem}}

/* why choose us */
.cr-why{display:grid;gap:var(--cr-s6)}
.cr-statement{font:800 clamp(1.375rem,2.4vw,2rem)/1.25 var(--cr-display);letter-spacing:-.015em;color:var(--cr-on-light);max-width:26em;margin-block:var(--cr-s4)}
.cr-why-list li{display:grid;grid-template-columns:48px minmax(0,1fr);gap:var(--cr-s3);padding:var(--cr-s4) var(--cr-s3);border-bottom:1px solid var(--cr-line);background:var(--cr-white);color:var(--cr-on-light);transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-why-list li:first-child{border-top:3px solid var(--cr-ink)}
.cr-why-list li:hover{background:var(--cr-cream);color:var(--cr-on-light)}
.cr-why-ico{width:48px;height:48px;display:grid;place-items:center;background:var(--cr-ink);color:#fff;--cr-cut:10px;clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-why-list h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light);margin-bottom:4px}
.cr-why-list p{font-size:var(--cr-t14);color:var(--cr-muted-light)}
@media (min-width:1024px){.cr-why{grid-template-columns:minmax(0,5fr) minmax(0,7fr);column-gap:var(--cr-s8);align-items:start}}

/* how it works */
.cr-steps-wrap{position:relative}
.cr-steps{display:grid;gap:var(--cr-s5);position:relative;z-index:var(--cr-z-base)}
.cr-step{display:grid;grid-template-columns:56px minmax(0,1fr);gap:var(--cr-s3);align-items:start}
.cr-node{--cr-cut:14px;width:56px;height:56px;display:grid;place-items:center;background:var(--cr-ink);color:#fff;font:900 1.25rem/1 var(--cr-display);clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));font-variant-numeric:tabular-nums}
.cr-step h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light);margin-bottom:6px}
.cr-step p{font-size:var(--cr-t14);color:var(--cr-muted-light);max-width:34ch}
.cr-line-base,.cr-line-draw{position:absolute;left:27px;top:28px;bottom:28px;width:2px;background:var(--cr-line);z-index:0}
.cr-line-draw{background:var(--cr-red);transform-origin:top;transition:transform 1.2s var(--cr-ease)}
.cr-js .cr-line-draw{transform:scaleY(0)}
.cr-js .cr-line-draw.is-in{transform:scaleY(1)}
@media (min-width:900px){
  .cr-steps{grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--cr-s4)}
  .cr-step{grid-template-columns:minmax(0,1fr);gap:var(--cr-s3)}
  .cr-line-base,.cr-line-draw{left:28px;right:calc(25% - 28px);top:27px;bottom:auto;width:auto;height:2px}
  .cr-line-draw{transform-origin:left}
  .cr-js .cr-line-draw{transform:scaleX(0)}
  .cr-js .cr-line-draw.is-in{transform:scaleX(1)}
}

/* about (dark) */
.cr-about{display:grid;gap:var(--cr-s6)}
.cr-pq{font:800 clamp(1.5rem,3vw,2.5rem)/1.15 var(--cr-display);letter-spacing:-.02em;color:var(--cr-fg);margin:var(--cr-s4) 0}
.cr-pq::before{content:"\\201C";display:block;font:900 5rem/.6 var(--cr-display);color:var(--cr-accent);margin-bottom:var(--cr-s2)}
.cr-about p+p{margin-top:var(--cr-s3)}
.cr-about-text p{color:var(--cr-fg-2);max-width:62ch}
.cr-about-side{display:grid;gap:var(--cr-s4);align-content:start}
.cr-stats-wrap{grid-column:1/-1;margin-top:var(--cr-s2)}
.cr-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--cr-ln)}
.cr-stats>div{padding:var(--cr-s3);border-left:1px solid var(--cr-ln)}
.cr-stats>div:first-child{padding-left:0;border-left:0}
.cr-stats>div:last-child{padding-right:0}
.cr-stats b{display:block;font:900 clamp(1.75rem,4vw,3rem)/1 var(--cr-display);color:var(--cr-fg);font-variant-numeric:tabular-nums}
.cr-stats span{font-size:var(--cr-t14);color:var(--cr-fg-2)}
@media (max-width:599px){
  .cr-stats>div{padding:var(--cr-s2) 6px}
  .cr-stats>div:first-child{padding-left:0;border-left:0}
  .cr-stats span{font-size:.6875rem;line-height:1.3}
}
@media (min-width:1024px){.cr-about{grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:var(--cr-s8)}}

/* testimonials */
.cr-rev{display:grid;gap:var(--cr-s4)}
.cr-featured{display:grid;gap:var(--cr-s4);align-content:start;background:var(--cr-cream);color:var(--cr-on-light);padding:var(--cr-s5) var(--cr-s4);border-left:6px solid var(--cr-red)}
.cr-stars{display:flex;gap:4px;color:var(--cr-red)}
.cr-star-off{color:var(--cr-line)}
.cr-star-on path{fill:currentColor}
.cr-featured blockquote{font:800 clamp(1.25rem,2.4vw,1.875rem)/1.3 var(--cr-display);letter-spacing:-.01em;color:var(--cr-on-light)}
.cr-who{display:flex;gap:var(--cr-s3);align-items:center}
.cr-who b{display:block;color:var(--cr-on-light)}
.cr-who span{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-thumbs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2);align-content:start}
.cr-thumb{display:flex;gap:12px;align-items:center;text-align:left;padding:12px;min-height:64px;background:var(--cr-white);color:var(--cr-on-light);border:2px solid var(--cr-line);border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease),border-color var(--cr-dur) var(--cr-ease)}
.cr-thumb:hover{border-color:var(--cr-ink);background:var(--cr-cream);color:var(--cr-on-light)}
.cr-thumb[aria-pressed="true"]{background:var(--cr-ink);color:#fff;border-color:var(--cr-ink)}
.cr-thumb[aria-pressed="true"] .cr-avatar{background:var(--cr-red);color:#fff}
.cr-thumb span.cr-tn{display:block;font:700 var(--cr-t14)/1.25 var(--cr-body);color:inherit}
.cr-thumb span.cr-tc{display:none;font-size:var(--cr-t12);color:inherit;opacity:.85}
@media (min-width:768px){.cr-thumb span.cr-tc{display:block}}
@media (min-width:1024px){.cr-rev{grid-template-columns:minmax(0,8fr) minmax(0,4fr);column-gap:var(--cr-s5)}.cr-thumbs{grid-template-columns:1fr}.cr-featured{padding:var(--cr-s6)}}

/* past customers gallery */
.cr-past-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2);list-style:none}
.cr-past-card{--cr-cut:14px;position:relative;overflow:hidden;margin:0;height:100%;background:var(--cr-stage);
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-past-card img{display:block;width:100%;height:100%;aspect-ratio:4/5;object-fit:cover;object-position:center 30%;transition:transform 500ms var(--cr-ease)}
.cr-past-card:hover img{transform:scale(1.04)}
.cr-past-card .cr-ph{aspect-ratio:4/5;background:var(--cr-stage)}
.cr-past-card figcaption{position:absolute;left:0;right:0;bottom:0;padding:var(--cr-s6) var(--cr-s3) var(--cr-s3);background:linear-gradient(180deg,rgba(20,18,17,0),rgba(20,18,17,.88));color:#fff}
.cr-past-card figcaption b{display:block;font:800 var(--cr-t14)/1.2 var(--cr-display);color:#fff}
.cr-past-card figcaption span{display:block;font-size:var(--cr-t12);color:rgba(255,255,255,.82)}
@media (min-width:600px){.cr-past-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--cr-s3)}}
@media (min-width:1024px){.cr-past-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.cr-past-more{display:none;margin-top:var(--cr-s4)}
@media (max-width:599px){
  .cr-past-grid:not(.is-expanded) li:nth-child(n+5){display:none}
  .cr-past-more{display:inline-flex}
}

/* tiktok reels deck */
.cr-tiktok-deck{position:relative;isolation:isolate;margin-top:var(--cr-s5);background:transparent;color:var(--cr-on-light);padding-block:var(--cr-s4) var(--cr-s5);overflow:hidden;
  clip-path:polygon(26px 0,100% 0,100% calc(100% - 26px),calc(100% - 26px) 100%,0 100%,0 26px)}
.cr-tiktok-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--cr-s3);padding:var(--cr-s2) var(--cr-gut) 0}
.cr-tiktok-follow{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 var(--cr-s4);background:var(--cr-ink);color:#fff;--cr-cut:12px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease),transform var(--cr-dur) var(--cr-ease)}
.cr-tiktok-follow svg{flex:none}
.cr-tiktok-follow span{display:grid;gap:3px}
.cr-tiktok-follow b{font:800 var(--cr-t14)/1.1 var(--cr-body)}
.cr-tiktok-follow small{font:600 var(--cr-t12)/1.1 var(--cr-body);color:rgba(255,255,255,.7);transition:color var(--cr-dur) var(--cr-ease)}
.cr-tiktok-follow:hover{background:var(--cr-red);color:#fff;transform:translateY(-2px)}
.cr-tiktok-follow:hover small{color:rgba(255,255,255,.82)}
.cr-tiktok .cr-arrow{background:var(--cr-ink);color:#fff}
.cr-tiktok .cr-arrow:hover{background:var(--cr-red);color:#fff}
.cr-tiktok .cr-arrows{margin-left:auto}
.cr-tiktok-rail{display:flex;align-items:flex-start;gap:6px;list-style:none;margin:var(--cr-s3) 0 0;padding:var(--cr-s2) var(--cr-gut) var(--cr-s6);
  overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:var(--cr-gut);overscroll-behavior-x:contain;
  scrollbar-width:none;-ms-overflow-style:none}
.cr-tiktok-rail::-webkit-scrollbar{display:none}
.cr-reel{flex:0 0 min(46vw,200px);scroll-snap-align:start;display:block;
  transform:translateY(var(--cr-dy,0px));transition:transform 400ms var(--cr-ease)}
.cr-reel-frame{position:relative;aspect-ratio:9/16;background:transparent;border:1px solid rgba(20,18,17,.14);overflow:hidden;--cr-cut:14px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:border-color var(--cr-dur) var(--cr-ease)}
.cr-reel:hover .cr-reel-frame,.cr-reel:focus-within .cr-reel-frame{border-color:rgba(20,18,17,.45)}
.cr-reel-video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;background:transparent}
.cr-reel-play{position:absolute;inset:0;z-index:2;display:grid;place-items:center;width:100%;height:100%;
  background:linear-gradient(180deg,rgba(20,18,17,.08),rgba(20,18,17,.42));
  transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-reel-play span{width:44px;height:44px;display:grid;place-items:center;background:var(--cr-red);color:#fff;--cr-cut:12px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  box-shadow:0 12px 30px rgba(20,18,17,.28);
  transition:transform var(--cr-dur) var(--cr-ease),background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-reel-play svg{margin-left:3px}
.cr-reel-play:hover span{transform:scale(1.06);background:#fff;color:var(--cr-red)}

@media (min-width:900px){
  .cr-reel{flex-basis:216px}
  .cr-tiktok-rail{gap:8px;padding-block:var(--cr-s3) var(--cr-s6)}
}
.cr-tiktok-mobile-nav{display:none}
@media (max-width:599px){
  .cr-tiktok .cr-arrows{display:none}
  .cr-tiktok-mobile-nav{display:flex;justify-content:center;gap:var(--cr-s2);padding:0 var(--cr-gut) var(--cr-s3)}
}

/* FAQ grouped */
.cr-faq-group{display:grid;gap:var(--cr-s3);padding-block:var(--cr-s5);border-top:3px solid var(--cr-ink)}
.cr-faq-group h3{font:900 var(--cr-t28)/1 var(--cr-display);color:var(--cr-on-light)}
.cr-faq-group h3 small{display:block;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-red);margin-bottom:8px}
.cr-acc-item{border-bottom:1px solid var(--cr-line)}
.cr-acc-btn{width:100%;display:flex;justify-content:space-between;align-items:center;gap:var(--cr-s3);min-height:64px;padding:var(--cr-s3) var(--cr-s2);text-align:left;font:700 var(--cr-t16)/1.35 var(--cr-body);background:transparent;color:var(--cr-on-light);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-acc-btn:hover{background:var(--cr-stage);color:var(--cr-on-light)}
.cr-acc-btn[aria-expanded="true"]{background:var(--cr-ink);color:#fff}
.cr-acc-btn svg{flex:none;transition:transform var(--cr-dur) var(--cr-ease)}
.cr-acc-btn[aria-expanded="true"] svg{transform:rotate(45deg)}
.cr-acc-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--cr-dur) var(--cr-ease)}
.cr-acc-panel.is-open{grid-template-rows:1fr}
.cr-acc-panel>div{overflow:hidden;min-height:0}
.cr-acc-panel p{padding:var(--cr-s3) var(--cr-s2) var(--cr-s4);color:var(--cr-muted-light);max-width:64ch}
@media (min-width:900px){.cr-faq-group{grid-template-columns:minmax(0,4fr) minmax(0,8fr);column-gap:var(--cr-s6)}}

/* contact */
.cr-cpanel{display:grid;background:var(--cr-ink);color:var(--cr-on-dark);color-scheme:dark;--cr-fg:var(--cr-on-dark);--cr-fg-2:var(--cr-muted-dark);--cr-accent:var(--cr-highlight-dark);--cr-ln:var(--cr-line-dark)}
.cr-cinfo{display:grid;gap:var(--cr-s4);align-content:start;padding:var(--cr-s5) var(--cr-s4);background:var(--cr-ink-2);color:var(--cr-on-dark)}
.cr-fbcard{position:relative;display:grid;gap:var(--cr-s3);padding:var(--cr-s5) var(--cr-s4) var(--cr-s4);background:#fff;color:var(--cr-ink);--cr-cut:18px;overflow:hidden;box-shadow:var(--cr-sh1);
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:transform var(--cr-dur) var(--cr-ease),box-shadow var(--cr-dur) var(--cr-ease)}
.cr-fbcard::before{content:"";position:absolute;inset:0 auto 0 0;width:6px;background:var(--cr-red)}
.cr-fbcard:hover{transform:translateY(-4px);box-shadow:var(--cr-sh2)}
.cr-fbcard-head{display:flex;align-items:center;gap:12px}
.cr-fbcard-head b{flex:1;min-width:0;font:900 clamp(1.1875rem,2.2vw,2rem)/1.05 var(--cr-display);letter-spacing:-.02em;color:var(--cr-ink);white-space:nowrap}
.cr-fbcard-ico{width:48px;height:48px;display:grid;place-items:center;flex:none;background:var(--cr-ink);color:#fff;--cr-cut:12px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut))}
.cr-fbcard-badge{display:inline-flex;align-items:center;justify-self:start;gap:7px;padding:7px 10px;background:var(--cr-cream);color:var(--cr-ink);font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.04em;border-radius:var(--cr-r-sm)}
.cr-fbcard-badge i{width:7px;height:7px;border-radius:50%;background:#1E8A4C;animation:cr-pulse 2.4s var(--cr-ease) infinite}
.cr-fbcard-sub{display:block;font-size:var(--cr-t14);line-height:1.5;color:var(--cr-muted-light);max-width:44ch}
.cr-fbcard-cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 var(--cr-s4);background:var(--cr-ink);color:#fff;font:700 .9375rem/1.1 var(--cr-body);--cr-cut:12px;
  clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));
  transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-fbcard-cta svg{flex:none;transition:transform var(--cr-dur) var(--cr-ease)}
.cr-fbcard:hover .cr-fbcard-cta{background:var(--cr-red)}
.cr-fbcard:hover .cr-fbcard-cta svg{transform:translateX(3px)}
.cr-fbcard:focus-visible{clip-path:none}
@media (max-width:599px){.cr-fbcard{padding-left:var(--cr-s3);padding-right:var(--cr-s3)}.cr-fbcard-head b{font-size:1.1875rem}}
.cr-cinfo h3,.cr-cform h3{font:800 var(--cr-t28)/1.1 var(--cr-display);color:var(--cr-on-dark)}
.cr-clist{display:grid;gap:var(--cr-s3)}
.cr-clist li{display:flex;gap:12px;align-items:flex-start;color:var(--cr-on-dark);font-size:var(--cr-t14)}
.cr-clist svg{color:var(--cr-red-lite);flex:none;margin-top:2px}
.cr-clist a{color:var(--cr-on-dark);text-decoration:underline;text-decoration-color:var(--cr-red-lite);text-underline-offset:4px}
.cr-clist a:hover{color:var(--cr-red-lite)}
.cr-socials{display:flex;gap:var(--cr-s2)}
.cr-social{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;background:#fff;color:var(--cr-ink);border-radius:var(--cr-r-sm);transition:background-color var(--cr-dur) var(--cr-ease),color var(--cr-dur) var(--cr-ease)}
.cr-social:hover{background:var(--cr-red);color:#fff}
.cr-cform{display:grid;gap:var(--cr-s4);padding:var(--cr-s5) var(--cr-s4);align-content:start}
.cr-cform>p{color:var(--cr-muted-dark);font-size:var(--cr-t14)}
.cr-fields{display:grid;gap:var(--cr-s3)}
.cr-field-wrap label{display:block;margin-bottom:8px;font:700 var(--cr-t14)/1.2 var(--cr-body);color:var(--cr-on-dark)}
.cr-field{width:100%;min-height:48px;padding:12px 14px;background:#2A2524;color:#fff;border:1px solid #8F8581;border-radius:var(--cr-r-sm);font:400 var(--cr-t16)/1.4 var(--cr-body);transition:border-color var(--cr-dur) var(--cr-ease)}
.cr-field::placeholder{color:#B9AEA9;opacity:1}
.cr-field:hover{border-color:#fff}
.cr-field:focus-visible{outline:3px solid #fff;outline-offset:2px;border-color:#fff}
.cr-field option{background:#2A2524;color:#fff}
textarea.cr-field{min-height:128px;resize:vertical}
.cr-cform .cr-btn:focus-visible{outline-color:#fff}
.cr-map-wrap{margin-top:var(--cr-s5)}
.cr-map{position:relative;isolation:isolate;z-index:var(--cr-z-base);height:360px;width:100%;border:1px solid var(--cr-line);border-radius:var(--cr-r-md);box-shadow:var(--cr-sh1);overflow:hidden;background:var(--cr-stage)}
.cr-map .leaflet-tile-pane{filter:grayscale(.55) sepia(.18) contrast(1.02)}
.cr-pin{background:transparent;border:0}
.cr-pin svg{filter:drop-shadow(0 3px 4px rgba(20,18,17,.35))}
@media (min-width:900px){.cr-cpanel{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}.cr-cinfo,.cr-cform{padding:var(--cr-s6)}.cr-fields{grid-template-columns:repeat(2,minmax(0,1fr))}.cr-fields .cr-full{grid-column:1/-1}.cr-map{height:440px}}

/* footer */
.cr-footer{background:var(--cr-ink);color:var(--cr-on-dark);--cr-fg:var(--cr-on-dark);--cr-fg-2:var(--cr-muted-dark);padding-block:var(--cr-s7) var(--cr-s4)}
.cr-foot-grid{display:grid;gap:var(--cr-s6);padding-bottom:var(--cr-s6);border-bottom:1px solid var(--cr-line-dark)}
.cr-plate{display:inline-block;background:#fff;padding:6px 14px;margin-bottom:var(--cr-s3)}
.cr-plate .cr-logo{width:150px}
.cr-foot-left p{color:var(--cr-muted-dark);font-size:var(--cr-t14);max-width:44ch;margin-bottom:var(--cr-s3)}
.cr-foot-left .cr-clist{margin-bottom:var(--cr-s4)}
.cr-foot-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s5)}
.cr-foot-links h4{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.16em;text-transform:uppercase;color:var(--cr-red-lite);margin-bottom:var(--cr-s3)}
.cr-foot-links a{display:flex;align-items:center;min-height:44px;color:var(--cr-on-dark);font-size:var(--cr-t14);transition:color var(--cr-dur) var(--cr-ease)}
.cr-foot-links a:hover{color:var(--cr-red-lite)}
.cr-copy{padding-top:var(--cr-s4);font-size:var(--cr-t12);color:var(--cr-muted-dark);display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--cr-s2)}
@media (min-width:900px){.cr-foot-grid{grid-template-columns:minmax(0,6fr) minmax(0,5fr);column-gap:var(--cr-s8)}}

/* reduced motion */
@media (prefers-reduced-motion:reduce){
  .cr-root *,.cr-root *::before,.cr-root *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .cr-js .cr-reveal,.cr-js .cr-hero .cr-hero-stage,.cr-js .cr-hero .cr-fade{opacity:1;transform:none}
  .cr-hero-card{transform:none}
  .cr-js .cr-line-draw{transform:none}
  .cr-card:hover,.cr-card:hover .cr-fstage .cr-carimg{transform:none}
  .cr-past-card:hover img{transform:none}
  .cr-root .cr-loader{transition:opacity 200ms linear!important}
  .cr-root .cr-loader-bar span{transform:none}
}
`;

// ===== DATA =====
type Group = "Economy" | "Family" | "Group & Cargo";
interface Car {
  id: string;
  name: string;
  brand: string;
  year: number;
  category: string;
  group: Group;
  seats: number;
  transmission: string;
  fuel: string;
  engine: string;
  mileage: string;
  rate: number;
  desc: string;
  bestFor: string;
  perks: string[];

  pricing: {
    longTerm: { days: string[]; rates: number[] };
  };
}

const CARS: Car[] = [
  {
    id: "car-1",
    name: "Nissan Sylphy",
    brand: "Nissan",
    year: 2019,
    category: "Sedan",
    group: "Economy",
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "1.6L",
    mileage: "Unlimited mileage within declared destinations",
    rate: 1095,
    desc: "A spacious and comfortable sedan with a smooth ride, perfect for family trips, business travel, and everyday driving.",
    bestFor: "Families, business travelers, and long-distance trips",
    perks: [
      "5-seater capacity",
      "Unlimited mileage within declared destinations",
      "Comfortable sedan interior",
      "Automatic transmission",
    ],
    pricing: {
      longTerm: {
        days: ["7 days", "10 days", "15 days", "30 days", "Promo"],
        rates: [1795, 1695, 1595, 1495, 1350],
      },
    },
  },
  {
    id: "car-2",
    name: "Honda City RS",
    brand: "Honda",
    year: 2025,
    category: "Sedan",
    group: "Economy",
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "1.5L",
    mileage: "Unlimited mileage within declared destinations",
    rate: 1195,
    desc: "A modern and stylish sedan offering a comfortable driving experience, excellent for city drives, business trips, and weekend getaways.",
    bestFor: "Couples, business travelers, and city driving",
    perks: [
      "5-seater capacity",
      "Unlimited mileage within declared destinations",
      "Sporty RS styling",
      "Modern and comfortable interior",
    ],
    pricing: {
      longTerm: {
        days: ["7 days", "10 days", "15 days", "30 days", "Promo"],
        rates: [2195, 2095, 1995, 1895, 1650],
      },
    },
  },
  {
    id: "car-3",
    name: "Mitsubishi Mirage GLS",
    brand: "Mitsubishi",
    year: 2024,
    category: "Hatchback",
    group: "Economy",
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    engine: "1.2L",
    mileage: "Unlimited mileage within declared destinations",
    rate: 1195,
    desc: "A compact and fuel-efficient hatchback that's easy to maneuver and park, ideal for everyday errands and budget-friendly trips.",
    bestFor: "Solo travelers, couples, and budget-conscious renters",
    perks: [
      "5-seater capacity",
      "Unlimited mileage within declared destinations",
      "Compact and easy to park",
      "Fuel-efficient gasoline engine",
    ],
    pricing: {
      longTerm: {
        days: ["7 days", "10 days", "15 days", "30 days", "Promo"],
        rates: [1995, 1895, 1795, 1695, 1550],
      },
    },
  },
  { id: "car-4", name: "Mitsubishi Mirage G4", brand: "Mitsubishi", year: 2026, category: "Sedan", group: "Economy", seats: 5, transmission: "Automatic", fuel: "Gasoline", engine: "1.2L", mileage: "Unlimited mileage within declared destinations", rate: 1195, desc: "A compact and fuel-efficient sedan, ideal for everyday errands, city driving, and comfortable budget-friendly trips.", bestFor: "Couples, small families, and city driving", perks: ["5-seater capacity", "Unlimited mileage within declared destinations", "Fuel-efficient 1.2L engine", "Compact and comfortable sedan"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [1995, 1895, 1795, 1695, 1550] } } },
  { id: "car-5", name: "Mitsubishi Destinator GLX", brand: "Mitsubishi", year: 2026, category: "SUV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L Turbocharged", mileage: "Unlimited mileage within declared destinations", rate: 2495, desc: "A spacious 7-seater SUV with a turbocharged engine, designed for comfortable family adventures and long-distance road trips.", bestFor: "Families, group travel, and provincial road trips", perks: ["7-seater capacity", "1.5L turbocharged gasoline engine", "Unlimited mileage within declared destinations", "Spacious SUV interior"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2995, 2895, 2695, 2495, 2150] } } },
  { id: "car-6", name: "Toyota Innova XE", brand: "Toyota", year: 2026, category: "MPV", group: "Family", seats: 8, transmission: "Automatic", fuel: "Diesel", engine: "2.8L", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A spacious and dependable family MPV with seating for eight passengers, perfect for family vacations and group transportation.", bestFor: "Large families, group trips, and airport transfers", perks: ["8-seater capacity", "2.8L diesel engine", "Unlimited mileage within declared destinations", "Spacious passenger cabin"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1950] } } },
  { id: "car-7", name: "Toyota Innova XE Red", brand: "Toyota", year: 2024, category: "MPV", group: "Family", seats: 8, transmission: "Automatic", fuel: "Diesel", engine: "2.8L", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A versatile 8-seater family MPV with a distinctive red exterior, offering generous passenger space for comfortable group journeys.", bestFor: "Large families and group transportation", perks: ["8-seater capacity", "2.8L diesel engine", "Unlimited mileage within declared destinations", "Distinctive red exterior"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1950] } } },
  { id: "car-8", name: "Mitsubishi Xpander GLS", brand: "Mitsubishi", year: 2026, category: "MPV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L MIVEC", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A practical and spacious 7-seater MPV with a comfortable interior, perfect for family outings and weekend adventures.", bestFor: "Families and group road trips", perks: ["7-seater capacity", "1.5L MIVEC gasoline engine", "Unlimited mileage within declared destinations", "Spacious and versatile interior"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1850] } } },
  { id: "car-9", name: "Mitsubishi Xpander GLS Gray", brand: "Mitsubishi", year: 2026, category: "MPV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L MIVEC", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A stylish gray 7-seater MPV offering generous cabin space and comfortable driving for family trips and group travel.", bestFor: "Families and group road trips", perks: ["7-seater capacity", "1.5L MIVEC gasoline engine", "Unlimited mileage within declared destinations", "Gray exterior finish"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1850] } } },
  { id: "car-10", name: "Mitsubishi Xpander GLS White", brand: "Mitsubishi", year: 2026, category: "MPV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", engine: "1.5L MIVEC", mileage: "Unlimited mileage within declared destinations", rate: 2095, desc: "A clean and modern white 7-seater MPV, providing a comfortable and spacious ride for families and group adventures.", bestFor: "Families and group road trips", perks: ["7-seater capacity", "1.5L MIVEC gasoline engine", "Unlimited mileage within declared destinations", "White exterior finish"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2395, 2195, 1850] } } },
  { id: "car-11", name: "Nissan Navara", brand: "Nissan", year: 2020, category: "Pickup", group: "Group & Cargo", seats: 5, transmission: "Automatic", fuel: "Diesel", engine: "2.5L", mileage: "Unlimited mileage within declared destinations", rate: 1795, desc: "A capable double-cab pickup built for versatility, provincial travel, outdoor adventures, and transporting bulky cargo.", bestFor: "Outdoor trips, provincial travel, and cargo", perks: ["5-seater double cab", "2.5L diesel engine", "Unlimited mileage within declared destinations", "Open cargo bed"], pricing: { longTerm: { days: ["7 days", "10 days", "15 days", "30 days", "Promo"], rates: [2695, 2595, 2495, 2295, 2150] } } },
];
const FILTERS: string[] = ["All", ...Array.from(new Set(CARS.map((c) => c.group)))];

const peso = (n: number): string => `₱${n.toLocaleString("en-US")}`;
// Minimum rental is 7 days, so cards and headers show the 7-day per-day rate.
const dailyRate = (car: Car): number => car.pricing.longTerm.rates[0];
// Cards show the per-day range: 30-day rate (lowest) up to the 7-day rate (highest).
const rateRange = (car: Car): string => {
  const rates = car.pricing.longTerm.rates;
  return `${peso(rates[rates.length - 1])} – ${peso(rates[0])}`;
};

interface Item { icon: IconName; title: string; text: string }
interface InclusionOption { title: string; note?: string; bullets: string[] }
interface Inclusion { num: number; title: string; intro: string; options?: InclusionOption[]; minor?: { title: string; text: string } }
const INCLUSIONS: Inclusion[] = [
  {
    num: 1,
    title: "Comprehensive Insurance",
    intro: "All our rental units are covered by comprehensive insurance. However, we also offer two options for handling major damages:",
    options: [
      {
        title: "Option 1 – Insurance Claim",
        note: "Applicable to total loss, severe damage, or major accidents.",
        bullets: [
          "Parts and labor are covered by insurance.",
          "The renter must provide a police report and a photocopy of the driver’s license.",
          "The applicable insurance participation fee must be settled.",
          "Any downtime or loss of income charges will be billed separately.",
        ],
      },
      {
        title: "Option 2 – Direct Shop Repair",
        note: "Alternatively, renters may opt for direct shop repairs, even in cases involving total loss, severe damage, or major accidents.",
        bullets: [
          "Only the actual cost of parts and labor will be charged.",
          "No additional downtime or loss of income charges will apply.",
        ],
      },
    ],
    minor: {
      title: "Minor Damages",
      text: "For minor scratches, dents, paint chips, and other minor damages, only the repainting cost per affected panel will be charged. No additional downtime or loss of income charges will apply.",
    },
  },
  {
    num: 2,
    title: "Roadside Assistance",
    intro: "Roadside assistance is included for added convenience and peace of mind throughout your rental period.",
  },
  {
    num: 3,
    title: "Unlimited Mileage Within Luzon",
    intro: "Enjoy unlimited mileage anywhere within Luzon. Travel freely without mileage restrictions, except for destinations requiring sea or ferry crossings.",
  },
];
const EXCLUSIONS: { title: string; text: string }[] = [
  { title: "Toll Fees and Fuel", text: "Toll fees and fuel expenses are not included in the rental rate and shall be shouldered by the renter." },
  { title: "Fuel Policy", text: "The vehicle will be delivered with a full tank of fuel. Please ensure that the vehicle is returned with the same full tank level upon completion of the rental period." },
  { title: "RFID Balance", text: "The vehicle’s RFID account will be preloaded with ₱2,000. Any amount utilized during the rental period will be settled by the renter upon return of the vehicle." },
  { title: "Airport Transfers and Services", text: "We don’t offer airport transfers or airport services. We only offer self-drive car rentals." },
];

interface Requirement { title: string; text: string; example: ImgEntry }
const REQUIREMENTS: Requirement[] = [
  {
    title: "Driver's License",
    text: "International and foreign driver's licenses are also accepted. They are valid for driving in the Philippines for up to 90 days from the date of arrival, provided the license is valid and appropriate for the vehicle being driven.",
    example: { label: "Example driver's license", url: "/centralAuto/redDriverLicence.jpg" },
  },
  {
    title: "Additional Primary ID & Passport",
    text: "Present a second government-issued ID with your photo and current residential address, such as a passport, UMID, PhilHealth ID, or postal ID. The address on this ID should match the address you give us. We verify and securely copy both IDs at the office.",
    example: { label: "Example primary ID and passport", url: "/centralAuto/redPriamryId.jpg" },
  },
  {
    title: "Latest Proof of Billing",
    text: "Bring one recent proof of billing — a utility bill, bank statement, or credit card statement issued within the last three months. The name and address on it must match your primary ID. This helps us confirm your residence and complete the rental verification.",
    example: { label: "Example proof of billing", url: "/centralAuto/redProofOfBilling.jpg" },
  },
  {
    title: "Flight Ticket & Reservation Fee",
    text: "For airport pickups and out-of-town bookings, send us your flight ticket or itinerary so we can schedule the handover. A reservation fee of ₱500 per day is required to hold the unit and is deductible from your total rental cost when you confirm.",
    example: { label: "Example flight ticket", url: "/centralAuto/reqFlightTicket.jpg" },
  },
];

const WHY: Item[] = [
  { icon: "wrench", title: "Brand new & well-maintained units", text: "Every unit is new or recently refreshed, serviced, and inspected before each handover." },
  { icon: "key", title: "Fast and easy rental process", text: "Send an inquiry, confirm with the office, and pick up. Paperwork takes about 15 minutes." },
  { icon: "calendar", title: "Daily, weekly, and monthly rent available", text: "Rent for a day, a week, or a month, with lower rates on longer bookings." },
  { icon: "pin", title: "Car pick-up and drop-off service to your location", text: "We can bring the car to your home, hotel, or office and collect it when you are done." },
  { icon: "phone", title: "Customer support", text: "Call or message the office during your rental and get a real person, not a script." },
];

const STEPS: { title: string; text: string }[] = [
  { title: "Choose your car", text: "Browse the fleet and pick the car that fits your group, luggage, and route." },
  { title: "Send us an inquiry", text: "Tell us your dates, pickup time, and whether you want a driver. Use the form below." },
  { title: "Confirm with the office", text: "We reply with the final rate, requirements, and deposit details for your rental." },
  { title: "Pick up your car", text: "Bring your license and ID, walk around the car with us, and drive off." },
];

const STATS: { to: number; label: string; suffix?: string; decimals?: number }[] = [
  { to: CARS.length, label: "Cars in the fleet" },
  { to: 300, label: "Happy renters", suffix: "+" },
  { to: 4, label: "Years operating" },
  { to: 4.9, label: "Average rating", decimals: 1 },
];

interface Review { name: string; car: string; length: string; stars: number; text: string; photo: ImgEntry }
const REVIEWS: Review[] = [
  { name: "Marites D.", car: "Compact SUV", length: "5 days", stars: 5, text: "We picked up on a Friday morning and the SUV was spotless. Five days around Tagaytay and Batangas with the kids and not one problem. Return took ten minutes.", photo: SITE_IMAGES.testimonial1 },
  { name: "Daniel R.", car: "City Sedan", length: "3 days", stars: 5, text: "I rent for client meetings in Makati and Alabang. Central Auto sends the exact rate up front, and the car is always clean and on time.", photo: SITE_IMAGES.testimonial2 },
  { name: "Jopay S.", car: "Passenger Van", length: "2 days", stars: 5, text: "Twelve of us went to Batangas for a barkada weekend. The van had strong aircon, the staff explained the fuel policy clearly, and the deposit came back in two days.", photo: SITE_IMAGES.testimonial3 },
  { name: "Liza M.", car: "7-Seater MPV", length: "1 week", stars: 4, text: "Our visiting relatives needed a big car for a full week. The MPV was comfortable and the child seat was already installed when we arrived.", photo: SITE_IMAGES.testimonial4 },
];

// ===== PAST CUSTOMERS =====
// Gallery of customers with the car they rented. Change a url to swap the photo,
// or the car text to match the car in the picture.
const PAST_CUSTOMERS: { car: string; photo: ImgEntry }[] = [
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 1", url: "/centralAuto/proof1.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 2", url: "/centralAuto/proof2.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 3", url: "/centralAuto/proof3.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 4", url: "/centralAuto/proof4.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 5", url: "/centralAuto/proof5.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 6", url: "/centralAuto/proof6.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 7", url: "/centralAuto/proof7.jpg" } },
  { car: "Central Auto unit", photo: { label: "PAST CUSTOMER 8", url: "/centralAuto/proof8.jpg" } },
];

// ===== TIKTOK =====
// Short clips from the Central Auto TikTok page. The mp4 files live in
// public/centralAuto/tiktok so the videos play inside the page instead of
// redirecting visitors to TikTok.
const REEL_DROP = [40, 0];

const TIKTOKS: { id: string; caption: string; video: string; poster: string }[] = [
  { id: "7560608741960273160", caption: "Xpander GLS, kaka-unwrap lang — what if ikaw na ang mag-break in?", video: "/centralAuto/tiktok/reel-01.mp4", poster: "/centralAuto/tiktok/reel-01.jpg" },
  { id: "7549635940491250964", caption: "Now accepting advance bookings for Midnight.", video: "/centralAuto/tiktok/reel-02.mp4", poster: "/centralAuto/tiktok/reel-02.jpg" },
  { id: "7605891096119446792", caption: "Worry-free drives, every time — our cars are in top condition.", video: "/centralAuto/tiktok/reel-03.mp4", poster: "/centralAuto/tiktok/reel-03.jpg" },
  { id: "7605512301277465863", caption: "Free delivery and pick-up for long-term rentals.", video: "/centralAuto/tiktok/reel-04.mp4", poster: "/centralAuto/tiktok/reel-04.jpg" },
  { id: "7605447563000499463", caption: "A reservation fee secures your unit and your date.", video: "/centralAuto/tiktok/reel-05.mp4", poster: "/centralAuto/tiktok/reel-05.jpg" },
  { id: "7604285373753216264", caption: "Few slots left for February, March, April, and May.", video: "/centralAuto/tiktok/reel-06.mp4", poster: "/centralAuto/tiktok/reel-06.jpg" },
  { id: "7603963188735970580", caption: "How to book your ride with CentralAuto.", video: "/centralAuto/tiktok/reel-07.mp4", poster: "/centralAuto/tiktok/reel-07.jpg" },
  { id: "7603633994374139157", caption: "More clips from the Central Auto fleet.", video: "/centralAuto/tiktok/reel-08.mp4", poster: "/centralAuto/tiktok/reel-08.jpg" },
  { id: "7602091613061500178", caption: "7–8 seaters with room for the whole family.", video: "/centralAuto/tiktok/reel-09.mp4", poster: "/centralAuto/tiktok/reel-09.jpg" },
];
const TIKTOK_PROFILE = "https://www.tiktok.com/@centralautocarrental";

interface Faq { q: string; a: string }
const FAQ_GROUPS: { topic: string; label: string; items: Faq[] }[] = [
  { topic: "Before the rental", label: "Before", items: [
    { q: "Can tourists rent a car?", a: "Yes. Foreign guests need a passport, their home-country license, and an International Driving Permit. The same deposit and payment rules apply." },
    { q: "Can I rent with a driver?", a: "Yes. Driver service is PHP 1,500 per day for 8 hours, with overtime charged hourly. Fuel, tolls, and driver meals are for the renter." },
    { q: "How much is the deposit?", a: "PHP 5,000 for Economy, PHP 8,000 for Family, and PHP 10,000 for Group & Cargo cars. It is collected at pickup." },
  ] },
  { topic: "During the rental", label: "During", items: [
    { q: "What if the car breaks down or I have an accident?", a: "Stay safe, then call the office number on your rental sheet. We arrange roadside help or a replacement where possible. Do not authorize repairs without calling us first." },
    { q: "Can I take the car on a ferry or out of the province?", a: "Provincial trips are allowed. Ferry crossings and island trips need approval from the office beforehand, so tell us your route when you send your inquiry." },
    { q: "Is there a mileage limit?", a: "No. Self-drive rentals include unlimited mileage anywhere within Luzon. Destinations requiring sea or ferry crossings are excluded." },
  ] },
  { topic: "After the rental", label: "After", items: [
    { q: "What happens if I return the car late?", a: "There is a 1-hour grace period. After that it is PHP 300 per hour for up to 5 hours, then an extra rental day applies. Call us early if your plans change." },
    { q: "How do I get my deposit back?", a: "We inspect the car with you at return. If there is no damage, fines, or fuel shortfall, the deposit is refunded within 3 working days to your chosen method." },
  ] },
];

const CONTACT = {
  address: "Blk 30 Lot 7 Ph7A, Grand Royale Subdivision Rd, Malolos, Bulacan",
  phone: "0935 627 9748",
  tel: "+639356279748",
  whatsapp: "+63 935 627 9748",
  whatsappHref: "https://wa.me/639356279748",
  email: "centralautocarrentals@gmail.com",
  hours: "Daily, 8:00 AM to 8:00 PM",
};
const SOCIAL = {
  facebook: "https://www.facebook.com/share/1E66nrKd47/",
  instagram: "https://www.instagram.com/cntrlauto?gwpx=MW90MHJlc3VscTRpbg==",
  tiktok: "https://www.tiktok.com/@centralautocarrental",
};
const NAV_LINKS: { id: string; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "cars", label: "Our Cars" },
  { id: "rates", label: "Rates & Requirements" },
  { id: "how", label: "How It Works" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];
const TRUST: { icon: IconName; title: string; sub: string }[] = [
  { icon: "globe", title: "Trusted by OFWs & Balikbayan", sub: "Booked from abroad, ready at pickup" },
  { icon: "certificate", title: "DTI-Registered", sub: "A legitimate, registered business" },
  { icon: "car", title: "Brand new units", sub: "Fresh cars, serviced and inspected" },
  { icon: "calendar", title: "Daily/Weekly/Long-Term Rent", sub: "From a single day to a full month" },
];
const PROMO_RATES: { name: string; seats: string; price: number; regular: number; note?: string }[] = [
  { name: "Nissan Sylphy", seats: "5-seater", price: 1350, regular: 1795, note: "Manual" },
  { name: "Mitsubishi Mirage", seats: "5-seater", price: 1550, regular: 1995 },
  { name: "Honda City RS", seats: "5-seater", price: 1650, regular: 2195 },
  { name: "Mitsubishi Xpander", seats: "7–8 seater", price: 1850, regular: 2695 },
  { name: "Toyota Innova", seats: "8-seater", price: 1950, regular: 2695 },
  { name: "Mitsubishi Destinator SUV", seats: "8-seater", price: 2150, regular: 2995 },
  { name: "Nissan Navara Pick Up", seats: "5-seater", price: 2150, regular: 2695 },
];

// ===== HOOKS =====
function useInView<T extends HTMLElement>(threshold = 0.15) {
  const [el, setEl] = useState<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el, threshold]);
  return [setEl, seen] as const;
}

// ===== ICONS =====
const ICONS = {
  car: <><path d="M3 15l1.6-4.6A2 2 0 0 1 6.5 9h11a2 2 0 0 1 1.9 1.4L21 15v3a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1h-11v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><circle cx="7.5" cy="13" r=".6" /><circle cx="16.5" cy="13" r=".6" /></>,
  wheel: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2" /><path d="M12 3v7M4 15.5l6.2-2M20 15.5l-6.2-2" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></>,
  fuel: <><path d="M4 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M3 20h12M14 9h2.5A1.5 1.5 0 0 1 18 10.5V16a1.5 1.5 0 0 0 3 0V8l-3-3" /><path d="M7 7h4" /></>,
  license: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.6-1.6 1.7-2.2 3-2.2s2.4.6 3 2.2M14 10h4M14 13h3" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  pin: <><path d="M12 21s7-5.6 7-11a7 7 0 0 0-14 0c0 5.4 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  wrench: <path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.7-8.7z" />,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3.2 3.6 3.2 14.4 0 18M12 3c-3.2 3.6-3.2 14.4 0 18" /></>,
  certificate: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 14l2 2 4-4" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  seat: <path d="M8 4v7a2 2 0 0 0 2 2h6l2 6M8 13l-2 7M10 20h6" />,
  luggage: <><rect x="5" y="7" width="14" height="13" rx="2" /><path d="M9 7V4h6v3M9 11v5M15 11v5" /></>,
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.9z" />,
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z" />,
  whatsapp: <><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.4a8.5 8.5 0 1 1 15.6-4.5z" /><path d="M8.9 8.3c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.5c-.1.2-.2.3 0 .6.3.6.8 1.1 1.3 1.5.5.4 1 .6 1.3.7.2.1.4 0 .5-.1l.5-.6c.2-.2.4-.2.5-.1l1.6.7c.2.1.3.2.3.4 0 .2 0 .9-.3 1.3-.3.4-.9.8-1.5.8-1.2.1-3-.7-4.4-2-1.4-1.3-2.2-3.1-2.1-4.2 0-.5.2-.9.4-1.1z" /></>,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17" cy="7" r=".6" /></>,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  eye: <><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  tiktok: <path d="M15.9 3c.3 2 1.5 3.5 3.4 3.8v2.7a7.4 7.4 0 0 1-3.4-.9v6.1a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.8a2.9 2.9 0 1 0 2 2.7V3z" />,
  play: <path d="M8 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
};
type IconName = keyof typeof ICONS;

function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      {ICONS[name]}
    </svg>
  );
}

// ===== SMALL HELPERS =====
function goTo(e: ReactMouseEvent<HTMLElement>, id: string, after?: () => void) {
  e.preventDefault();
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  after?.();
}

function A({ id, className, children, onGo, label }: { id: string; className?: string; children: ReactNode; onGo?: () => void; label?: string }) {
  return (
    <a href={`#${id}`} className={className} aria-label={label} onClick={(e) => goTo(e, id, onGo)}>
      {children}
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.1);
  return (
    <div ref={ref} className={`cr-reveal${seen ? " is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4);
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / 1400, 1);
      setVal(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref} className="cr-num">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function Logo({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  if (bad || !LOGO.url) {
    return (
      <span className={`cr-logo-fallback ${className}`}>
        Central<b>Auto</b>
      </span>
    );
  }
  return (
    <span className={`cr-logo ${className}`}>
      <img src={LOGO.url} alt="Central Auto logo" width={750} height={750} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setBad(true)} />
    </span>
  );
}

function HeroPhoto({ alt }: { alt: string }) {
  const [bad, setBad] = useState(false);
  if (bad || !HERO_IMAGE.url) {
    return (
      <div className="cr-ph" role="img" aria-label={HERO_IMAGE.label}>
        <Icon name="car" size={36} />
        <span>{HERO_IMAGE.label}</span>
      </div>
    );
  }
  return <img className="cr-carimg" src={HERO_IMAGE.url} alt={alt} width={1170} height={1560} loading="eager" fetchPriority="high" decoding="async" onError={() => setBad(true)} />;
}

function PastPhoto({ img }: { img: ImgEntry }) {
  const [bad, setBad] = useState(false);
  if (bad || !img.url) {
    return (
      <div className="cr-ph" role="img" aria-label={img.label}>
        <Icon name="pin" size={24} />
        <span>{img.label}</span>
      </div>
    );
  }
  return <img src={img.url} alt="A Central Auto customer at pickup with their rented car" width={1170} height={1463} loading="lazy" decoding="async" onError={() => setBad(true)} />;
}

function CarImg({ id, alt, eager = false }: { id: string; alt: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  const img = CAR_IMAGES[id];
  if (!img || !img.url || bad) {
    return (
      <div className="cr-ph" role="img" aria-label={img ? img.label : alt}>
        <Icon name="car" size={36} />
        <span>{img ? img.label : alt}</span>
      </div>
    );
  }
  return eager ? (
    <img className="cr-carimg" src={img.url} alt={alt} width={1200} height={750} loading="eager" fetchPriority="high" decoding="async" onError={() => setBad(true)} />
  ) : (
    <img className="cr-carimg" src={img.url} alt={alt} width={1200} height={750} loading="lazy" decoding="async" onError={() => setBad(true)} />
  );
}

function Photo({ img, alt, ratio = "4/3", className = "" }: { img: ImgEntry; alt: string; ratio?: string; className?: string }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`cr-photo ${className}`} style={{ aspectRatio: ratio }}>
      {img.url && !bad ? (
        <img src={img.url} alt={alt} width={1200} height={900} loading="lazy" decoding="async" onError={() => setBad(true)} />
      ) : (
        <div className="cr-ph" role="img" aria-label={img.label}>
          <Icon name="pin" size={28} />
          <span>{img.label}</span>
        </div>
      )}
    </div>
  );
}

function Avatar({ img, name }: { img: ImgEntry; name: string }) {
  const [bad, setBad] = useState(false);
  const initials = name.split(" ").map((p) => p[0]).join("").slice(0, 2);
  return (
    <span className="cr-avatar">
      {img.url && !bad ? <img src={img.url} alt={`Portrait of ${name}`} width={96} height={96} loading="lazy" decoding="async" onError={() => setBad(true)} /> : <span aria-hidden="true">{initials}</span>}
    </span>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <div className="cr-stars" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" size={20} className={i <= n ? "cr-star-on" : "cr-star-off"} />
      ))}
    </div>
  );
}

type HeaderLayout = "left" | "split" | "side-rail" | "stacked";
function SectionHeader({ num, eyebrow, title, intro, layout }: { num: string; eyebrow: string; title: ReactNode; intro?: string; layout: HeaderLayout }) {
  return (
    <header className={`cr-sh cr-sh--${layout}`}>
      {layout === "side-rail" && (
        <span className="cr-sh-num" aria-hidden="true">
          {num}
        </span>
      )}
      <div className="cr-sh-main">
        <p className="cr-eyebrow">{layout === "side-rail" ? eyebrow : `${num} / ${eyebrow}`}</p>
        <h2 className="cr-h2">{title}</h2>
      </div>
      {intro && <p className="cr-intro">{intro}</p>}
    </header>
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
  const trap = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const f = e.currentTarget.querySelectorAll<HTMLElement>("a,button");
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  return (
    <>
      <header className={`cr-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="cr-bar">
          <div className="cr-wrap cr-bar-in">
            <A id="home" className="cr-brand" label="Central Auto, back to top"><Logo eager /></A>
            <nav className="cr-links" aria-label="Main">
              {NAV_LINKS.map((l) => (
                <A key={l.id} id={l.id}>{l.label}</A>
              ))}
            </nav>
            <A id="contact" className="cr-btn cr-btn--primary cr-bar-cta">Contact Us</A>
            <button type="button" className="cr-burger" aria-label="Open menu" aria-expanded={open} aria-controls="cr-menu" onClick={() => setOpen(true)}>
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </header>
      {open && <div className="cr-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      <div id="cr-menu" className={`cr-menu${open ? " is-open" : ""}`} aria-hidden={!open} onKeyDown={trap} role="dialog" aria-label="Site menu">
        <div className="cr-menu-top">
          <Logo />
          <button ref={closeRef} type="button" className="cr-menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <Icon name="close" size={24} />
          </button>
        </div>
        <nav aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <A key={l.id} id={l.id} onGo={() => setOpen(false)}>{l.label}</A>
          ))}
        </nav>
        <A id="contact" className="cr-btn cr-btn--primary cr-btn--block" onGo={() => setOpen(false)}>Contact Us <Icon name="arrow" size={18} /></A>
      </div>
    </>
  );
}

// ===== HERO =====
function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--cr-py", String(Math.min(window.scrollY, 700))));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  const fade = (d: number) => ({ "--cr-d": `${d}ms` } as CSSProperties);
  const car = CARS.find((c) => c.id === "car-7") ?? CARS[0];
  return (
    <section id="home" ref={heroRef} className="cr-hero" aria-label="Central Auto car rental">
      <div className="cr-hero-main">
        <div className="cr-wrap">
          <div className="cr-hero-grid">
            <div className="cr-hero-copy">
              <p className="cr-eyebrow cr-fade" style={fade(0)}>Car rental in Bulacan</p>
              <h1 className="cr-hero-brand cr-fade" style={fade(80)}>Central<b>Auto</b></h1>
              <p className="cr-hero-sub cr-fade" style={fade(160)}>Your next road trip <mark className="cr-mark">starts with our fleet.</mark></p>
              <p className="cr-hero-desc cr-fade" style={fade(220)}>
                Self-drive and with-driver rentals for tourists, families, and business travelers. Insurance included, deposit refunded at return, and a car ready when you arrive.
              </p>
              <div className="cr-hero-cta cr-fade" style={fade(300)}>
                <A id="cars" className="cr-btn cr-btn--primary">View Our Cars <Icon name="arrow" size={18} /></A>
                <A id="rates" className="cr-btn cr-btn--ghost">Rates and Requirements</A>
              </div>
              <div className="cr-hero-proof cr-fade" style={fade(380)}>
                <div className="cr-hero-rating">
                  <Stars n={5} />
                  <b>4.9</b>
                  <span>from 300+ renters</span>
                </div>
                <a className="cr-hero-call" href={`tel:${CONTACT.tel}`}>
                  <Icon name="phone" size={18} /> {CONTACT.phone}
                </a>
              </div>
            </div>
            <div className="cr-hero-stage">
              <div className="cr-hero-card">
                <HeroPhoto alt="A customer's rented car from the Central Auto fleet" />
                <p className="cr-live"><i aria-hidden="true" /> Available today</p>
                <div className="cr-hero-bar">
                  <p className="cr-hero-price">
                    <span>PHP <b>{dailyRate(car).toLocaleString("en-US")}</b></span>
                    <small>per day</small>
                  </p>
                  <div className="cr-hero-model">
                    <b>{car.name}</b>
                    <span>{car.seats} seats · {car.transmission} · {car.fuel} · {car.year}</span>
                  </div>
                  <A id="cars" className="cr-hero-see">See the fleet <Icon name="arrow" size={16} /></A>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== TRUST BAND =====
function Trust() {
  return (
    <section className="cr-trustband" aria-label="Why renters trust us">
      <div className="cr-wrap">
        <Reveal>
          <ul className="cr-trust-grid">
            {TRUST.map((t) => (
              <li key={t.title} className="cr-trust-item">
                <span className="cr-trust-ico"><Icon name={t.icon} size={18} /></span>
                <div><b>{t.title}</b><span>{t.sub}</span></div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

// ===== FLEET =====
function CarCard({ car, onOpen }: { car: Car; onOpen: () => void }) {
  return (
    <li className="cr-car">
      <article className="cr-card">
        <div className="cr-fstage">
          <span className="cr-chip">{car.category}</span>
          <CarImg id={car.id} alt={`${car.name}, ${car.category}, available for rent`} />
        </div>
        <div className="cr-card-body">
          <div className="cr-card-head">
            <h3>{car.name}</h3>
            <p className="cr-rate"><b>{rateRange(car)}</b><small>per day</small></p>
          </div>
          <ul className="cr-specs" aria-label={`${car.name} specifications`}>
            <li><Icon name="seat" size={18} /> {car.seats} seats</li>
            <li><Icon name="wheel" size={18} /> {car.transmission}</li>
            <li><Icon name="fuel" size={18} /> {car.fuel}</li>
            <li><Icon name="calendar" size={18} /> {car.year}</li>
          </ul>
          <div className="cr-card-actions">
            <button type="button" className="cr-btn cr-btn--ink" aria-haspopup="dialog" onClick={onOpen}>
              View Details
            </button>
            <A id="contact" className="cr-btn cr-btn--primary">Ask About This Car <Icon name="arrow" size={18} /></A>
          </div>
        </div>
      </article>
    </li>
  );
}

// Price estimate for a rental length: per-day rate, total, savings, 10% reservation fee.
function PriceCalculator({ car }: { car: Car }) {
  const MIN_DAYS = 7;
  const rates = car.pricing.longTerm.rates;
  const [value, setValue] = useState(String(MIN_DAYS));
  const typed = Number(value);
  const days = value !== "" && Number.isFinite(typed) ? Math.max(MIN_DAYS, Math.floor(typed)) : MIN_DAYS;
  // Lower per-day rates kick in at 10, 15, and 25+ days and apply to the whole stay.
  const isPromo = days >= 25;
  const perDay = isPromo ? rates[4] : days >= 15 ? rates[2] : days >= 10 ? rates[1] : rates[0];
  const tierLabel = isPromo ? "Promo rate · 25 days or more" : days >= 15 ? "15-day rate" : days >= 10 ? "10-day rate" : "7-day rate";
  const total = perDay * days;
  const save = (rates[0] - perDay) * days;
  const fee = Math.round(total * 0.1);
  const set = (n: number) => setValue(String(Math.max(MIN_DAYS, n)));
  return (
    <div className="cr-calc">
      <div>
        <h4>Estimate your bill</h4>
        <p className="cr-calc-sub">Minimum rental is {MIN_DAYS} days.</p>
      </div>
      <div className="cr-calc-grid">
        <div className="cr-calc-days">
          <label htmlFor={`cr-calc-days-${car.id}`}>Rental days</label>
          <div className="cr-daystep">
            <button type="button" aria-label="Decrease rental days" disabled={days <= MIN_DAYS} onClick={() => set(days - 1)}><Icon name="minus" size={18} /></button>
            <input
              id={`cr-calc-days-${car.id}`}
              type="number"
              inputMode="numeric"
              min={MIN_DAYS}
              step={1}
              value={value}
              onChange={(e) => setValue(e.target.value.replace(/[^0-9]/g, ""))}
              onBlur={() => setValue(String(days))}
            />
            <button type="button" aria-label="Increase rental days" onClick={() => set(days + 1)}><Icon name="plus" size={18} /></button>
          </div>
        </div>
        <dl className="cr-calc-rows">
          <div className="is-total"><dt>{days} {days === 1 ? "day" : "days"} total</dt><dd>{peso(total)}</dd></div>
          <div className="is-save"><dt>You save vs. 7-day rate</dt><dd>{peso(save)}</dd></div>
          <div className="is-fee"><dt>Reservation fee (10%)</dt><dd>{peso(fee)}</dd></div>
          <div><dt>Rent per day<small className={isPromo ? "is-promo" : undefined}>{tierLabel}</small></dt><dd>{peso(perDay)}</dd></div>
        </dl>
      </div>
    </div>
  );
}

// Full details for one car, shown as a full-screen modal.
function CarDetail({ cars, index, onClose, onPrev, onNext }: { cars: Car[]; index: number; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  const car = cars[index];
  const prevCar = index > 0 ? cars[index - 1] : null;
  const nextCar = index < cars.length - 1 ? cars[index + 1] : null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    if (modalRef.current) modalRef.current.scrollTo({ top: 0, behavior: "smooth" });
  }, [index]);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, []);
  const p = car.pricing;
  return (
    <div ref={modalRef} className="cr-detail" role="dialog" aria-modal="true" aria-labelledby="cr-detail-h">
      <div className="cr-detail-bar">
        <div>
          <small>Fleet details · {index + 1} of {cars.length}</small>
          <b id="cr-detail-h">{car.name}</b>
        </div>
        <button ref={closeRef} type="button" className="cr-detail-close" aria-label="Close car details" onClick={onClose}><Icon name="close" size={22} /></button>
      </div>
            <div className="cr-detail-wrap">
        <div className="cr-detail-body">
          <div className="cr-detail-col">
            <div className="cr-detail-fig">
              <span className="cr-detail-tag">{car.category}</span>
              <CarImg id={car.id} alt={`${car.name}, ${car.category}, available for rent`} />
            </div>
            <div className="cr-detail-titleblock cr-detail-titleblock--mobile">
              <h1 className="cr-detail-title">{car.name}</h1>
              <p className="cr-detail-sub">{car.brand} · {car.year} · {car.seats} seats · {car.transmission} · {car.fuel} <span className="cr-detail-price"><b>{peso(dailyRate(car))}</b> / day</span></p>
            </div>
            <p className="cr-detail-desc">{car.desc}</p>
            <div className="cr-detail-sec">
              <h3>Best for</h3>
              <p className="cr-detail-desc">{car.bestFor}</p>
            </div>
            <div className="cr-detail-sec">
              <h3>What is included</h3>
              <ul className="cr-detail-perks">
                {car.perks.map((perk) => (
                  <li key={perk}><Icon name="check" size={16} /> {perk}</li>
                ))}
              </ul>
            </div>
            <div className="cr-detail-cta cr-detail-cta--desktop">
              <A id="contact" className="cr-btn cr-btn--primary" onGo={onClose}>Ask About This Car <Icon name="arrow" size={18} /></A>
            </div>
          </div>
          <div className="cr-detail-col">
            <div className="cr-detail-titleblock cr-detail-titleblock--desktop">
              <h1 className="cr-detail-title">{car.name}</h1>
              <p className="cr-detail-sub">{car.brand} · {car.year} · {car.seats} seats · {car.transmission} · {car.fuel} <span className="cr-detail-price"><b>{peso(dailyRate(car))}</b> / day</span></p>
            </div>
            <ul className="cr-detail-specs" aria-label={`${car.name} specifications`}>
              <li><Icon name="car" size={18} /> {car.brand} · {car.year}</li>
              <li><Icon name="seat" size={18} /> {car.seats} seats</li>
              <li><Icon name="wheel" size={18} /> {car.transmission}</li>
              <li><Icon name="fuel" size={18} /> {car.fuel} · {car.engine}</li>
            </ul>
            <p className="cr-detail-note"><Icon name="pin" size={18} /> {car.mileage}</p>
            <div className="cr-detail-sec">
              <h3>Rates per day</h3>
              <div className="cr-price-table">
                <div className="cr-price-head"><span>Days</span><span>Price</span></div>
                {p.longTerm.days.map((d, i) => {
                  const isPromo = d === "Promo";
                  return (
                    <div key={d} className={`cr-price-row${isPromo ? " is-promo" : ""}`}>
                      <span>{d}{isPromo && <small className="cr-price-note">Minimum of 25 days</small>}</span>
                      <span>{peso(p.longTerm.rates[i])}</span>
                    </div>
                  );
                })}
              </div>
              <p className="cr-promo-hint"><b>Promo:</b> rent 25 days or more and pay less every day. Free airport delivery &amp; pickup, plus unlimited mileage.</p>
              <p className="cr-fee-note"><b>Reservation fee:</b> 10% reservation fee to pencil-book and secure your rental period. Then, remaining balance upon delivery of the unit.</p>
              <PriceCalculator car={car} />
            </div>
            <div className="cr-detail-cta cr-detail-cta--mobile">
              <A id="contact" className="cr-btn cr-btn--primary" onGo={onClose}>Ask About This Car <Icon name="arrow" size={18} /></A>
            </div>
            <nav className="cr-detail-nav" aria-label="Browse other cars">
              <button type="button" className="cr-detail-navbtn cr-detail-navbtn--prev" disabled={!prevCar} onClick={onPrev} aria-label={prevCar ? `Previous car: ${prevCar.name}` : "No previous car"}>
                {prevCar ? <CarImg id={prevCar.id} alt={prevCar.name} /> : <span />}
                <div>
                  <small>Previous</small>
                  <b className="cr-detail-navname">{prevCar ? prevCar.name : "—"}</b>
                </div>
              </button>
              <button type="button" className="cr-detail-navbtn cr-detail-navbtn--next" disabled={!nextCar} onClick={onNext} aria-label={nextCar ? `Next car: ${nextCar.name}` : "No next car"}>
                <div>
                  <small>Next</small>
                  <b className="cr-detail-navname">{nextCar ? nextCar.name : "—"}</b>
                </div>
                {nextCar ? <CarImg id={nextCar.id} alt={nextCar.name} /> : <span />}
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

function Fleet() {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  const list = filter === "All" ? CARS : CARS.filter((c) => c.group === filter);
  const nudge = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const pick = (f: string) => {
    setFilter(f);
    stripRef.current?.scrollTo({ left: 0 });
  };
  return (
    <section id="cars" className="cr-sec cr-band--white" aria-labelledby="cr-fleet-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="split" num="01" eyebrow="Our cars" title={<span id="cr-fleet-h">{CARS.length} cars, <mark className="cr-mark">ready for pickup</mark></span>} intro="Every car is cleaned, checked, and fueled before handover. Pick a category, open the details, then send the office an inquiry." />
        </Reveal>
        <div className="cr-fleet-controls">
          <div className="cr-chips" role="group" aria-label="Filter cars by category">
            {FILTERS.map((f) => (
              <button key={f} type="button" className="cr-filter" aria-pressed={filter === f} onClick={() => pick(f)}>{f}</button>
            ))}
          </div>
          <div className="cr-arrows">
            <button type="button" className="cr-arrow cr-arrow--prev" aria-label="Previous cars" onClick={() => nudge(-1)}><Icon name="arrow" size={22} /></button>
            <button type="button" className="cr-arrow" aria-label="Next cars" onClick={() => nudge(1)}><Icon name="arrow" size={22} /></button>
          </div>
        </div>
        <ul className="cr-strip" ref={stripRef} tabIndex={0} aria-label="Rental fleet, scroll horizontally">
          {list.map((c, i) => (
            <CarCard key={c.id} car={c} onOpen={() => setActiveIndex(i)} />
          ))}
        </ul>
        {activeIndex !== null && (
          <CarDetail
            cars={list}
            index={activeIndex}
            onClose={() => setActiveIndex(null)}
            onPrev={() => setActiveIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
            onNext={() => setActiveIndex((i) => (i !== null && i < list.length - 1 ? i + 1 : i))}
          />
        )}
      </div>
    </section>
  );
}

// ===== PROMO =====
function Promo() {
  return (
    <section id="promo" className="cr-sec cr-band--dark cr-promo" aria-labelledby="cr-promo-h">
      <div className="cr-wrap">
        <div className="cr-promo-grid">
          <Reveal className="cr-promo-copy">
            <span className="cr-promo-badge"><Icon name="star" size={14} /> Promo</span>
            <h2 id="cr-promo-h" className="cr-h2">Rent <mark className="cr-mark">25 days</mark> or more. Pay less every day.</h2>
            <p className="cr-intro">Book a long stay and lock in these daily rates. Free airport delivery and pickup, plus unlimited mileage, for the whole rental period.</p>
            <ul className="cr-promo-perks">
              <li><Icon name="check" size={18} /> Minimum 25 days rent</li>
              <li><Icon name="check" size={18} /> Free delivery &amp; pick up (airport)</li>
              <li><Icon name="check" size={18} /> Unlimited mileage</li>
            </ul>
            <A id="contact" className="cr-btn cr-btn--primary">Book this promo <Icon name="arrow" size={18} /></A>
          </Reveal>
          <Reveal className="cr-promo-prices" delay={80}>
            <div className="cr-promo-prices-head">
              <div>
                <b>Daily rate</b>
                <span className="cr-promo-kicker">Minimum 25 days</span>
              </div>
              <span className="cr-promo-tag">25+ days</span>
            </div>
            <ul>
              {PROMO_RATES.map((p) => (
                <li key={p.name}>
                  <span className="cr-promo-car">
                    <b>{p.name}</b>
                    <span>{p.seats}{p.note ? ` · ${p.note}` : ""}</span>
                  </span>
                  <span className="cr-promo-price">
                    <span className="cr-promo-was">
                      <span className="cr-promo-off">-{Math.round((1 - p.price / p.regular) * 100)}%</span>
                      <s>{peso(p.regular)}</s>
                    </span>
                    <span className="cr-promo-now"><b>{peso(p.price)}</b><small>/ day</small></span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="cr-promo-fine">Promo rate applies to rentals of 25 days or more. Regular rates shown are our 7-day daily rate.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== RATES =====
function Rates() {
  const split = Math.ceil(CARS.length / 2);
  const halves = [CARS.slice(0, split), CARS.slice(split)];
  return (
    <section id="rates" className="cr-sec cr-band--cream" aria-labelledby="cr-rates-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="02" eyebrow="Rates and inclusions" title={<span id="cr-rates-h">Clear rates, <mark className="cr-mark">nothing extra</mark></span>} intro="Rates are per day and go down the longer you rent. Minimum rental is 7 days. All rates are in Philippine pesos for self-drive rentals. The Promo column applies to rentals of 25 days or more." />
        </Reveal>
        <Reveal>
          <div className="cr-rt-grid">
            {halves.map((list, t) => (
              <table className="cr-rt" key={t}>
                <caption className="cr-sr" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Rental rates per car, per day ({t + 1} of {halves.length})</caption>
                <thead>
                  <tr><th scope="col">Car</th><th scope="col">7 days</th><th scope="col">10 days</th><th scope="col">15 days</th><th scope="col">30 days</th><th scope="col" className="cr-rt-promo"><A id="promo" className="cr-promo-headlink" label="Promo rates apply to rentals of 25 days or more. View promo details.">Promo</A></th></tr>
                </thead>
                <tbody>
                  {list.map((car) => (
                    <tr key={car.id}>
                      <th scope="row">
                        <span className="cr-rt-car">
                          <CarImg id={car.id} alt="" />
                          <span className="cr-rt-name">
                            <b>{car.name}</b>
                          </span>
                        </span>
                      </th>
                      {car.pricing.longTerm.rates.map((rate, i) => {
                        const isPromo = i === car.pricing.longTerm.days.length - 1;
                        return (
                          <td key={car.pricing.longTerm.days[i]} className={isPromo ? "cr-rt-promo" : undefined}>
                            {isPromo ? (
                              <A id="promo" className="cr-promo-cell" label={`${car.name} promo rate ${peso(rate)} per day, minimum of 25 days. View promo details.`}><span className="cr-big">{peso(rate)}</span></A>
                            ) : (
                              <span className="cr-big">{peso(rate)}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
          <div className="cr-rstack">
            {CARS.map((car) => (
              <div key={car.id}>
                <div className="cr-rstack-head">
                  <CarImg id={car.id} alt="" />
                  <div>
                    <h3>{car.name}</h3>
                  </div>
                </div>
                <dl>
                  {car.pricing.longTerm.days.map((d, i) => (
                    <div key={d} className={d === "Promo" ? "is-promo" : undefined}>
                      {d === "Promo" && <A id="promo" className="cr-promo-rowlink" label={`${car.name} promo rate ${peso(car.pricing.longTerm.rates[i])} per day, minimum of 25 days. View promo details.`}><span aria-hidden="true" /></A>}
                      <dt>{d}{d === "Promo" && <small>Minimum of 25 days</small>}</dt>
                      <dd>{peso(car.pricing.longTerm.rates[i])}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="cr-fee-note"><b>Reservation fee:</b> 10% reservation fee to pencil-book and secure your rental period. Then, remaining balance upon delivery of the unit.</p>
        </Reveal>
        <div className="cr-rates-grid">
          <Reveal className="cr-panel cr-panel--inc">
            <h3>Inclusions</h3>
            <div className="cr-incl cr-inc-grid">
              <div className="cr-inc-main">
                <h4><span>{INCLUSIONS[0].num}.</span> {INCLUSIONS[0].title}</h4>
                <p>{INCLUSIONS[0].intro}</p>
                {INCLUSIONS[0].options?.map((opt) => (
                  <div key={opt.title} className="cr-inc-opt">
                    <h5>{opt.title}</h5>
                    {opt.note && <p className="cr-inc-note">{opt.note}</p>}
                    <ul>
                      {opt.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="cr-inc-side">
                {INCLUSIONS[0].minor && (
                  <div className="cr-inc-minor">
                    <h5>{INCLUSIONS[0].minor.title}</h5>
                    <p>{INCLUSIONS[0].minor.text}</p>
                  </div>
                )}
                {INCLUSIONS.slice(1).map((inc) => (
                  <div key={inc.title} className="cr-inc-item">
                    <h4><span>{inc.num}.</span> {inc.title}</h4>
                    <p>{inc.intro}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal className="cr-panel cr-panel--exc" delay={80}>
            <h3>Exclusions</h3>
            <ul className="cr-excl">
              {EXCLUSIONS.map((ex) => (
                <li key={ex.title}><b>{ex.title}:</b> {ex.text}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS =====
function Requirements() {
  const [preview, setPreview] = useState<Requirement | null>(null);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const openPreview = (r: Requirement) => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setClosing(false);
    setPreview(r);
  };
  const closePreview = () => {
    setClosing(true);
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setPreview(null);
      setClosing(false);
      closeTimer.current = null;
    }, 180);
  };
  useEffect(() => {
    if (!preview) return;
    let escapeTimer: number | undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setClosing(true);
        escapeTimer = window.setTimeout(() => {
          setPreview(null);
          setClosing(false);
        }, 180);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      if (escapeTimer !== undefined) window.clearTimeout(escapeTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [preview]);
  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);
  return (
    <section id="requirements" className="cr-sec cr-band--dark" aria-labelledby="cr-req-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="03" eyebrow="Requirements and terms" title={<span id="cr-req-h">What to bring on <mark className="cr-mark">pickup day</mark></span>} intro="Four things to prepare before you arrive. Tap View example to see what each document should look like. The office will confirm everything again when you inquire." />
        </Reveal>
        <ol className="cr-req">
          {REQUIREMENTS.map((r, i) => (
            <li key={r.title}>
              <span className="cr-req-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <div className="cr-req-head">
                  <h3>{r.title}</h3>
                  <button type="button" className="cr-req-example" aria-haspopup="dialog" onClick={() => openPreview(r)}>
                    <Icon name="eye" size={16} /> View example
                  </button>
                </div>
                <p>{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {preview && (
          <div className={`cr-modal${closing ? " is-closing" : ""}`} role="dialog" aria-modal="true" aria-labelledby="cr-example-h" onClick={closePreview}>
            <div className="cr-modal-in" onClick={(e) => e.stopPropagation()}>
              <div className="cr-modal-head">
                <h3 id="cr-example-h">{preview.title} example</h3>
                <button type="button" className="cr-modal-close" aria-label="Close example" onClick={closePreview} autoFocus><Icon name="close" size={22} /></button>
              </div>
              <img className="cr-modal-img" src={preview.example.url} alt={preview.example.label} width={1200} height={900} loading="lazy" decoding="async" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ===== WHY CHOOSE US =====
function Why() {
  return (
    <section id="why" className="cr-sec cr-band--white" aria-labelledby="cr-why-h">
      <div className="cr-wrap cr-why">
        <Reveal>
          <SectionHeader layout="left" num="04" eyebrow="Why choose us" title={<span id="cr-why-h">A rental that <mark className="cr-mark">just works</mark></span>} />
          <p className="cr-statement">We keep the fleet small so every car is looked after, and the process short so you spend your time on the road, not at the counter.</p>
          <A id="contact" className="cr-link">Talk to the office <Icon name="arrow" size={18} /></A>
        </Reveal>
        <Reveal delay={80}>
          <ul className="cr-why-list">
            {WHY.map((w) => (
              <li key={w.title}>
                <span className="cr-why-ico"><Icon name={w.icon} size={22} /></span>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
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
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <section id="how" className="cr-sec cr-band--cream" aria-labelledby="cr-how-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="stacked" num="05" eyebrow="How it works" title={<span id="cr-how-h">From inquiry to <mark className="cr-mark">driving off</mark></span>} intro="Four steps, one office. No online booking, so a real person confirms your rental." />
        </Reveal>
        <div className="cr-steps-wrap" ref={ref}>
          <span className="cr-line-base" aria-hidden="true" />
          <span className={`cr-line-draw${seen ? " is-in" : ""}`} aria-hidden="true" />
          <ol className="cr-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="cr-step">
                <span className="cr-node" aria-hidden="true">{i + 1}</span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section id="about" className="cr-sec cr-band--dark" aria-labelledby="cr-about-h">
      <div className="cr-wrap cr-about">
        <Reveal className="cr-about-text">
          <p className="cr-eyebrow">06 / About us</p>
          <h2 id="cr-about-h" className="cr-pq">We started with one question: why is renting a car so complicated?</h2>
          <p>Central Auto began as a small family-run fleet in Malolos, Bulacan, serving neighbors who needed a dependable car for a weekend or a week. Four years on, we are still answering our own phones and still walking around every car with you before the keys change hands.</p>
          <p>Our commitment is simple: honest rates, a clean and safe car, and help when you need it. If something goes wrong on the road, call us and we will sort it out together.</p>
        </Reveal>
        <Reveal className="cr-about-side" delay={80}>
          <Photo img={SITE_IMAGES.about} alt="Central Auto logo" ratio="4/3" className="cr-photo--logo" />
        </Reveal>
        <Reveal className="cr-stats-wrap" delay={140}>
          <div className="cr-stats">
            {STATS.map((s) => (
              <div key={s.label}><b><Counter to={s.to} decimals={s.decimals} suffix={s.suffix} /></b><span>{s.label}</span></div>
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
    <section id="testimonials" className="cr-sec cr-band--white" aria-labelledby="cr-rev-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="split" num="07" eyebrow="Renter reviews" title={<span id="cr-rev-h">Heard from <mark className="cr-mark">the road</mark></span>} intro="Families, business travelers, and weekend road-trippers on what their rental was like." />
        </Reveal>
        <div className="cr-rev">
          <figure className="cr-featured" aria-live="polite">
            <Stars n={r.stars} />
            <blockquote>{`“${r.text}”`}</blockquote>
            <figcaption className="cr-who">
              <Avatar img={r.photo} name={r.name} />
              <div><b>{r.name}</b><span>{r.car} · {r.length}</span></div>
            </figcaption>
          </figure>
          <div className="cr-thumbs" role="group" aria-label="Choose a review">
            {REVIEWS.map((t, i) => (
              <button key={t.name} type="button" className="cr-thumb" aria-pressed={i === idx} onClick={() => setIdx(i)}>
                <Avatar img={t.photo} name={t.name} />
                <span><span className="cr-tn">{t.name}</span><span className="cr-tc">{t.car} · {t.length}</span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== TIKTOK =====
function Reel({ index, reel }: { index: number; reel: (typeof TIKTOKS)[number] }) {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    const attempt = video.play();
    if (attempt) attempt.then(() => setStarted(true)).catch(() => setStarted(false));
    else setStarted(true);
  };
  return (
    <div className="cr-reel-frame">
      <video
        ref={videoRef}
        className="cr-reel-video"
        controls
        playsInline
        preload="none"
        poster={reel.poster}
        aria-label={reel.caption}
        onPlay={() => setStarted(true)}
      >
        <source src={reel.video} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      {!started && (
        <button type="button" className="cr-reel-play" aria-label={`Play reel ${index + 1}: ${reel.caption}`} onClick={play}>
          <span><Icon name="play" size={18} /></span>
        </button>
      )}
    </div>
  );
}

function TikToks() {
  const railRef = useRef<HTMLUListElement>(null);
  const nudge = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".cr-reel");
    const step = card ? card.offsetWidth + 6 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <section id="tiktok" className="cr-sec cr-band--cream cr-tiktok" aria-labelledby="cr-tiktok-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="split" num="08" eyebrow="On TikTok" title={<span id="cr-tiktok-h">The fleet, <mark className="cr-mark">in motion</mark></span>} intro="Pickups, handovers, and road trips, filmed by the Central Auto team. Tap a clip to play it right here." />
        </Reveal>
        <Reveal delay={80}>
          <div className="cr-tiktok-deck">
            <div className="cr-tiktok-bar">
              <a className="cr-tiktok-follow" href={TIKTOK_PROFILE} target="_blank" rel="noopener noreferrer">
                <Icon name="tiktok" size={20} />
                <span><b>Follow on TikTok</b><small>@centralautocarrental</small></span>
              </a>
              <div className="cr-arrows">
                <button type="button" className="cr-arrow cr-arrow--prev" aria-label="Previous TikTok videos" onClick={() => nudge(-1)}><Icon name="arrow" size={22} /></button>
                <button type="button" className="cr-arrow" aria-label="Next TikTok videos" onClick={() => nudge(1)}><Icon name="arrow" size={22} /></button>
              </div>
            </div>
            <ul className="cr-tiktok-rail" ref={railRef} tabIndex={0} aria-label="TikTok videos from Central Auto, scroll horizontally">
              {TIKTOKS.map((t, i) => (
                <li
                  key={t.id}
                  className="cr-reel"
                  style={{ "--cr-dy": `${REEL_DROP[i % REEL_DROP.length]}px` } as CSSProperties}
                >
                  <Reel index={i} reel={t} />
                </li>
              ))}
            </ul>
            <div className="cr-tiktok-mobile-nav">
              <button type="button" className="cr-arrow cr-arrow--prev" aria-label="Previous TikTok videos" onClick={() => nudge(-1)}><Icon name="arrow" size={22} /></button>
              <button type="button" className="cr-arrow" aria-label="Next TikTok videos" onClick={() => nudge(1)}><Icon name="arrow" size={22} /></button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ===== PAST CUSTOMERS =====
function PastCustomers() {
  const [showAll, setShowAll] = useState(false);
  return (
    <section id="past" className="cr-sec cr-band--dark" aria-labelledby="cr-past-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="split" num="09" eyebrow="Past customers" title={<span id="cr-past-h">Cars we have <mark className="cr-mark">handed over</mark></span>} intro="Real handovers with our customers, and the car they took on the road." />
        </Reveal>
        <Reveal delay={80}>
          <ul className={`cr-past-grid${showAll ? " is-expanded" : ""}`}>
            {PAST_CUSTOMERS.map((c, i) => (
              <li key={i}>
                <figure className="cr-past-card">
                  <PastPhoto img={c.photo} />
                  <figcaption>
                    <b>{c.car}</b>
                    <span>Past customer</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <button type="button" className="cr-btn cr-btn--light cr-past-more" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show less" : "View more"} <Icon name="arrow" size={18} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

// ===== FAQ =====
function Faqs() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="faq" className="cr-sec cr-band--cream" aria-labelledby="cr-faq-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="10" eyebrow="Questions" title={<span id="cr-faq-h">Before, during, and <mark className="cr-mark">after</mark> your rental</span>} />
        </Reveal>
        {FAQ_GROUPS.map((g, gi) => (
          <div key={g.topic} className="cr-faq-group">
            <h3><small>{String(gi + 1).padStart(2, "0")} / {g.label}</small>{g.topic}</h3>
            <div>
              {g.items.map((f, fi) => {
                const key = `${gi}-${fi}`;
                const isOpen = open === key;
                return (
                  <div key={key} className="cr-acc-item">
                    <h4>
                      <button type="button" className="cr-acc-btn" aria-expanded={isOpen} aria-controls={`cr-faq-${key}`} id={`cr-faq-btn-${key}`} onClick={() => setOpen(isOpen ? null : key)}>
                        <span>{f.q}</span><Icon name="plus" size={22} />
                      </button>
                    </h4>
                    <div id={`cr-faq-${key}`} role="region" aria-labelledby={`cr-faq-btn-${key}`} className={`cr-acc-panel${isOpen ? " is-open" : ""}`}>
                      <div><p>{f.a}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ===== MAP (Leaflet from CDN, loaded client-side only) =====
interface LMap { setView(ll: [number, number], z: number): LMap; invalidateSize(): void; remove(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(html: string): LMarker }
interface LNS {
  map(el: HTMLElement, o: Record<string, unknown>): LMap;
  tileLayer(url: string, o: Record<string, unknown>): { addTo(m: LMap): unknown };
  marker(ll: [number, number], o: Record<string, unknown>): LMarker;
  divIcon(o: Record<string, unknown>): unknown;
}

function LeafletMap() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let cancelled = false;
    const w = window as unknown as { L?: LNS };
    const init = () => {
      const L = w.L;
      const el = ref.current;
      if (cancelled || !L || !el || map) return;
      map = L.map(el, { scrollWheelZoom: true }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
      const pin = '<svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true"><path d="M18 43C18 43 33 28 33 17A15 15 0 0 0 3 17C3 28 18 43 18 43Z" fill="#A3161B"/><circle cx="18" cy="17" r="6" fill="#FFFFFF"/></svg>';
      const icon = L.divIcon({ className: "cr-pin", html: pin, iconSize: [36, 44], iconAnchor: [18, 44], popupAnchor: [0, -40] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon })
        .addTo(map)
        .bindPopup(`<div style="color:#1B1816;font:500 14px/1.4 sans-serif;background:#FFFFFF"><strong style="color:#A3161B">Central Auto - ${MAP_CONFIG.markerLabel}</strong><br/>${CONTACT.address}</div>`);
      map.invalidateSize();
    };
    if (!document.getElementById("cr-leaflet-css")) {
      const link = document.createElement("link");
      link.id = "cr-leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }
    let script = document.getElementById("cr-leaflet-js") as HTMLScriptElement | null;
    if (w.L) {
      init();
    } else {
      if (!script) {
        script = document.createElement("script");
        script.id = "cr-leaflet-js";
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", init);
    }
    return () => {
      cancelled = true;
      script?.removeEventListener("load", init);
      map?.remove();
      map = null;
    };
  }, []);
  return <div className="cr-map" ref={ref} role="region" aria-label={`Map showing the ${MAP_CONFIG.markerLabel}: ${CONTACT.address}`} />;
}

// ===== CONTACT =====
function Contact() {
  return (
    <section id="contact" className="cr-sec cr-band--white" aria-labelledby="cr-contact-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="11" eyebrow="Contact and pickup" title={<span id="cr-contact-h">Send an inquiry, <mark className="cr-mark">we will reply</mark></span>} intro="Tell us the car, the dates, and whether you want a driver. The office confirms rates and availability directly with you." />
        </Reveal>
        <Reveal className="cr-cpanel">
          <div className="cr-cinfo">
            <a className="cr-fbcard" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Central Auto is active on Facebook — message us for a fast reply">
              <span className="cr-fbcard-head">
                <span className="cr-fbcard-ico"><Icon name="facebook" size={28} /></span>
                <b>Active on Facebook</b>
              </span>
              <span className="cr-fbcard-badge"><i aria-hidden="true" />Active now · Facebook page</span>
              <span className="cr-fbcard-sub">Our page is active daily and it is the fastest way to reach us. Message us for quick answers on availability, rates, and bookings.</span>
              <span className="cr-fbcard-cta">Message us on Facebook <Icon name="arrow" size={18} /></span>
            </a>
            <h3>Visit the pickup office</h3>
            <ul className="cr-clist">
              <li><Icon name="pin" size={20} /><span>{CONTACT.address}</span></li>
              <li><Icon name="whatsapp" size={20} /><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.whatsapp}</a></li>
              <li><Icon name="phone" size={20} /><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
              <li><Icon name="mail" size={20} /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><Icon name="clock" size={20} /><span>{CONTACT.hours}</span></li>
            </ul>
            <div className="cr-socials">
              <a className="cr-social" href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on WhatsApp"><Icon name="whatsapp" size={20} /></a>
              <a className="cr-social" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on Facebook"><Icon name="facebook" size={20} /></a>
              <a className="cr-social" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on Instagram"><Icon name="instagram" size={20} /></a>
              <a className="cr-social" href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on TikTok"><Icon name="tiktok" size={20} /></a>
            </div>
          </div>
          <form className="cr-cform" noValidate aria-label="Rental inquiry form">
            <h3>Rental inquiry</h3>
            <p>No payment is taken here. This form only helps us prepare your quote.</p>
            <div className="cr-fields">
              <div className="cr-field-wrap"><label htmlFor="cr-name">Full name</label><input id="cr-name" className="cr-field" type="text" name="name" placeholder="Juan Dela Cruz" autoComplete="name" /></div>
              <div className="cr-field-wrap"><label htmlFor="cr-email">Email</label><input id="cr-email" className="cr-field" type="email" name="email" placeholder="you@example.com" autoComplete="email" /></div>
              <div className="cr-field-wrap"><label htmlFor="cr-phone">Phone number</label><input id="cr-phone" className="cr-field" type="tel" name="phone" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></div>
              <div className="cr-field-wrap">
                <label htmlFor="cr-car">Car of interest</label>
                <select id="cr-car" className="cr-field" name="car" defaultValue="">
                  <option value="" disabled>Select a car</option>
                  {CARS.map((c) => (
                    <option key={c.id} value={c.name}>{c.name} ({c.category})</option>
                  ))}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
              <div className="cr-field-wrap cr-full"><label htmlFor="cr-period">Rental period</label><input id="cr-period" className="cr-field" type="text" name="period" placeholder="7 days, starting Dec 12" /></div>
              <div className="cr-field-wrap cr-full"><label htmlFor="cr-msg">Message</label><textarea id="cr-msg" className="cr-field" name="message" placeholder="Pickup time, with or without a driver, airport delivery, and anything else we should know." /></div>
            </div>
            <button type="button" className="cr-btn cr-btn--primary cr-btn--block">Send Inquiry <Icon name="arrow" size={18} /></button>
          </form>
        </Reveal>
        <div className="cr-map-wrap"><LeafletMap /></div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="cr-footer">
      <div className="cr-wrap">
        <div className="cr-foot-grid">
          <div className="cr-foot-left">
            <A id="home" className="cr-plate" label="Central Auto, back to top"><Logo /></A>
            <p>Self-drive and with-driver car rentals in Malolos, Bulacan. Clean cars, clear rates, and a real person on the phone.</p>
            <ul className="cr-clist">
              <li><Icon name="pin" size={20} /><span>{CONTACT.address}</span></li>
              <li><Icon name="whatsapp" size={20} /><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.whatsapp}</a></li>
              <li><Icon name="phone" size={20} /><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
              <li><Icon name="mail" size={20} /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            </ul>
            <div className="cr-socials">
              <a className="cr-social" href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on WhatsApp"><Icon name="whatsapp" size={20} /></a>
              <a className="cr-social" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on Facebook"><Icon name="facebook" size={20} /></a>
              <a className="cr-social" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Central Auto on Instagram"><Icon name="instagram" size={20} /></a>
            </div>
          </div>
          <div className="cr-foot-links">
            <nav aria-label="Footer pages">
              <h4>Explore</h4>
              {NAV_LINKS.map((l) => (
                <A key={l.id} id={l.id}>{l.label}</A>
              ))}
            </nav>
            <nav aria-label="Rental information">
              <h4>Rental info</h4>
              <A id="rates">Rates and add-ons</A>
              <A id="requirements">Requirements</A>
              <A id="why">Why choose us</A>
              <A id="testimonials">Reviews</A>
              <A id="tiktok">TikTok clips</A>
              <A id="past">Past customers</A>
              <A id="faq">FAQ</A>
            </nav>
          </div>
        </div>
        <div className="cr-copy">
          <span>© {year ?? ""} Central Auto. All rights reserved.</span>
          <span>Open {CONTACT.hours}</span>
        </div>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const [js, setJs] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setJs(true);
  }, []);

  // favicon from LOGO.url (layout.tsx is not editable)
  useEffect(() => {
    if (!LOGO.url || document.getElementById("cr-favicon")) return;
    const link = document.createElement("link");
    link.id = "cr-favicon";
    link.rel = "icon";
    link.href = LOGO.url;
    document.head.appendChild(link);
  }, []);

  // loader: min ~1.2s, max ~3s, then fade out and remove
  useEffect(() => {
    let minDone = false;
    let pageReady = false;
    let closed = false;
    let removeTimer = 0;
    const close = () => {
      if (closed) return;
      closed = true;
      setLeaving(true);
      removeTimer = window.setTimeout(() => setGone(true), 320);
    };
    const check = () => {
      if (minDone && pageReady) close();
    };
    const minTimer = window.setTimeout(() => {
      minDone = true;
      check();
    }, 1200);
    const maxTimer = window.setTimeout(close, 3000);
    const onLoad = () => {
      pageReady = true;
      check();
    };
    if (document.readyState === "complete") pageReady = true;
    else window.addEventListener("load", onLoad);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(removeTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className={`cr-root ${displayFont.variable} ${bodyFont.variable}${js ? " cr-js" : ""}${gone ? " cr-ready" : ""}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {!gone && (
        <div className={`cr-loader${leaving ? " is-leaving" : ""}`} role="status" aria-live="polite" aria-label="Loading Central Auto">
          <div className="cr-loader-in">
            <Logo eager />
            <div className="cr-loader-bar" aria-hidden="true"><span /></div>
            <p>Getting your ride ready</p>
          </div>
        </div>
      )}
      <Nav scrolled={scrolled} />
      <main>
        <Hero />
        <Trust />
        <Fleet />
        <Promo />
        <Rates />
        <Requirements />
        <Why />
        <How />
        <About />
        <Testimonials />
        <TikToks />
        <PastCustomers />
        <Faqs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}