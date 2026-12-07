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
- Rates: (c) spec-sheet table (stacked list on mobile) + inclusions / add-ons / policies blocks
- Requirements: (d) dark full-bleed band with numerals and hairline dividers
- Why choose us: (a) one big statement beside stacked supporting rows
- How it works: (b) horizontal line on desktop that becomes vertical on mobile
- About: (b) pull-quote with small photo and stats side column (dark band)
- Testimonials: (c) one large featured review with selectable thumbnails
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
  url: "https://scontent.fmnl17-2.fna.fbcdn.net/v/t39.30808-6/678409988_122097377276584211_3145792340122457187_n.jpg?stp=dst-jpg_tt6&cstp=mx750x750&ctp=s750x750&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF091rmi6irIahpiRiShKYY4MeP2j6D4nXgx4_aPoPidWptShk2bFH2gNiyzyU0nOvSPDKTUqoAs6Vf0iQtksf0&_nc_ohc=zJoaHxZv7B4Q7kNvwFOh2pS&_nc_oc=AdqD0QcihigZx_IAp-YwHH1i8nEonuJzRmMcj-8hRxvCJ7mDuGBNWD-1gyzvDtODNbE&_nc_zt=23&_nc_ht=scontent.fmnl17-2.fna&_nc_gid=e6L_ydWrjlXUnFNgmEdVGg&_nc_ss=7b3a8&oh=00_AQXkqg4LdlUhoTGrksM3OI6PYJk0fvjlwiYCf-5PJsejKQ&oe=6B1C2868",
};

// ===== HERO IMAGE =====
// This is the only value to change for the big hero photo.
const HERO_IMAGE: ImgEntry = {
  label: "HERO - the large photo in the hero card",
  url: "https://scontent.fmnl17-3.fna.fbcdn.net/v/t39.30808-6/716537742_122101422350584211_7083895586763128874_n.jpg?stp=dst-jpg_tt6&cstp=mx1170x1560&ctp=s1170x1560&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEVoI1RP5GJpwi_3ZLTvvraFrit-10n3gUWuK37XSfeBQoJ-SmkwYs9chzGXGCIe490Zle4SbmBP_ea0jKIDOST&_nc_ohc=YZC7ieG8M2IQ7kNvwGfm4tr&_nc_oc=Adrxj4B9btcekoaOUHREQM6me8QEL-XVDJicoUChkTtTIXfH6twTS1f1YSogV5zh-8A&_nc_zt=23&_nc_ht=scontent.fmnl17-3.fna&_nc_gid=3BM9NwtOqlZEBwiowuOEMQ&_nc_ss=7b3a8&oh=00_AQVyaqx0b_fZEkWty1oUm8H6UGtDixOkZ_QUpCYYyrxYzA&oe=6B1C3785",
};

// ===== SITE IMAGES =====
// Stock photos load straight from the Pexels CDN. Paste any full image URL to swap one.
const pexels = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const SITE_IMAGES: Record<string, ImgEntry> = {
  about: { label: "ABOUT US - cars lined up and ready at the pickup lot", url: pexels(29566899) },
  contact: { label: "CONTACT - handing over the keys at the office", url: pexels(36730205) },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Marites D.", url: pexels(3785838, 240) },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Daniel R.", url: pexels(2379004, 240) },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Jopay S.", url: pexels(40027139, 240) },
  testimonial4: { label: "TESTIMONIAL 4 - customer: Liza M.", url: pexels(32420851, 240) },
};

// ===== CAR IMAGES =====
// Real fleet photos (side or three-quarter views), one per car in CARS order.
const CAR_IMAGES: Record<string, ImgEntry> = {
  "car-1": { label: "CAR - Compact Hatchback (Hatchback)", url: pexels(14724241) },
  "car-2": { label: "CAR - City Sedan (Sedan)", url: pexels(28673504) },
  "car-3": { label: "CAR - Compact SUV (SUV)", url: pexels(32841969) },
  "car-4": { label: "CAR - 7-Seater MPV (MPV)", url: pexels(37098546) },
  "car-5": { label: "CAR - Passenger Van (Van)", url: pexels(35831389) },
  "car-6": { label: "CAR - Double-Cab Pickup (Pickup)", url: pexels(32259812) },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in the Philippines)",
  lat: 14.4445,
  lng: 120.9939,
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
.cr-hero-brand{font:900 clamp(2.75rem,8vw,5.75rem)/.95 var(--cr-display);letter-spacing:-.05em;color:var(--cr-ink);overflow-wrap:anywhere}
.cr-hero-brand b{color:var(--cr-red);font-weight:900}
.cr-hero-sub{font:800 clamp(1.0625rem,2vw,1.5rem)/1.35 var(--cr-display);letter-spacing:-.01em;color:var(--cr-muted-light);max-width:36ch}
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
.cr-hero-price b{font:900 clamp(1.875rem,3.6vw,2.5rem)/.9 var(--cr-display);letter-spacing:-.04em;color:#fff;font-variant-numeric:tabular-nums}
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
.cr-trust-ico{width:40px;height:40px;display:grid;place-items:center;background:var(--cr-red);color:#fff;--cr-cut:9px;clip-path:polygon(var(--cr-cut) 0,100% 0,100% calc(100% - var(--cr-cut)),calc(100% - var(--cr-cut)) 100%,0 100%,0 var(--cr-cut));transition:background-color var(--cr-dur) var(--cr-ease)}
.cr-trust-item:hover .cr-trust-ico{background:var(--cr-ink)}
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
.cr-strip{display:flex;gap:var(--cr-s4);overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:calc(-1*var(--cr-gut));padding:var(--cr-s1) var(--cr-gut) var(--cr-s4);scroll-padding-inline:var(--cr-gut);align-items:stretch;overscroll-behavior-x:contain}
.cr-car{flex:0 0 80vw;max-width:380px;scroll-snap-align:start;display:flex}
@media (min-width:768px){.cr-car{flex-basis:380px}}
.cr-card{width:100%;display:flex;flex-direction:column;background:var(--cr-white);color:var(--cr-on-light);border:1px solid var(--cr-line);border-radius:var(--cr-r-md);overflow:hidden;box-shadow:var(--cr-sh1);transition:transform var(--cr-dur) var(--cr-ease),box-shadow var(--cr-dur) var(--cr-ease)}
.cr-card:hover{transform:translateY(-4px);box-shadow:var(--cr-sh2)}
.cr-fstage{position:relative;isolation:isolate;aspect-ratio:16/10;background:var(--cr-stage);display:grid;place-items:center;overflow:hidden}
.cr-fstage .cr-carimg{width:100%;height:100%;object-fit:cover;object-position:center 58%;transition:transform 400ms var(--cr-ease)}
.cr-card:hover .cr-fstage .cr-carimg{transform:scale(1.05)}
.cr-fstage::after{content:"";position:absolute;left:0;right:0;bottom:0;height:32%;background:linear-gradient(180deg,rgba(20,18,17,0),rgba(20,18,17,.32));z-index:0;pointer-events:none}
.cr-fstage .cr-ph{background:transparent}
.cr-chip{position:absolute;top:12px;left:12px;z-index:var(--cr-z-base);background:var(--cr-ink);color:var(--cr-on-dark);padding:6px 10px;font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.08em;text-transform:uppercase}
.cr-card-body{display:flex;flex-direction:column;padding:var(--cr-s4);flex:1}
.cr-card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--cr-s3);margin-bottom:var(--cr-s2)}
.cr-card h3{font:800 var(--cr-t20)/1.15 var(--cr-display);color:var(--cr-on-light);letter-spacing:-.01em}
.cr-rate{text-align:right;flex:none}
.cr-rate b{display:block;font:900 1.375rem/1 var(--cr-display);color:var(--cr-red);font-variant-numeric:tabular-nums}
.cr-rate small{font-size:var(--cr-t12);color:var(--cr-muted-light)}
.cr-specs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cr-s2) var(--cr-s3);padding-block:var(--cr-s3);border-block:1px solid var(--cr-line)}
.cr-specs li{display:flex;align-items:center;gap:8px;font-size:var(--cr-t14);color:var(--cr-on-light);min-width:0}
.cr-specs svg{color:var(--cr-red);flex:none}
.cr-card-actions{display:grid;gap:var(--cr-s2);margin-top:var(--cr-s2)}
.cr-expand{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--cr-dur) var(--cr-ease)}
.cr-expand.is-open{grid-template-rows:1fr}
.cr-expand>div{overflow:hidden;min-height:0}
.cr-expand-in{display:grid;gap:var(--cr-s2);padding-top:var(--cr-s2);font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-expand-in strong{color:var(--cr-on-light)}
.cr-expand-in li{display:flex;gap:8px;align-items:flex-start;color:var(--cr-on-light)}
.cr-expand-in li svg{color:var(--cr-red);flex:none;margin-top:3px}

/* rates */
.cr-rt{width:100%;border-collapse:collapse;display:none;color:var(--cr-on-light)}
.cr-rt th,.cr-rt td{text-align:left;padding:var(--cr-s4) var(--cr-s3);vertical-align:top;border-bottom:1px solid var(--cr-line)}
.cr-rt thead th{font:700 var(--cr-t12)/1 var(--cr-body);letter-spacing:.14em;text-transform:uppercase;color:var(--cr-muted-light);border-bottom:3px solid var(--cr-ink);padding-block:var(--cr-s3)}
.cr-rt tbody th{font:800 var(--cr-t20)/1.15 var(--cr-display);color:var(--cr-on-light);width:30%}
.cr-rt tbody th span{display:block;margin-top:6px;font:400 var(--cr-t14)/1.4 var(--cr-body);color:var(--cr-muted-light)}
.cr-rt .cr-big{font:900 1.75rem/1 var(--cr-display);color:var(--cr-on-light);font-variant-numeric:tabular-nums}
.cr-tag{display:inline-block;margin-top:8px;background:var(--cr-ink);color:#fff;font:700 var(--cr-t12)/1 var(--cr-body);padding:5px 8px;letter-spacing:.04em}
.cr-rstack{display:grid;gap:var(--cr-s4)}
.cr-rstack>div{border-top:3px solid var(--cr-ink);padding-top:var(--cr-s3);display:grid;gap:var(--cr-s2)}
.cr-rstack h3{font:800 var(--cr-t20)/1.15 var(--cr-display);color:var(--cr-on-light)}
.cr-rstack p{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-rstack dl>div{display:flex;justify-content:space-between;align-items:baseline;gap:var(--cr-s3);padding:10px 0;border-bottom:1px solid var(--cr-line)}
.cr-rstack dt{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-rstack dd{font:800 var(--cr-t20)/1 var(--cr-display);color:var(--cr-on-light);font-variant-numeric:tabular-nums;text-align:right}
.cr-rstack dd small{display:block;font:700 var(--cr-t12)/1.4 var(--cr-body);color:var(--cr-red)}
.cr-rates-grid{display:grid;gap:var(--cr-s6);margin-top:var(--cr-s7)}
.cr-panel{display:grid;gap:var(--cr-s2);align-content:start;border-top:3px solid var(--cr-ink);padding-top:var(--cr-s3)}
.cr-panel h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light);margin-bottom:var(--cr-s2)}
.cr-rows li{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--cr-line);color:var(--cr-on-light)}
.cr-rows li svg{color:var(--cr-red);flex:none;margin-top:2px}
.cr-rows b{display:block;font-weight:700;color:var(--cr-on-light)}
.cr-rows span{font-size:var(--cr-t14);color:var(--cr-muted-light)}
.cr-rows--price li{justify-content:space-between;align-items:baseline}
.cr-rows--price li>strong{font:800 var(--cr-t16)/1.2 var(--cr-display);color:var(--cr-on-light);white-space:nowrap;font-variant-numeric:tabular-nums}
.cr-policy{display:grid;gap:var(--cr-s4);border-top:3px solid var(--cr-ink);padding-top:var(--cr-s4)}
.cr-policy>div{display:grid;gap:var(--cr-s2);align-content:start;padding-bottom:var(--cr-s4);border-bottom:1px solid var(--cr-line)}
.cr-policy>div:last-child{border-bottom:0;padding-bottom:0}
.cr-policy svg{color:var(--cr-red)}
.cr-policy h4{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-on-light)}
.cr-policy p{font-size:var(--cr-t14);color:var(--cr-muted-light)}
@media (min-width:768px){.cr-rt{display:table}.cr-rstack{display:none}.cr-policy{grid-template-columns:repeat(3,minmax(0,1fr));gap:0}.cr-policy>div{padding:0 var(--cr-s4);border-bottom:0;border-left:1px solid var(--cr-line)}.cr-policy>div:first-child{padding-left:0;border-left:0}}
@media (min-width:1024px){
  .cr-rates-grid{grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--cr-s6)}
  .cr-rates-grid .cr-panel--inc{grid-column:1/6}
  .cr-rates-grid .cr-panel--add{grid-column:6/13}
  .cr-rates-grid .cr-policy{grid-column:1/-1}
}

/* requirements (dark band) */
.cr-req{display:grid;border-top:1px solid var(--cr-ln)}
.cr-req li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:var(--cr-s3);padding:var(--cr-s4) 0;border-bottom:1px solid var(--cr-ln)}
.cr-req-n{font:900 2.25rem/1 var(--cr-display);color:var(--cr-accent);font-variant-numeric:tabular-nums}
.cr-req h3{font:800 var(--cr-t20)/1.2 var(--cr-display);color:var(--cr-fg);margin-bottom:8px}
.cr-req p{font-size:var(--cr-t14);color:var(--cr-fg-2);max-width:56ch}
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
.cr-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid var(--cr-ln)}
.cr-stats>div{padding:var(--cr-s3) var(--cr-s3) var(--cr-s3) 0;border-bottom:1px solid var(--cr-ln)}
.cr-stats>div:nth-child(even){padding-left:var(--cr-s3);border-left:1px solid var(--cr-ln)}
.cr-stats b{display:block;font:900 clamp(2rem,4vw,3rem)/1 var(--cr-display);color:var(--cr-fg);font-variant-numeric:tabular-nums}
.cr-stats span{font-size:var(--cr-t14);color:var(--cr-fg-2)}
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
.cr-cinfo .cr-photo{aspect-ratio:16/9}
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
  category: string;
  group: Group;
  seats: number;
  transmission: string;
  fuel: string;
  luggage: string;
  rate: number;
  desc: string;
  bestFor: string;
  perks: string[];
}

const CARS: Car[] = [
  { id: "car-1", name: "Compact Hatchback", category: "Hatchback", group: "Economy", seats: 5, transmission: "Automatic", fuel: "Gasoline", luggage: "2 medium bags", rate: 1500, desc: "Easy to park and light on fuel, ideal for city errands and short trips around Metro Manila.", bestFor: "Solo travelers, couples, and city driving", perks: ["Aircon and Bluetooth audio", "Phone holder and USB charger", "Fuel-efficient for daily use"] },
  { id: "car-2", name: "City Sedan", category: "Sedan", group: "Economy", seats: 5, transmission: "Automatic", fuel: "Gasoline", luggage: "3 medium bags", rate: 1800, desc: "A comfortable cabin and a proper trunk for airport runs, business meetings, and weekend drives.", bestFor: "Business travelers and airport transfers", perks: ["Quiet, comfortable ride", "Phone holder and USB charger", "Full trunk for luggage"] },
  { id: "car-3", name: "Compact SUV", category: "SUV", group: "Family", seats: 5, transmission: "Automatic", fuel: "Gasoline", luggage: "3 large bags", rate: 2500, desc: "Higher ride height and extra space for family trips to Tagaytay, Batangas, and beyond.", bestFor: "Families and provincial road trips", perks: ["Higher ground clearance", "Rear aircon vents", "Room for strollers and coolers"] },
  { id: "car-4", name: "7-Seater MPV", category: "MPV", group: "Family", seats: 7, transmission: "Automatic", fuel: "Gasoline", luggage: "4 bags (last row folded)", rate: 2800, desc: "Three rows for the whole family, with room for luggage when you fold the last row.", bestFor: "Big families and airport pickups", perks: ["Three rows, easy boarding", "Rear aircon and charging ports", "Child seat available as add-on"] },
  { id: "car-5", name: "Passenger Van", category: "Van", group: "Group & Cargo", seats: 12, transmission: "Manual", fuel: "Diesel", luggage: "8 large bags", rate: 3800, desc: "Group tours, airport transfers, and barkada trips; add a driver if you prefer not to drive.", bestFor: "Group tours and company outings", perks: ["Seats up to 12 passengers", "Dual aircon", "Driver service available"] },
  { id: "car-6", name: "Double-Cab Pickup", category: "Pickup", group: "Group & Cargo", seats: 5, transmission: "Automatic", fuel: "Diesel", luggage: "Open cargo bed", rate: 3200, desc: "Handles rough roads and bulky loads, good for provincial trips and moving day.", bestFor: "Outdoor trips and heavy cargo", perks: ["Strong on rough roads", "Open bed for bulky items", "Five-seat double cab"] },
];
const MIN_RATE = Math.min(...CARS.map((c) => c.rate));
const FILTERS: string[] = ["All", "Economy", "Family", "Group & Cargo"];

const php = (n: number): string => `PHP ${n.toLocaleString("en-US")}`;

interface RateRow { group: Group; examples: string; daily: number; weekly: number; monthly: number }
const RATE_ROWS: RateRow[] = [
  { group: "Economy", examples: "Compact Hatchback, City Sedan", daily: 1500, weekly: 9450, monthly: 36000 },
  { group: "Family", examples: "Compact SUV, 7-Seater MPV", daily: 2500, weekly: 15750, monthly: 60000 },
  { group: "Group & Cargo", examples: "Passenger Van, Double-Cab Pickup", daily: 3200, weekly: 20160, monthly: 76800 },
];

interface Item { icon: IconName; title: string; text: string }
const INCLUSIONS: Item[] = [
  { icon: "shield", title: "Basic insurance", text: "Comprehensive cover with a stated own-damage participation." },
  { icon: "wrench", title: "Roadside assistance", text: "Call the office anytime for tire, battery, or tow support." },
  { icon: "car", title: "Mileage terms", text: "200 km per day included on self-drive rentals." },
  { icon: "phone", title: "Phone holder and charger", text: "Mounted holder and USB charger in every car." },
  { icon: "key", title: "Clean car at pickup", text: "Washed, vacuumed, and checked before you arrive." },
];
const ADDONS: { name: string; note: string; price: string }[] = [
  { name: "Driver service", note: "8 hours a day, fuel and meals not included", price: "PHP 1,500 / day" },
  { name: "Child seat", note: "Infant to booster, installed for you", price: "PHP 200 / day" },
  { name: "Extra driver", note: "Must meet the same license rules", price: "PHP 300 / day" },
  { name: "Delivery and pickup", note: "Within Las Piñas, Parañaque, and Muntinlupa", price: "from PHP 500" },
  { name: "GPS or Wi-Fi device", note: "Pocket router or navigation unit", price: "PHP 250 / day" },
  { name: "Toll RFID", note: "Loaded tag; toll charges billed at cost", price: "PHP 150 / rental" },
];
const POLICIES: Item[] = [
  { icon: "fuel", title: "Fuel policy", text: "Full to full. You receive the car with a full tank and return it the same way. Missing fuel is billed at pump price plus a PHP 200 service fee." },
  { icon: "car", title: "Mileage limit", text: "200 km per day, averaged over the rental period. Extra distance is PHP 10 per km. Provincial trips are fine; tell the office your route." },
  { icon: "clock", title: "Late-return policy", text: "A 1-hour grace period, then PHP 300 per hour for up to 5 hours. Beyond that, an additional rental day is charged. Call us if you are running behind." },
];

const REQUIREMENTS: { title: string; text: string }[] = [
  { title: "Valid driver’s license", text: "Renters must be at least 21 years old with a minimum of 2 years of driving experience. A professional or non-professional license is accepted; student permits are not." },
  { title: "Government-issued ID", text: "Bring one valid government ID with photo and address, such as a UMID, passport, or postal ID. We verify and copy it at pickup." },
  { title: "Foreign guests", text: "Present your passport, your home-country license, and an International Driving Permit. Your license must be in English or accompanied by a translation." },
  { title: "Security deposit", text: "PHP 5,000 for Economy, PHP 8,000 for Family, and PHP 10,000 for Group & Cargo. Refunded within 3 working days after return if there is no damage, fines, or fuel shortfall." },
  { title: "Accepted payments", text: "Cash, GCash, Maya, and bank transfer. Credit cards are accepted with a 3% processing fee. Rental fees are settled at pickup." },
  { title: "Return condition and liability", text: "Return the car with the agreed fuel level, reasonably clean, and smoke-free. The renter is liable for traffic violations, tolls, and damage beyond the insurance participation." },
];

const WHY: Item[] = [
  { icon: "check", title: "Affordable, transparent rates", text: "Daily rates from PHP 1,500 with weekly and monthly discounts, and no surprise charges at the counter." },
  { icon: "wrench", title: "Clean, well-maintained cars", text: "Every car is serviced on schedule and inspected before each handover." },
  { icon: "key", title: "An easy process", text: "Send an inquiry, confirm with the office, and pick up. Paperwork takes about 15 minutes." },
  { icon: "wheel", title: "Flexible rental options", text: "Self-drive or with a driver, from one day to a full month, with delivery if you need it." },
  { icon: "phone", title: "Real customer support", text: "Call or message the office during your rental and get a person, not a script." },
];

const STEPS: { title: string; text: string }[] = [
  { title: "Choose your car", text: "Browse the fleet and pick the car that fits your group, luggage, and route." },
  { title: "Send us an inquiry", text: "Tell us your dates, pickup time, and whether you want a driver. Use the form below." },
  { title: "Confirm with the office", text: "We reply with the final rate, requirements, and deposit details for your rental." },
  { title: "Pick up your car", text: "Bring your license and ID, walk around the car with us, and drive off." },
];

const STATS: { to: number; label: string; suffix?: string; decimals?: number }[] = [
  { to: 6, label: "Cars in the fleet" },
  { to: 900, label: "Happy renters", suffix: "+" },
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
  { car: "7-Seater MPV", photo: { label: "PAST CUSTOMER 1", url: "https://scontent.fmnl17-7.fna.fbcdn.net/v/t39.30808-6/686884471_122098962458584211_4011818646993824099_n.jpg?stp=dst-jpg_tt6&cstp=mx1115x1394&ctp=s1115x1394&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeFIYpepX5JY4EZBQRTV_Y95Zyd7OhBPUR1nJ3s6EE9RHXGVovJBOtRHpmri0lqZnFedr91-0eiFK_75X1t3zEI_&_nc_ohc=LWMMeI-OOnIQ7kNvwGX3Y3G&_nc_oc=AdocNQwW68hwzkL2bLGDdf18nPylLxsILGWtf7wHeTxqNaVKb5-0PbGZ7W3RFuWUazY&_nc_zt=23&_nc_ht=scontent.fmnl17-7.fna&_nc_gid=VBa7yldOyel5R2sA8KNsaw&_nc_ss=7b3a8&oh=00_AQWRPTAYaMe-HTkDtHzvhtwYXY3ZkL6Pi1KaUykkP28QbQ&oe=6B1C3AE0" } },
  { car: "City Sedan", photo: { label: "PAST CUSTOMER 2", url: "https://scontent.fmnl17-6.fna.fbcdn.net/v/t39.30808-6/686338968_122098933376584211_3005127375150049744_n.jpg?stp=dst-jpg_tt6&cstp=mx1170x1462&ctp=s1170x1462&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeFZzw0wJPDBWhA77VfZeDX95WpkJ4C-d9LlamQngL530uDYQqa_O-RwUl8C9udDKIAStioh5O8u81-Coc8--aXp&_nc_ohc=jtoPwB-vd_8Q7kNvwEv6d3N&_nc_oc=AdpunRficqQ-gygfuECpGLpCKa1_99qAEv91MTQNrvqgJcB9Zx6AeWcqy8rn1w4MJQ4&_nc_zt=23&_nc_ht=scontent.fmnl17-6.fna&_nc_gid=j4myHOo5Dq7pPn09Le8UkA&_nc_ss=7b3a8&oh=00_AQWfU3z_YDjE8dylNcuBZkkU8Mkwuy-1Glx5VeTOgLgBmw&oe=6B1C3D3C" } },
  { car: "City Sedan", photo: { label: "PAST CUSTOMER 3", url: "https://scontent.fmnl17-4.fna.fbcdn.net/v/t39.30808-6/684870128_122098933352584211_8399161897113377313_n.jpg?stp=dst-jpg_tt6&cstp=mx1170x1463&ctp=s1170x1463&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGyfGac1H0FFXu3GaAMhlbIkWrsj_sss0SRauyP-yyzRI1InqgqUxnGOCG0SqZRUZuoYCnxFhnjvXm39Mq-JlAs&_nc_ohc=XlR_jhs3D6AQ7kNvwHiw2fp&_nc_oc=AdqVpMXaH6HXdgMpFN_8MmvOxUmzqSjThuAlhtBzRerKg_ROV8wYm47ypkjOmrMWbBc&_nc_zt=23&_nc_ht=scontent.fmnl17-4.fna&_nc_gid=lZkHYsHpPKKvyGuT3P3iXA&_nc_ss=7b3a8&oh=00_AQXnfutzG4ClSzKKCLNVcQgxm9W6X6bwNihAplhR5I7eUg&oe=6B1C589C" } },
  { car: "7-Seater MPV", photo: { label: "PAST CUSTOMER 4", url: "https://scontent.fmnl17-7.fna.fbcdn.net/v/t39.30808-6/684266028_122098932572584211_4445988929031438156_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1179x1474&ctp=s1179x1474&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGKFoVRV_KU0Hmhg7QqDau3uiEIKq5HIUi6IQgqrkchSHlwNjrUVtbkgQixSYz61hHU1zSwpDmFr-Qi_X4798yk&_nc_ohc=hej7DoIMtcoQ7kNvwEeslJY&_nc_oc=AdqoFEZagkrGObJnmMPcBn-dNes6m1xmYYFrpvOgWKNGOj4RJ7RFhmzhhFxiudS1PBE&_nc_zt=23&_nc_ht=scontent.fmnl17-7.fna&_nc_gid=nAycXPEUz8ZVmv6agy9jTg&_nc_ss=7b3a8&oh=00_AQWYMeRGMAybT10QBk3D6paUtVjr6Ad405Ecx1qbr3lrOA&oe=6B1C6B7E" } },
  { car: "City Sedan", photo: { label: "PAST CUSTOMER 5", url: "https://scontent.fmnl17-5.fna.fbcdn.net/v/t39.30808-6/686606515_122098932266584211_7225973536093627970_n.jpg?stp=dst-jpg_tt6&cstp=mx1170x1462&ctp=s1170x1462&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHPFGTdT5_D66rDJCbYvbcRCcMVbyWMwGEJwxVvJYzAYRBSGlC_8MUxs-Jy0hBe-9CWchATiBPjF1fE0Oc_WpEi&_nc_ohc=-lTC5Es2XvMQ7kNvwE-Fo6A&_nc_oc=AdpCFJW-GjXJ-U_asT4HKte9qmNhZ8_WXsLtGp05glVazldv2IEHdLRW-RnhdtlzdfM&_nc_zt=23&_nc_ht=scontent.fmnl17-5.fna&_nc_gid=TzaJjVAdjOEP7tth7t2vBw&_nc_ss=7b3a8&oh=00_AQX2SqGwaX2zZo8Xy5fitFfCwdFEwjF7236QUz5LeZcikA&oe=6B1C6092" } },
  { car: "7-Seater MPV", photo: { label: "PAST CUSTOMER 6", url: "https://scontent.fmnl17-2.fna.fbcdn.net/v/t39.30808-6/686911161_122098932248584211_7909666070084608421_n.jpg?stp=dst-jpg_tt6&cstp=mx1170x1463&ctp=s1170x1463&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGcY4oA9U2yHxJE_QoEahJY490TzO3CNtjj3RPM7cI22C_s6rvJ-YVCE7YYnSeOttWLmejC3o7yJPissRIK01o0&_nc_ohc=G6RVZQXF8V0Q7kNvwGs4zEo&_nc_oc=Adq4lQt1vfQLM4ff3PMjHyys7cYpr86AC6oaWwl1GhwUf4wEICUe54IgJaZCR7sKZws&_nc_zt=23&_nc_ht=scontent.fmnl17-2.fna&_nc_gid=eMdYKpEjY_azkDsKD3YcKA&_nc_ss=7b3a8&oh=00_AQXvb9-Qo6t4fFgXLa-FCBcxFCMMg5mC8Jd95xFBLx33Bw&oe=6B1C61A1" } },
];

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
    { q: "Is there a mileage limit?", a: "Self-drive rentals include 200 km per day, averaged across the rental period. Extra distance is PHP 10 per km." },
  ] },
  { topic: "After the rental", label: "After", items: [
    { q: "What happens if I return the car late?", a: "There is a 1-hour grace period. After that it is PHP 300 per hour for up to 5 hours, then an extra rental day applies. Call us early if your plans change." },
    { q: "How do I get my deposit back?", a: "We inspect the car with you at return. If there is no damage, fines, or fuel shortfall, the deposit is refunded within 3 working days to your chosen method." },
  ] },
];

const CONTACT = {
  address: "Central Auto Pickup Lot, Alabang-Zapote Road, Pamplona Uno, Las Piñas City 1740",
  phone: "+63 917 555 0142",
  email: "hello@centralauto.ph",
  hours: "Daily, 8:00 AM to 8:00 PM",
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
  { icon: "shield", title: "Insurance included", sub: "Basic cover on every rental" },
  { icon: "check", title: "No hidden fees", sub: "Rates quoted up front" },
  { icon: "clock", title: "Pickup from 8 AM", sub: "Daily, by appointment" },
  { icon: "calendar", title: `Daily rates from ${php(MIN_RATE)}`, sub: "Weekly and monthly discounts" },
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
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  seat: <path d="M8 4v7a2 2 0 0 0 2 2h6l2 6M8 13l-2 7M10 20h6" />,
  luggage: <><rect x="5" y="7" width="14" height="13" rx="2" /><path d="M9 7V4h6v3M9 11v5M15 11v5" /></>,
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.9z" />,
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z" />,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17" cy="7" r=".6" /></>,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  plus: <path d="M12 5v14M5 12h14" />,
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

function PastPhoto({ img, car }: { img: ImgEntry; car: string }) {
  const [bad, setBad] = useState(false);
  if (bad || !img.url) {
    return (
      <div className="cr-ph" role="img" aria-label={img.label}>
        <Icon name="pin" size={24} />
        <span>{img.label}</span>
      </div>
    );
  }
  return <img src={img.url} alt={`A Central Auto customer with the ${car} they rented`} width={1170} height={1463} loading="lazy" decoding="async" onError={() => setBad(true)} />;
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
  const car = CARS[0];
  return (
    <section id="home" ref={heroRef} className="cr-hero" aria-label="Central Auto car rental">
      <div className="cr-hero-main">
        <div className="cr-wrap">
          <div className="cr-hero-grid">
            <div className="cr-hero-copy">
              <p className="cr-eyebrow cr-fade" style={fade(0)}>Car rental in Las Piñas</p>
              <h1 className="cr-hero-brand cr-fade" style={fade(80)}>Central<b>Auto</b></h1>
              <p className="cr-hero-sub cr-fade" style={fade(160)}>Clean cars. Fair rates. <mark className="cr-mark">Keys at 8 AM.</mark></p>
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
                  <span>from 900+ renters</span>
                </div>
                <a className="cr-hero-call" href="tel:+639175550142">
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
                    <small>From, per day</small>
                    <span><b>{MIN_RATE.toLocaleString("en-US")}</b> PHP</span>
                  </p>
                  <div className="cr-hero-model">
                    <b>{car.name}</b>
                    <span>{car.seats} seats · {car.transmission} · {car.fuel}</span>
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
function CarCard({ car }: { car: Car }) {
  const [open, setOpen] = useState(false);
  const moreId = `cr-more-${car.id}`;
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
            <p className="cr-rate"><b>{php(car.rate)}</b><small>per day</small></p>
          </div>
          <ul className="cr-specs" aria-label={`${car.name} specifications`}>
            <li><Icon name="seat" size={18} /> {car.seats} seats</li>
            <li><Icon name="wheel" size={18} /> {car.transmission}</li>
            <li><Icon name="fuel" size={18} /> {car.fuel}</li>
            <li><Icon name="luggage" size={18} /> {car.luggage}</li>
          </ul>
          <div id={moreId} className={`cr-expand${open ? " is-open" : ""}`}>
            <div>
              <div className="cr-expand-in">
                <p><strong>Best for:</strong> {car.bestFor}</p>
                <ul>
                  {car.perks.map((p) => (
                    <li key={p}><Icon name="check" size={16} /> {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="cr-card-actions">
            <button type="button" className="cr-btn cr-btn--ink" aria-expanded={open} aria-controls={moreId} onClick={() => setOpen((v) => !v)}>
              {open ? "Hide Details" : "View Details"}
            </button>
            <A id="contact" className="cr-btn cr-btn--primary">Ask About This Car <Icon name="arrow" size={18} /></A>
          </div>
        </div>
      </article>
    </li>
  );
}

function Fleet() {
  const [filter, setFilter] = useState("All");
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
          <SectionHeader layout="split" num="01" eyebrow="Our cars" title={<span id="cr-fleet-h">Six cars, <mark className="cr-mark">ready for pickup</mark></span>} intro="Every car is cleaned, checked, and fueled before handover. Pick a category, open the details, then send the office an inquiry." />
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
          {list.map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
        </ul>
      </div>
    </section>
  );
}

// ===== RATES =====
function Rates() {
  return (
    <section id="rates" className="cr-sec cr-band--cream" aria-labelledby="cr-rates-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="02" eyebrow="Rates and inclusions" title={<span id="cr-rates-h">Clear rates, <mark className="cr-mark">nothing extra</mark></span>} intro="Weekly rentals save 10% and monthly rentals save 20%. All rates are in Philippine pesos for self-drive rentals." />
        </Reveal>
        <Reveal>
          <table className="cr-rt">
            <caption className="cr-sr" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Rental rates by car category</caption>
            <thead>
              <tr><th scope="col">Category</th><th scope="col">Daily</th><th scope="col">Weekly</th><th scope="col">Monthly</th></tr>
            </thead>
            <tbody>
              {RATE_ROWS.map((r) => (
                <tr key={r.group}>
                  <th scope="row">{r.group}<span>{r.examples}</span></th>
                  <td><span className="cr-big">{php(r.daily)}</span></td>
                  <td><span className="cr-big">{php(r.weekly)}</span><br /><span className="cr-tag">10% off</span></td>
                  <td><span className="cr-big">{php(r.monthly)}</span><br /><span className="cr-tag">20% off</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cr-rstack">
            {RATE_ROWS.map((r) => (
              <div key={r.group}>
                <h3>{r.group}</h3>
                <p>{r.examples}</p>
                <dl>
                  <div><dt>Daily</dt><dd>{php(r.daily)}</dd></div>
                  <div><dt>Weekly</dt><dd>{php(r.weekly)}<small>10% off</small></dd></div>
                  <div><dt>Monthly</dt><dd>{php(r.monthly)}<small>20% off</small></dd></div>
                </dl>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="cr-rates-grid">
          <Reveal className="cr-panel cr-panel--inc">
            <h3>What is included</h3>
            <ul className="cr-rows">
              {INCLUSIONS.map((i) => (
                <li key={i.title}><Icon name="check" size={20} /><div><b>{i.title}</b><span>{i.text}</span></div></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="cr-panel cr-panel--add" delay={80}>
            <h3>Optional add-ons</h3>
            <ul className="cr-rows cr-rows--price">
              {ADDONS.map((a) => (
                <li key={a.name}><div><b>{a.name}</b><span>{a.note}</span></div><strong>{a.price}</strong></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="cr-policy">
            {POLICIES.map((p) => (
              <div key={p.title}><Icon name={p.icon} size={26} /><h4>{p.title}</h4><p>{p.text}</p></div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS =====
function Requirements() {
  return (
    <section id="requirements" className="cr-sec cr-band--dark" aria-labelledby="cr-req-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="left" num="03" eyebrow="Requirements and terms" title={<span id="cr-req-h">What to bring on <mark className="cr-mark">pickup day</mark></span>} intro="Six things to know before you arrive. The office will confirm everything again when you inquire." />
        </Reveal>
        <ol className="cr-req">
          {REQUIREMENTS.map((r, i) => (
            <li key={r.title}>
              <span className="cr-req-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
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
          <p>Central Auto began as a small family-run fleet in Las Piñas, serving neighbors who needed a dependable car for a weekend or a week. Four years on, we are still a short drive from the airport, still answering our own phones, and still walking around every car with you before the keys change hands.</p>
          <p>Our commitment is simple: honest rates, a clean and safe car, and help when you need it. If something goes wrong on the road, call us and we will sort it out together.</p>
        </Reveal>
        <Reveal className="cr-about-side" delay={80}>
          <Photo img={SITE_IMAGES.about} alt="Central Auto rental cars parked and ready at the pickup lot in Las Piñas" ratio="4/3" />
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

// ===== PAST CUSTOMERS =====
function PastCustomers() {
  return (
    <section id="past" className="cr-sec cr-band--dark" aria-labelledby="cr-past-h">
      <div className="cr-wrap">
        <Reveal>
          <SectionHeader layout="split" num="08" eyebrow="Past customers" title={<span id="cr-past-h">Cars we have <mark className="cr-mark">handed over</mark></span>} intro="Real handovers with our customers, and the car they took on the road." />
        </Reveal>
        <Reveal delay={80}>
          <ul className="cr-past-grid">
            {PAST_CUSTOMERS.map((c, i) => (
              <li key={i}>
                <figure className="cr-past-card">
                  <PastPhoto img={c.photo} car={c.car} />
                  <figcaption>
                    <b>{c.car}</b>
                    <span>Past customer</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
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
          <SectionHeader layout="left" num="09" eyebrow="Questions" title={<span id="cr-faq-h">Before, during, and <mark className="cr-mark">after</mark> your rental</span>} />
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
      map = L.map(el, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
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
          <SectionHeader layout="left" num="10" eyebrow="Contact and pickup" title={<span id="cr-contact-h">Send an inquiry, <mark className="cr-mark">we will reply</mark></span>} intro="Tell us the car, the dates, and whether you want a driver. The office confirms rates and availability directly with you." />
        </Reveal>
        <Reveal className="cr-cpanel">
          <div className="cr-cinfo">
            <Photo img={SITE_IMAGES.contact} alt="Central Auto pickup office and lot on Alabang-Zapote Road, Las Piñas" ratio="16/9" />
            <h3>Visit the pickup office</h3>
            <ul className="cr-clist">
              <li><Icon name="pin" size={20} /><span>{CONTACT.address}</span></li>
              <li><Icon name="phone" size={20} /><a href="tel:+639175550142">{CONTACT.phone}</a></li>
              <li><Icon name="mail" size={20} /><a href="mailto:hello@centralauto.ph">{CONTACT.email}</a></li>
              <li><Icon name="clock" size={20} /><span>{CONTACT.hours}</span></li>
            </ul>
            <div className="cr-socials">
              <a className="cr-social" href="#contact" aria-label="Central Auto on Facebook" onClick={(e) => e.preventDefault()}><Icon name="facebook" size={20} /></a>
              <a className="cr-social" href="#contact" aria-label="Central Auto on Instagram" onClick={(e) => e.preventDefault()}><Icon name="instagram" size={20} /></a>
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
              <div className="cr-field-wrap cr-full"><label htmlFor="cr-period">Rental period</label><input id="cr-period" className="cr-field" type="text" name="period" placeholder="3 days, starting Dec 12" /></div>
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
            <p>Self-drive and with-driver car rentals in Las Piñas City. Clean cars, clear rates, and a real person on the phone.</p>
            <ul className="cr-clist">
              <li><Icon name="pin" size={20} /><span>{CONTACT.address}</span></li>
              <li><Icon name="phone" size={20} /><a href="tel:+639175550142">{CONTACT.phone}</a></li>
              <li><Icon name="mail" size={20} /><a href="mailto:hello@centralauto.ph">{CONTACT.email}</a></li>
            </ul>
            <div className="cr-socials">
              <a className="cr-social" href="#contact" aria-label="Central Auto on Facebook" onClick={(e) => e.preventDefault()}><Icon name="facebook" size={20} /></a>
              <a className="cr-social" href="#contact" aria-label="Central Auto on Instagram" onClick={(e) => e.preventDefault()}><Icon name="instagram" size={20} /></a>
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
        <Rates />
        <Requirements />
        <Why />
        <How />
        <About />
        <Testimonials />
        <PastCustomers />
        <Faqs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}