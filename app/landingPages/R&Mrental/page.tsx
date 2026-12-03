"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF - R&M Rental and Transport Services
- Mark: chunky italic "R&M" in azure-to-cobalt gradient over a red swoosh, checkered flags, a red sedan and a blue/white scooter, red-and-black banner reading "Rental and Transport Services" with a yellow "SERVICES" line.
- Colors: Ink #0B0C12 (outline, dark surfaces) | Red #D3141E (actions/buttons, white label) | Cobalt #0B4FC2 (accent band, light-surface emphasis) | Azure #2AA3F5 (highlights on dark) | Yellow #F6B91A (highlight blocks, dark label) | Paper #F2F6FB (light surfaces, tinted toward the blue).
- Personality: Fast, Bold, Dependable. Style: sporty, racing-livery, urban.
- Shape language: angular. Signature motif = a 10 degree forward skew (buttons, chips, markers, stage panel) plus a checkered-flag strip as divider.
- Fonts: Kanit 800 italic uppercase (display, matches the heavy slanted logo letters) + Hanken Grotesk (body).
- Avoid: rounded pill shapes, pastel gradients, gradient text, stunt/racing photography, centered-everything layouts.

HERO CONCEPT: Poster style - a giant "500" daily-rate numeral sits behind a rental bike on a skewed light stage, with the headline and CTAs on the dark left column and a small lifestyle photo pinned to the stage corner.

LAYOUT RECIPE
Nav: (c) two-tier, utility strip hides on scroll | Hero: (c) poster numeral + (b) bike on large motif shape
Fleet: (a) snap-scroll strip with arrows | Rates: (c) spec-sheet table (stacked on mobile) + split info blocks
Requirements: (d) dark band, numerals, hairlines | Why us: (a) statement + stacked items
How it works: (b) horizontal line (vertical on mobile), draws on scroll | About: (a) split + stats strip, cobalt band
Testimonials: (c) featured review + thumbnails | FAQ: (a) sticky heading left | Contact: (b) info strip, then form + map
Footer: (c) logo and contact left, links right | SectionHeader layouts: split, left, stacked, rail
Note: testimonial portraits are initial avatars (no photos), so there are no portrait entries in the image config.
*/
import { useEffect, useRef, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Hanken_Grotesk, Kanit } from "next/font/google";

const fontDisplay = Kanit({
  weight: ["700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--mr-font-display",
  display: "swap",
  fallback: ["Impact", "Arial Narrow", "sans-serif"],
});
const fontBody = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--mr-font-body",
  display: "swap",
  fallback: ["Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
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
  url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/656827537_26718637314388305_31328276738663712_n.jpg?stp=dst-jpg_tt6&cstp=mx1024x1024&ctp=s1024x1024&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=lz2HxqY_cJAQ7kNvwGm8-UP&_nc_oc=Adqsdxlb0puUQcw4n9YGWQ2ulfNCooJjHFQE7gKI7OsP9Ew0xLvfhBRveQYKGVForsw&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=yu5yKcywmiGiLQm6PPKedw&_nc_ss=7b3a8&oh=00_AQXS-7llSjMsJhXO3N8VBFw9wIej9lY2ETit8y3KkUkZMQ&oe=6B16D1BC",
};

// ===== SITE IMAGES =====
const SITE_IMAGES: Record<"hero" | "heroBike" | "about" | "whyUs" | "contact", ImgCfg> = {
  hero: {
    label: "HERO - small lifestyle frame on the bike stage (red car and scooters parked on a street)",
    url: "https://scontent.fmnl17-5.fna.fbcdn.net/v/t39.30808-6/686210049_122110113494922230_2818647243540957458_n.jpg?stp=dst-jpg_tt6&cstp=mx1086x1448&ctp=s1086x1448&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=pvvfKbPJIBEQ7kNvwHKSdWX&_nc_oc=AdpskaLqD92XyfYKI5DVDfVNPOWF4NHcR0MR2CnpXltTKFnclvQ8-Zl64UN9ijFyRvo&_nc_zt=23&_nc_ht=scontent.fmnl17-5.fna&_nc_gid=2fGFLMDQTcWUw0tKxFk5Pg&_nc_ss=7b3a8&oh=00_AQWJLdZSaI0kMZ2zOaHV2H-oyMROq_qJ2UuX1KAuFshTRQ&oe=6B16F63B",
  },
  heroBike: {
    label: "HERO - big stage image (orange city scooter, side view, parked on a street)",
    url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/656827537_26718637314388305_31328276738663712_n.jpg?stp=dst-jpg_tt6&cstp=mx1024x1024&ctp=s1024x1024&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=lz2HxqY_cJAQ7kNvwGm8-UP&_nc_oc=Adqsdxlb0puUQcw4n9YGWQ2ulfNCooJjHFQE7gKI7OsP9Ew0xLvfhBRveQYKGVForsw&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=yu5yKcywmiGiLQm6PPKedw&_nc_ss=7b3a8&oh=00_AQXS-7llSjMsJhXO3N8VBFw9wIej9lY2ETit8y3KkUkZMQ&oe=6B16D1BC",
  },
  about: {
    label: "ABOUT US - red scooter parked in front of a building",
    url: "https://images.unsplash.com/photo-1731870686013-e86f5e8398ee?auto=format&fit=crop&w=1200&q=70",
  },
  whyUs: {
    label: "WHY CHOOSE US - scooter parked on a narrow city street",
    url: "https://images.unsplash.com/photo-1721983570413-66d1721aa041?auto=format&fit=crop&w=1200&q=70",
  },
  contact: {
    label: "CONTACT - pickup banner (red car and scooters parked outside shops)",
    url: "https://images.unsplash.com/photo-1760259905823-4ffd88799246?auto=format&fit=crop&w=1600&q=70",
  },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, ImgCfg> = {
  "bike-1": { label: "MOTORCYCLE - City Scooter 125 (Scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/7f/ee/24/7fee2446382004d9fb0855590b4a01c8.jpg" },
  "bike-2": { label: "MOTORCYCLE - Maxi Scooter 155 (Scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "bike-3": { label: "MOTORCYCLE - Underbone 115 (Underbone) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "bike-4": { label: "MOTORCYCLE - Sport Underbone 150 (Underbone) - white background (verify model and category)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "bike-5": { label: "MOTORCYCLE - Touring Big Bike 400 (Big Bike) - white background (verify model and category)", url: "https://i.pinimg.com/736x/a1/8d/6a/a18d6a42c5ac0733001359805b1d6102.jpg" },
  "bike-6": { label: "MOTORCYCLE - Naked Big Bike 650 (Big Bike) - white background (verify model and category)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in the Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "R&M Rental and Transport Services - pickup shop",
};

// ===== TOKENS + CSS =====
const CSS = `
.mr-root{
--mr-ink:#0B0C12;--mr-ink-2:#171A26;--mr-white:#FFFFFF;--mr-paper:#F2F6FB;--mr-stage:#E6F0FA;--mr-line:#D3DDE9;
--mr-muted:#52607A; /* on white 6.3:1, on paper 5.8:1 */
--mr-red:#D3141E;--mr-on-red:#FFFFFF; /* 5.3:1 */
--mr-red-deep:#9B0F17; /* white on it 9:1 */
--mr-blue:#2AA3F5; /* on ink 7.3:1 */
--mr-blue-deep:#0B4FC2; /* white on it 7.9:1 */
--mr-yellow:#F6B91A;--mr-on-yellow:#0B0C12; /* 11:1 */
--mr-dark-muted:#AEB9CC; /* on ink 9:1 */
--mr-blue-muted:#D4E4FF; /* on cobalt 6.8:1 */
--mr-input-border:#6F7D96; /* on white 4.1:1 */
--mr-s1:4px;--mr-s2:8px;--mr-s3:16px;--mr-s4:24px;--mr-s5:32px;--mr-s6:48px;--mr-s7:64px;--mr-s8:96px;
--mr-fs-xs:.75rem;--mr-fs-sm:.875rem;--mr-fs-md:1rem;--mr-fs-lg:1.25rem;--mr-fs-xl:1.75rem;
--mr-fs-2xl:clamp(1.9rem,5.4vw,2.75rem);
--mr-r-sm:4px;--mr-r-md:8px;--mr-r-lg:14px;
--mr-shadow-1:0 2px 10px rgba(11,12,18,.08);--mr-shadow-2:0 18px 40px rgba(11,12,18,.18);
--mr-max:1200px;--mr-gut:20px;--mr-sec-y:64px;--mr-strip-h:36px;--mr-bar-h:76px;
--mr-z-base:1;--mr-z-raised:5;--mr-z-nav:50;--mr-z-menu:60;--mr-z-loader:100;
--mr-ease:cubic-bezier(.22,.8,.3,1);--mr-d:240ms;
--mr-fg:var(--mr-ink);--mr-fg-muted:var(--mr-muted);--mr-hair:var(--mr-line);--mr-focus:var(--mr-blue-deep);--mr-em:var(--mr-red);
position:relative;overflow-x:clip;background:var(--mr-white);color:var(--mr-ink);color-scheme:light;
font-family:var(--mr-font-body),"Segoe UI","Helvetica Neue",Arial,sans-serif;font-size:1rem;line-height:1.6;
-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;
}
@media(min-width:768px){.mr-root{--mr-gut:32px;--mr-sec-y:96px}}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box}
.mr-root h1,.mr-root h2,.mr-root h3,.mr-root h4,.mr-root p,.mr-root ul,.mr-root ol,.mr-root dl,.mr-root dd,.mr-root figure,.mr-root blockquote{margin:0;padding:0}
.mr-root ul,.mr-root ol{list-style:none}
.mr-root a{color:var(--mr-fg);text-decoration:none}
.mr-root button{font:inherit;color:var(--mr-fg);background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:left}
.mr-root img{display:block;max-width:100%;border:0}
.mr-root ::selection{background:var(--mr-yellow);color:var(--mr-ink)}
.mr-root :focus-visible{outline:3px solid var(--mr-focus);outline-offset:3px}
.mr-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mr-wrap{width:100%;max-width:var(--mr-max);margin-inline:auto;padding-inline:var(--mr-gut)}
.mr-display{font-family:var(--mr-font-display),Impact,"Arial Narrow",sans-serif;font-style:italic;font-weight:800;text-transform:uppercase;letter-spacing:-.01em;line-height:1;overflow-wrap:anywhere}
.mr-tab{font-variant-numeric:tabular-nums}

/* surfaces: every surface sets bg + its matching foreground tokens */
.mr-sec{padding-block:var(--mr-sec-y);scroll-margin-top:72px;color:var(--mr-fg);position:relative}
.mr-surface-white{background:var(--mr-white)}
.mr-surface-paper{background:var(--mr-paper)}
.mr-dark{background:var(--mr-ink);--mr-fg:#fff;--mr-fg-muted:var(--mr-dark-muted);--mr-hair:rgba(255,255,255,.2);--mr-focus:var(--mr-yellow);--mr-em:var(--mr-yellow);color:var(--mr-fg)}
.mr-cobalt{background:var(--mr-blue-deep);--mr-fg:#fff;--mr-fg-muted:var(--mr-blue-muted);--mr-hair:rgba(255,255,255,.3);--mr-focus:var(--mr-yellow);--mr-em:var(--mr-yellow);color:var(--mr-fg)}
.mr-checker{height:16px;background:repeating-conic-gradient(var(--mr-ink) 0 25%,var(--mr-white) 0 50%) 0 0/16px 16px}

/* section header */
.mr-sh{display:grid;gap:var(--mr-s3);margin-bottom:var(--mr-s6);grid-template-columns:minmax(0,1fr)}
.mr-eyebrow{display:flex;align-items:center;gap:var(--mr-s2);font-size:var(--mr-fs-xs);font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--mr-fg)}
.mr-eyebrow::before{content:"";width:22px;height:10px;background:var(--mr-red);transform:skewX(-20deg);flex:none}
.mr-h2{font-size:var(--mr-fs-2xl);color:var(--mr-fg)}
.mr-h2 em{font-style:inherit;color:var(--mr-em)}
.mr-intro{color:var(--mr-fg-muted);max-width:60ch}
.mr-sh--stacked{text-align:center;justify-items:center}
.mr-sh--stacked .mr-eyebrow{justify-content:center}
@media(min-width:768px){
.mr-sh--split{grid-template-columns:minmax(0,7fr) minmax(0,5fr);align-items:end;column-gap:var(--mr-s6)}
.mr-sh--split .mr-eyebrow{grid-column:1/-1}
}
@media(min-width:1024px){
.mr-sh--rail{grid-template-columns:minmax(0,3fr) minmax(0,9fr);column-gap:var(--mr-s5)}
.mr-sh--rail .mr-eyebrow{grid-row:1/3;align-self:start;padding-top:12px}
}

/* buttons: one system, skewed motif */
.mr-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 28px;border:2px solid transparent;
transform:skewX(-10deg);font-family:var(--mr-font-display),Impact,sans-serif;font-weight:700;font-style:italic;font-size:var(--mr-fs-sm);
letter-spacing:.06em;text-transform:uppercase;cursor:pointer;text-decoration:none;transition:transform var(--mr-d) var(--mr-ease),background var(--mr-d) var(--mr-ease),color var(--mr-d) var(--mr-ease),border-color var(--mr-d) var(--mr-ease)}
.mr-btn__in{display:inline-flex;align-items:center;justify-content:center;gap:var(--mr-s2);transform:skewX(10deg);text-align:center;line-height:1.2}
.mr-btn svg{width:18px;height:18px;flex:none}
.mr-btn:hover{transform:skewX(-10deg) translateY(-2px)}
.mr-btn:active{transform:skewX(-10deg) translateY(0)}
.mr-btn--primary{background:var(--mr-red);color:var(--mr-on-red);border-color:var(--mr-red)}
.mr-root .mr-btn--primary{color:var(--mr-on-red)}
.mr-btn--primary:hover{background:var(--mr-red-deep);border-color:var(--mr-red-deep);color:#fff}
.mr-btn--primary:active{background:#7A0C12;border-color:#7A0C12;color:#fff}
.mr-root .mr-btn--dark{background:transparent;color:#fff;border-color:#fff}
.mr-root .mr-btn--dark:hover{background:#fff;color:var(--mr-ink);border-color:#fff}
.mr-root .mr-btn--dark:active{background:#D9E2EE;color:var(--mr-ink);border-color:#D9E2EE}
.mr-root .mr-btn--light{background:transparent;color:var(--mr-ink);border-color:var(--mr-ink)}
.mr-root .mr-btn--light:hover{background:var(--mr-ink);color:#fff;border-color:var(--mr-ink)}
.mr-root .mr-btn--light:active{background:#2B3040;color:#fff;border-color:#2B3040}
.mr-root .mr-btn:disabled{background:#C9D1DD;color:#445066;border-color:#C9D1DD;cursor:not-allowed;transform:skewX(-10deg)}
.mr-btn--full{width:100%}
.mr-btn--sm{min-height:44px;padding:0 20px}
.mr-chip{display:inline-flex;min-height:44px;padding:0 20px;align-items:center;border:2px solid var(--mr-ink);transform:skewX(-10deg);background:#fff;color:var(--mr-ink);
font-weight:700;font-size:var(--mr-fs-sm);letter-spacing:.04em;text-transform:uppercase;transition:background var(--mr-d) var(--mr-ease),color var(--mr-d) var(--mr-ease)}
.mr-chip>span{transform:skewX(10deg)}
.mr-root .mr-chip:hover{background:var(--mr-paper);color:var(--mr-ink)}
.mr-root .mr-chip[aria-pressed="true"]{background:var(--mr-ink);color:#fff;border-color:var(--mr-ink)}
.mr-iconbtn{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--mr-ink);background:#fff;color:var(--mr-ink);transition:background var(--mr-d) var(--mr-ease),color var(--mr-d) var(--mr-ease)}
.mr-root .mr-iconbtn:hover{background:var(--mr-ink);color:#fff}
.mr-icon{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}

/* images */
.mr-imgfail{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:var(--mr-s3);text-align:center;background:var(--mr-stage);color:var(--mr-ink);font-size:var(--mr-fs-xs);font-weight:600}
.mr-photo{position:relative;overflow:hidden;background:var(--mr-blue-deep);aspect-ratio:var(--mr-ar,4/3);clip-path:polygon(0 0,calc(100% - 28px) 0,100% 28px,100% 100%,28px 100%,0 calc(100% - 28px))}
.mr-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.9) contrast(1.04)}
.mr-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(11,79,194,.38),rgba(211,20,30,.22));mix-blend-mode:multiply;pointer-events:none}
.mr-fleetimg{position:absolute;inset:0;isolation:isolate}
.mr-fleetimg img{width:100%;height:100%;object-fit:contain;object-position:center bottom;mix-blend-mode:multiply}

/* loader */
.mr-loader{position:fixed;inset:0;z-index:var(--mr-z-loader);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--mr-s4);background:var(--mr-paper);color:var(--mr-ink);transition:opacity 300ms var(--mr-ease)}
.mr-loader[data-leave="true"]{opacity:0;pointer-events:none}
.mr-loader img{width:min(46vw,200px);height:auto;aspect-ratio:1;object-fit:contain;background:#fff;animation:mr-fade 500ms var(--mr-ease) both}
.mr-loader__track{width:min(60vw,240px);height:10px;background:var(--mr-line);transform:skewX(-20deg);overflow:hidden}
.mr-loader__fill{display:block;height:100%;width:100%;background:linear-gradient(90deg,var(--mr-red) 0 60%,var(--mr-blue-deep) 60% 100%);transform-origin:left;animation:mr-load 1.2s var(--mr-ease) both}
.mr-loader__label{font-size:var(--mr-fs-xs);font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--mr-ink)}

/* header */
.mr-header{position:fixed;top:0;left:0;right:0;z-index:var(--mr-z-nav)}
.mr-utility{height:var(--mr-strip-h);background:var(--mr-red-deep);color:#fff;overflow:hidden;transition:height var(--mr-d) var(--mr-ease)}
.mr-utility .mr-wrap{height:var(--mr-strip-h);display:flex;align-items:center;justify-content:space-between;gap:var(--mr-s3);font-size:var(--mr-fs-xs);font-weight:600}
.mr-utility a{color:#fff}
.mr-utility a:hover{color:var(--mr-yellow)}
.mr-utility__loc{display:none}
.mr-scrolled .mr-utility,.mr-scrolled .mr-utility .mr-wrap{height:0}
.mr-bar{height:var(--mr-bar-h);background:transparent;border-bottom:1px solid transparent;color:#fff;transition:height var(--mr-d) var(--mr-ease),background var(--mr-d) var(--mr-ease),border-color var(--mr-d) var(--mr-ease)}
.mr-scrolled .mr-bar{height:64px;background:var(--mr-ink);border-bottom-color:rgba(255,255,255,.2)}
.mr-bar__in{height:100%;display:flex;align-items:center;justify-content:space-between;gap:var(--mr-s3)}
.mr-logo{display:inline-flex;background:#fff;padding:2px;transform:skewX(-8deg);flex:none}
.mr-logo img{height:50px;width:50px;object-fit:contain;transform:skewX(8deg)}
.mr-scrolled .mr-logo img{height:44px;width:44px}
.mr-nav{display:none}
.mr-nav a{position:relative;display:inline-flex;align-items:center;min-height:44px;padding:0 var(--mr-s2);color:#fff;font-size:var(--mr-fs-sm);font-weight:600;transition:color var(--mr-d) var(--mr-ease)}
.mr-nav a::after{content:"";position:absolute;left:var(--mr-s2);right:var(--mr-s2);bottom:6px;height:3px;background:var(--mr-yellow);transform:scaleX(0) skewX(-30deg);transform-origin:left;transition:transform var(--mr-d) var(--mr-ease)}
.mr-nav a:hover{color:var(--mr-yellow)}
.mr-nav a:hover::after{transform:scaleX(1) skewX(-30deg)}
.mr-bar__cta{display:none}
.mr-burger{width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;border:2px solid #fff;background:transparent;color:#fff}
.mr-root .mr-burger:hover{background:#fff;color:var(--mr-ink)}
@media(min-width:1024px){
.mr-nav{display:flex;gap:2px}
.mr-bar__cta{display:block}
.mr-burger{display:none}
.mr-utility__loc{display:inline}
}
.mr-menu-back{position:fixed;inset:0;z-index:var(--mr-z-menu);background:rgba(11,12,18,.6);opacity:0;visibility:hidden;transition:opacity var(--mr-d) var(--mr-ease),visibility 0s linear var(--mr-d)}
.mr-menu-back[data-open="true"]{opacity:1;visibility:visible;transition-delay:0s}
.mr-menu{position:fixed;top:0;right:0;bottom:0;z-index:var(--mr-z-menu);width:min(88vw,380px);background:var(--mr-ink-2);color:#fff;--mr-fg:#fff;--mr-focus:var(--mr-yellow);padding:var(--mr-s4);display:flex;flex-direction:column;gap:var(--mr-s4);transform:translateX(100%);visibility:hidden;transition:transform var(--mr-d) var(--mr-ease),visibility 0s linear var(--mr-d);overflow-y:auto}
.mr-menu[data-open="true"]{transform:none;visibility:visible;transition-delay:0s}
.mr-menu__top{display:flex;justify-content:flex-end}
.mr-root .mr-menu .mr-iconbtn{background:transparent;color:#fff;border-color:#fff}
.mr-root .mr-menu .mr-iconbtn:hover{background:#fff;color:var(--mr-ink)}
.mr-menu a.mr-menu__link{display:flex;align-items:center;min-height:52px;font-family:var(--mr-font-display),Impact,sans-serif;font-style:italic;font-weight:800;text-transform:uppercase;font-size:var(--mr-fs-xl);color:#fff;border-bottom:1px solid rgba(255,255,255,.2)}
.mr-menu a.mr-menu__link:hover{color:var(--mr-yellow)}
.mr-menu__phone{margin-top:auto;color:var(--mr-dark-muted);font-size:var(--mr-fs-sm)}

/* hero */
.mr-hero{position:relative;display:flex;flex-direction:column;min-height:clamp(640px,100svh,920px);background:var(--mr-ink);color:#fff;--mr-fg:#fff;--mr-focus:var(--mr-yellow);
padding-top:calc(var(--mr-strip-h) + var(--mr-bar-h) + var(--mr-s4));scroll-margin-top:0}
.mr-hero::before{content:"";position:absolute;inset:0;pointer-events:none;display:none;
background:linear-gradient(112deg,transparent 56%,var(--mr-red) 56% 57.2%,transparent 57.2%),linear-gradient(112deg,transparent 58.6%,var(--mr-blue) 58.6% 59.4%,transparent 59.4%)}
.mr-hero__grid{position:relative;z-index:var(--mr-z-base);display:grid;grid-template-columns:minmax(0,1fr);grid-template-areas:"text" "stage" "cta";gap:var(--mr-s4);padding-block:var(--mr-s4) var(--mr-s5);flex:1}
.mr-hero__text{grid-area:text;display:grid;gap:var(--mr-s3);align-content:end}
.mr-hero__cta{grid-area:cta;display:grid;gap:var(--mr-s3);align-content:start}
.mr-hero__stagecell{grid-area:stage;align-self:center}
.mr-hero .mr-eyebrow{color:var(--mr-dark-muted)}
.mr-hero h1{font-size:clamp(2.4rem,11vw,4.25rem);line-height:.98;color:#fff}
.mr-line{display:block;overflow:hidden;padding:.04em .1em .1em 0;margin-right:-.1em}
.mr-line>span{display:block}
.mr-line--hl>span{display:inline-block;background:var(--mr-yellow);color:var(--mr-on-yellow);padding:0 .22em;transform-origin:left}
.mr-hero__desc{color:var(--mr-dark-muted);max-width:46ch}
.mr-stage{position:relative;width:100%;aspect-ratio:1.3/1;container-type:inline-size}
.mr-stage__panel{position:absolute;inset:0;background:var(--mr-stage);clip-path:polygon(7% 0,100% 0,93% 100%,0 100%);isolation:isolate;overflow:hidden}
.mr-stage__panel::after{content:"";position:absolute;left:14%;right:14%;bottom:9%;height:7%;background:radial-gradient(ellipse at center,rgba(11,12,18,.34),transparent 70%);z-index:0}
.mr-stage__num{position:absolute;left:50%;top:46%;z-index:0;font-size:clamp(6rem,38vw,11rem);font-size:56cqw;line-height:.8;color:#C9DCF0;transform:translate(-50%,calc(-50% + var(--mr-py,0) * .1px));white-space:nowrap;user-select:none}
.mr-stage__bike{position:absolute;inset:0;z-index:1}
.mr-stage__art{width:100%;height:100%;object-fit:cover;object-position:center 58%;mix-blend-mode:multiply;filter:saturate(1.05) contrast(1.02)}
.mr-bike-wrap{position:absolute;inset:0;animation:none}
.mr-stage__rate{position:absolute;right:0;bottom:14%;z-index:var(--mr-z-raised);display:none;flex-direction:column;background:var(--mr-red);color:var(--mr-on-red);padding:var(--mr-s2) var(--mr-s3);transform:skewX(-10deg);line-height:1.1;box-shadow:var(--mr-shadow-1)}
.mr-stage__rate>*{transform:skewX(10deg)}
.mr-stage__rate small{font-size:var(--mr-fs-xs);font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.mr-stage__rate strong{font-size:var(--mr-fs-lg);white-space:nowrap}
.mr-stage__chip{position:absolute;left:0;bottom:0;z-index:var(--mr-z-raised);display:inline-flex;align-items:center;gap:var(--mr-s2);background:var(--mr-ink);color:#fff;padding:var(--mr-s2) var(--mr-s3);font-size:var(--mr-fs-xs);font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.mr-stage__chip svg{width:18px;height:18px;color:var(--mr-yellow)}
.mr-stage__photo{display:none}
.mr-trust{position:relative;z-index:var(--mr-z-base);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid rgba(255,255,255,.2)}
.mr-trust li{display:flex;align-items:center;gap:var(--mr-s3);padding:var(--mr-s3) var(--mr-s2);color:#fff;font-size:var(--mr-fs-sm);font-weight:600;line-height:1.3}
.mr-trust li:nth-child(odd){border-right:1px solid rgba(255,255,255,.2)}
.mr-trust li:nth-child(n+3){border-top:1px solid rgba(255,255,255,.2)}
.mr-trust svg{color:var(--mr-yellow);width:26px;height:26px}
@media(min-width:768px){
.mr-hero__cta{grid-template-columns:repeat(2,max-content)}
.mr-hero h1{font-size:clamp(3rem,8vw,4.25rem)}
.mr-stage__photo{display:block;position:absolute;left:1%;top:2%;width:30%;z-index:var(--mr-z-raised);--mr-ar:4/3;border:3px solid #fff;transform:translateY(calc(var(--mr-py,0) * -.05px));box-shadow:var(--mr-shadow-2);clip-path:none}
.mr-stage__rate{display:flex}
}
@media(min-width:1024px){
.mr-hero::before{display:block}
.mr-hero__grid{grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-areas:"text stage" "cta stage";column-gap:var(--mr-s6);row-gap:var(--mr-s4);align-items:center}
.mr-hero__text{align-self:end}
.mr-hero__cta{align-self:start}
.mr-hero h1{font-size:clamp(2.75rem,1.2rem + 3.2vw,3.75rem)}
.mr-stage{aspect-ratio:1.4/1}
.mr-trust{grid-template-columns:repeat(4,minmax(0,1fr))}
.mr-trust li{padding:var(--mr-s4) var(--mr-s3)}
.mr-trust li:nth-child(n+3){border-top:0}
.mr-trust li:not(:first-child){border-left:1px solid rgba(255,255,255,.2)}
.mr-trust li:nth-child(odd){border-right:0}
}
.mr-js:not(.mr-go) .mr-anim{opacity:0}
.mr-js:not(.mr-go) .mr-line>span{transform:translateY(110%)}
.mr-go .mr-line>span{animation:mr-slide 320ms var(--mr-ease) both;animation-delay:calc(var(--mr-i,0) * 90ms)}
.mr-go .mr-anim{animation:mr-rise 320ms var(--mr-ease) both;animation-delay:calc(var(--mr-i,0) * 90ms)}
.mr-go .mr-anim--bike{animation-name:mr-bike;animation-duration:380ms}

/* reveal on scroll (hidden state only when JS is on) */
.mr-js .mr-reveal:not(.mr-in){opacity:0;transform:translateY(18px)}
.mr-reveal{transition:opacity 360ms var(--mr-ease),transform 360ms var(--mr-ease);transition-delay:calc(var(--mr-i,0) * 70ms)}

/* fleet */
.mr-toolbar{display:flex;flex-wrap:wrap;gap:var(--mr-s3);align-items:center;justify-content:space-between;margin-bottom:var(--mr-s4)}
.mr-filters{display:flex;flex-wrap:wrap;gap:var(--mr-s2)}
.mr-arrows{display:flex;gap:var(--mr-s2)}
.mr-strip{display:flex;gap:var(--mr-s3);overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 0 var(--mr-s3);overscroll-behavior-x:contain;scrollbar-width:thin}
.mr-bike{flex:0 0 min(80vw,360px);scroll-snap-align:start;display:flex;flex-direction:column;background:#fff;color:var(--mr-ink);border:1px solid var(--mr-line);border-top:4px solid var(--mr-red);box-shadow:var(--mr-shadow-1);transition:transform var(--mr-d) var(--mr-ease),box-shadow var(--mr-d) var(--mr-ease)}
.mr-bike:hover{transform:translateY(-4px);box-shadow:var(--mr-shadow-2)}
.mr-bike__stage{position:relative;aspect-ratio:4/3;background:var(--mr-stage);isolation:isolate;overflow:hidden}
.mr-bike__stage .mr-fleetimg{inset:12% 8% 12% 8%;transition:transform 360ms var(--mr-ease)}
.mr-bike:hover .mr-fleetimg{transform:scale(1.05)}
.mr-bike__stage::after{content:"";position:absolute;left:18%;right:18%;bottom:11%;height:6%;background:radial-gradient(ellipse at center,rgba(11,12,18,.3),transparent 70%)}
.mr-bike__cat{position:absolute;left:var(--mr-s3);top:var(--mr-s3);z-index:var(--mr-z-raised);background:var(--mr-ink);color:#fff;padding:2px var(--mr-s3);font-size:var(--mr-fs-xs);font-weight:700;letter-spacing:.1em;text-transform:uppercase;transform:skewX(-10deg)}
.mr-bike__rate{position:absolute;right:0;bottom:var(--mr-s3);z-index:var(--mr-z-raised);background:var(--mr-red);color:var(--mr-on-red);padding:var(--mr-s1) var(--mr-s3) var(--mr-s1) var(--mr-s4);font-weight:800;font-size:var(--mr-fs-md);white-space:nowrap;clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}
.mr-bike__rate small{font-size:var(--mr-fs-xs);font-weight:600}
.mr-bike__body{display:flex;flex-direction:column;gap:var(--mr-s3);padding:var(--mr-s4);flex:1}
.mr-bike__body h3{font-size:var(--mr-fs-lg);color:var(--mr-ink)}
.mr-specs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--mr-s2);border-block:1px solid var(--mr-line);padding-block:var(--mr-s3)}
.mr-specs dt{font-size:var(--mr-fs-xs);color:var(--mr-muted);text-transform:uppercase;letter-spacing:.08em;font-weight:600}
.mr-specs dd{font-weight:700;font-size:var(--mr-fs-sm);color:var(--mr-ink);overflow-wrap:anywhere}
.mr-bike__desc{color:var(--mr-muted);font-size:var(--mr-fs-sm);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.mr-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-d) var(--mr-ease)}
.mr-more[data-open="true"]{grid-template-rows:1fr}
.mr-more>div{overflow:hidden;min-height:0}
.mr-more dl{display:grid;gap:var(--mr-s2);background:var(--mr-paper);padding:var(--mr-s3);font-size:var(--mr-fs-sm)}
.mr-more dl div{display:flex;justify-content:space-between;gap:var(--mr-s3)}
.mr-more dt{color:var(--mr-muted)}
.mr-more dd{font-weight:700;color:var(--mr-ink);text-align:right}
.mr-bike__cta{margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:var(--mr-s2)}
.mr-bike__cta .mr-btn{padding:0 var(--mr-s2)}

/* rates */
.mr-rates-grid{display:grid;gap:var(--mr-s5);margin-top:var(--mr-s6);grid-template-columns:minmax(0,1fr)}
.mr-block{background:#fff;border:1px solid var(--mr-line);padding:var(--mr-s4);color:var(--mr-ink)}
.mr-block h3{font-size:var(--mr-fs-lg);margin-bottom:var(--mr-s3);display:flex;align-items:center;gap:var(--mr-s2);color:var(--mr-ink)}
.mr-block h3 .mr-icon{color:var(--mr-red)}
.mr-stack{display:grid;gap:var(--mr-s5);align-content:start}
.mr-checks{display:grid;gap:var(--mr-s3)}
.mr-checks li{display:grid;grid-template-columns:24px minmax(0,1fr);gap:var(--mr-s3);padding-bottom:var(--mr-s3);border-bottom:1px solid var(--mr-line)}
.mr-checks li:last-child{border-bottom:0;padding-bottom:0}
.mr-checks .mr-icon{color:var(--mr-blue-deep);width:22px;height:22px}
.mr-checks strong{display:block;color:var(--mr-ink)}
.mr-checks span{color:var(--mr-muted);font-size:var(--mr-fs-sm)}
.mr-price{display:grid}
.mr-price li{display:flex;justify-content:space-between;gap:var(--mr-s3);padding:var(--mr-s2) 0;border-bottom:1px solid var(--mr-line);font-size:var(--mr-fs-sm)}
.mr-price li:last-child{border-bottom:0}
.mr-price b{font-weight:800;white-space:nowrap}
.mr-policy{display:grid;gap:var(--mr-s3);font-size:var(--mr-fs-sm);color:var(--mr-muted)}
.mr-policy strong{color:var(--mr-ink)}
.mr-table{width:100%;border-collapse:collapse;background:#fff;color:var(--mr-ink);border-top:4px solid var(--mr-ink)}
.mr-table th,.mr-table td{text-align:left;padding:var(--mr-s3);border-bottom:1px solid var(--mr-line);vertical-align:top}
.mr-table thead th{font-size:var(--mr-fs-xs);letter-spacing:.12em;text-transform:uppercase;color:var(--mr-muted);background:var(--mr-white)}
.mr-table tbody th{font-weight:700}
.mr-table tbody th small{display:block;font-weight:500;color:var(--mr-muted);font-size:var(--mr-fs-xs)}
.mr-table .mr-rate{font-size:var(--mr-fs-lg);display:block;color:var(--mr-ink)}
.mr-table .mr-save{font-size:var(--mr-fs-xs);font-weight:700;color:var(--mr-blue-deep)}
@media(max-width:767px){
.mr-table,.mr-table tbody,.mr-table tr,.mr-table th,.mr-table td{display:block}
.mr-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.mr-table tr{border-bottom:1px solid var(--mr-line);padding:var(--mr-s2) 0}
.mr-table th,.mr-table td{border:0;padding:var(--mr-s2) var(--mr-s3)}
.mr-table td{display:flex;justify-content:space-between;align-items:baseline;gap:var(--mr-s3)}
.mr-table td::before{content:attr(data-label);font-size:var(--mr-fs-xs);letter-spacing:.1em;text-transform:uppercase;color:var(--mr-muted);font-weight:700}
.mr-table td>span{text-align:right}
}
@media(min-width:1024px){.mr-rates-grid{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}}

/* requirements */
.mr-req{display:grid;grid-template-columns:minmax(0,1fr);border-top:1px solid var(--mr-hair)}
.mr-req li{display:grid;grid-template-columns:72px minmax(0,1fr);gap:var(--mr-s3);padding:var(--mr-s4) 0;border-bottom:1px solid var(--mr-hair)}
.mr-req__n{font-size:3rem;color:var(--mr-yellow);line-height:.9}
.mr-req h3{font-size:var(--mr-fs-lg);margin-bottom:var(--mr-s1);color:var(--mr-fg)}
.mr-req p{color:var(--mr-fg-muted);font-size:var(--mr-fs-sm)}
@media(min-width:768px){
.mr-req{grid-template-columns:repeat(2,minmax(0,1fr))}
.mr-req li{padding:var(--mr-s5) var(--mr-s4) var(--mr-s5) 0}
.mr-req li:nth-child(even){padding-left:var(--mr-s4);border-left:1px solid var(--mr-hair)}
}
@media(min-width:1024px){
.mr-req{grid-template-columns:repeat(3,minmax(0,1fr))}
.mr-req li:nth-child(even){border-left:0;padding-left:0}
.mr-req li:not(:nth-child(3n+1)){border-left:1px solid var(--mr-hair);padding-left:var(--mr-s4)}
}

/* why us */
.mr-why{display:grid;gap:var(--mr-s6);grid-template-columns:minmax(0,1fr)}
.mr-why__lead{display:grid;gap:var(--mr-s5);align-content:start}
.mr-why__lead h2{font-size:clamp(2rem,6vw,3.25rem);color:var(--mr-fg)}
.mr-why__lead h2 em{font-style:inherit;color:var(--mr-em)}
.mr-why__list li{display:grid;grid-template-columns:48px minmax(0,1fr);gap:var(--mr-s3);padding:var(--mr-s4) 0;border-bottom:1px solid var(--mr-hair)}
.mr-why__list li:first-child{border-top:1px solid var(--mr-hair)}
.mr-why__ic{width:48px;height:48px;display:flex;align-items:center;justify-content:center;background:var(--mr-ink);color:var(--mr-yellow);transform:skewX(-10deg)}
.mr-why__ic .mr-icon{transform:skewX(10deg)}
.mr-why__list h3{font-size:var(--mr-fs-lg);color:var(--mr-fg)}
.mr-why__list p{color:var(--mr-fg-muted);font-size:var(--mr-fs-sm)}
@media(min-width:1024px){.mr-why{grid-template-columns:minmax(0,5fr) minmax(0,7fr);column-gap:var(--mr-s8)}}

/* how it works */
.mr-steps{position:relative}
.mr-steps__line{position:absolute;left:23px;top:24px;bottom:24px;width:4px;background:var(--mr-line)}
.mr-steps__fill{position:absolute;inset:0;background:var(--mr-red);transform-origin:top;transform:scaleY(var(--mr-p,1))}
.mr-steps ol{position:relative;display:grid;gap:var(--mr-s5)}
.mr-step{display:grid;grid-template-columns:48px minmax(0,1fr);gap:var(--mr-s4)}
.mr-step__n{width:48px;height:48px;display:flex;align-items:center;justify-content:center;background:var(--mr-red);color:var(--mr-on-red);font-size:var(--mr-fs-lg);transform:skewX(-10deg)}
.mr-step__n>span{transform:skewX(10deg)}
.mr-step h3{font-size:var(--mr-fs-lg);margin-bottom:var(--mr-s1);color:var(--mr-ink)}
.mr-step p{color:var(--mr-muted);font-size:var(--mr-fs-sm)}
.mr-step .mr-icon{color:var(--mr-blue-deep);margin-bottom:var(--mr-s2)}
@media(min-width:768px){
.mr-steps__line{left:0;right:0;top:22px;bottom:auto;width:auto;height:4px}
.mr-steps__fill{transform-origin:left;transform:scaleX(var(--mr-p,1))}
.mr-steps ol{grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--mr-s4)}
.mr-step{grid-template-columns:minmax(0,1fr);gap:var(--mr-s4);align-content:start}
.mr-step__n{justify-self:start}
}

/* about */
.mr-about{display:grid;gap:var(--mr-s6);grid-template-columns:minmax(0,1fr);align-items:center}
.mr-about__text{display:grid;gap:var(--mr-s3)}
.mr-about__text p{color:var(--mr-fg-muted);max-width:62ch}
.mr-about__pillars{display:grid;gap:var(--mr-s3);margin-top:var(--mr-s2)}
.mr-about__pillars li{display:grid;grid-template-columns:24px minmax(0,1fr);gap:var(--mr-s3);color:#fff}
.mr-about__pillars .mr-icon{color:var(--mr-yellow)}
.mr-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:var(--mr-s7);border-top:1px solid var(--mr-hair)}
.mr-stats li{padding:var(--mr-s4) var(--mr-s3) var(--mr-s4) 0}
.mr-stats li:nth-child(even){padding-left:var(--mr-s3);border-left:1px solid var(--mr-hair)}
.mr-stats strong{display:block;font-size:clamp(2.25rem,8vw,3.5rem);color:#fff}
.mr-stats span{color:var(--mr-fg-muted);font-size:var(--mr-fs-sm)}
@media(min-width:768px){
.mr-about{grid-template-columns:minmax(0,6fr) minmax(0,5fr);column-gap:var(--mr-s7)}
.mr-stats{grid-template-columns:repeat(4,minmax(0,1fr))}
.mr-stats li:not(:first-child){border-left:1px solid var(--mr-hair);padding-left:var(--mr-s4)}
}

/* testimonials */
.mr-testi{display:grid;gap:var(--mr-s4);grid-template-columns:minmax(0,1fr)}
.mr-feature{background:var(--mr-ink);color:#fff;padding:var(--mr-s5);display:grid;gap:var(--mr-s4);align-content:space-between;border-left:8px solid var(--mr-red)}
.mr-feature blockquote{font-size:var(--mr-fs-lg);line-height:1.45;color:#fff;font-weight:500;padding:var(--mr-s3) var(--mr-s1)}
.mr-feature__meta{display:flex;flex-wrap:wrap;gap:var(--mr-s3);align-items:center;color:var(--mr-dark-muted);font-size:var(--mr-fs-sm)}
.mr-feature__meta strong{color:#fff;display:block}
.mr-stars{display:inline-flex;gap:2px;color:var(--mr-yellow)}
.mr-stars svg{width:18px;height:18px;fill:currentColor}
.mr-av{width:48px;height:48px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:var(--mr-fs-sm);transform:skewX(-10deg)}
.mr-av>span{transform:skewX(10deg)}
.mr-av--0{background:var(--mr-red);color:var(--mr-on-red)}
.mr-av--1{background:var(--mr-blue-deep);color:#fff}
.mr-av--2{background:var(--mr-yellow);color:var(--mr-on-yellow)}
.mr-av--3{background:#fff;color:var(--mr-ink);border:2px solid var(--mr-ink)}
.mr-thumbs{display:grid;gap:var(--mr-s2);grid-template-columns:minmax(0,1fr)}
.mr-thumb{display:flex;align-items:center;gap:var(--mr-s3);min-height:64px;padding:var(--mr-s2) var(--mr-s3);background:#fff;color:var(--mr-ink);border:1px solid var(--mr-line);transition:background var(--mr-d) var(--mr-ease),color var(--mr-d) var(--mr-ease)}
.mr-thumb small{display:block;color:var(--mr-muted);font-size:var(--mr-fs-xs)}
.mr-root .mr-thumb:hover{background:var(--mr-paper);color:var(--mr-ink)}
.mr-root .mr-thumb[aria-pressed="true"]{background:var(--mr-ink);color:#fff;border-color:var(--mr-ink)}
.mr-root .mr-thumb[aria-pressed="true"] small{color:var(--mr-dark-muted)}
@media(min-width:1024px){.mr-testi{grid-template-columns:minmax(0,8fr) minmax(0,4fr)}.mr-feature{padding:var(--mr-s6)}.mr-feature blockquote{font-size:var(--mr-fs-xl)}}

/* faq */
.mr-faq{display:grid;gap:var(--mr-s5);grid-template-columns:minmax(0,1fr)}
.mr-faq__list{display:grid;gap:var(--mr-s3);align-content:start}
.mr-faq__item{background:#fff;border:1px solid var(--mr-line)}
.mr-faq__q{display:flex;width:100%;align-items:center;justify-content:space-between;gap:var(--mr-s3);min-height:64px;padding:var(--mr-s3) var(--mr-s4);background:#fff;color:var(--mr-ink);font-weight:700;transition:background var(--mr-d) var(--mr-ease),color var(--mr-d) var(--mr-ease)}
.mr-root .mr-faq__q:hover{background:var(--mr-paper);color:var(--mr-ink)}
.mr-root .mr-faq__q[aria-expanded="true"]{background:var(--mr-ink);color:#fff}
.mr-faq__q .mr-icon{transition:transform var(--mr-d) var(--mr-ease)}
.mr-faq__q[aria-expanded="true"] .mr-icon{transform:rotate(45deg)}
.mr-faq__a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-d) var(--mr-ease)}
.mr-faq__a[data-open="true"]{grid-template-rows:1fr}
.mr-faq__a>div{overflow:hidden;min-height:0}
.mr-faq__a p{padding:var(--mr-s2) var(--mr-s4) var(--mr-s5);color:var(--mr-muted)}
@media(min-width:1024px){.mr-faq{grid-template-columns:minmax(0,4fr) minmax(0,8fr);column-gap:var(--mr-s7)}.mr-faq__side{position:sticky;top:96px;align-self:start}.mr-faq__side .mr-sh{margin-bottom:var(--mr-s4)}}

/* contact */
.mr-banner{position:relative;margin-bottom:var(--mr-s5);--mr-ar:21/8}
.mr-banner__txt{position:absolute;left:0;right:0;bottom:0;z-index:var(--mr-z-raised);padding:var(--mr-s4);background:linear-gradient(0deg,rgba(11,12,18,.9),rgba(11,12,18,0));color:#fff;font-weight:700}
.mr-info{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));background:var(--mr-paper);border-top:4px solid var(--mr-red);margin-bottom:var(--mr-s5)}
.mr-info>div{display:grid;grid-template-columns:24px minmax(0,1fr);gap:var(--mr-s3);padding:var(--mr-s4);border-bottom:1px solid var(--mr-line);color:var(--mr-ink);font-size:var(--mr-fs-sm)}
.mr-info .mr-icon{color:var(--mr-red)}
.mr-info strong{display:block;font-size:var(--mr-fs-xs);letter-spacing:.12em;text-transform:uppercase;color:var(--mr-muted)}
.mr-info a{color:var(--mr-ink);font-weight:600;overflow-wrap:anywhere}
.mr-info a:hover{color:var(--mr-red)}
.mr-cgrid{display:grid;gap:var(--mr-s5);grid-template-columns:minmax(0,1fr)}
.mr-form{background:var(--mr-paper);color:var(--mr-ink);padding:var(--mr-s4);display:grid;gap:var(--mr-s3);border:1px solid var(--mr-line)}
.mr-form h3{font-size:var(--mr-fs-xl);color:var(--mr-ink)}
.mr-field{display:grid;gap:6px}
.mr-field label{font-size:var(--mr-fs-sm);font-weight:700;color:var(--mr-ink)}
.mr-field input,.mr-field select,.mr-field textarea{width:100%;min-height:48px;padding:10px 14px;background:#fff;color:var(--mr-ink);border:2px solid var(--mr-input-border);border-radius:var(--mr-r-sm);font:inherit;font-size:var(--mr-fs-md);appearance:none;-webkit-appearance:none}
.mr-field textarea{min-height:120px;resize:vertical}
.mr-field select{background-image:linear-gradient(45deg,transparent 50%,#0B0C12 50%),linear-gradient(135deg,#0B0C12 50%,transparent 50%);background-position:calc(100% - 20px) 21px,calc(100% - 14px) 21px;background-size:6px 6px;background-repeat:no-repeat;padding-right:40px}
.mr-field select option{background:#fff;color:#0B0C12}
.mr-field input::placeholder,.mr-field textarea::placeholder{color:#667289;opacity:1}
.mr-field input:focus,.mr-field select:focus,.mr-field textarea:focus{border-color:var(--mr-blue-deep);outline:3px solid var(--mr-blue-deep);outline-offset:1px}
.mr-fgrid{display:grid;gap:var(--mr-s3);grid-template-columns:minmax(0,1fr)}
.mr-mapbox{position:relative;isolation:isolate;z-index:var(--mr-z-base);height:420px;border:3px solid var(--mr-ink);box-shadow:var(--mr-shadow-2);background:var(--mr-stage);min-height:320px}
.mr-map{position:absolute;inset:0}
.mr-root .mr-map .leaflet-tile-pane{filter:saturate(.75) hue-rotate(-6deg) contrast(1.03)}
.mr-root .mr-map .leaflet-popup-content-wrapper{background:#fff;color:#0B0C12;border-radius:var(--mr-r-sm)}
.mr-root .mr-map .leaflet-popup-tip{background:#fff}
.mr-root .mr-map .leaflet-popup-content{margin:12px 14px;color:#0B0C12;font-size:14px;line-height:1.4}
.mr-root .mr-map .leaflet-container a{color:#0B4FC2}
.mr-root .mr-map .leaflet-control-attribution{color:#0B0C12;background:rgba(255,255,255,.85)}
.mr-pin{background:none;border:0}
@media(min-width:768px){.mr-info{grid-template-columns:repeat(4,minmax(0,1fr))}.mr-info>div{border-bottom:0;border-left:1px solid var(--mr-line)}.mr-info>div:first-child{border-left:0}.mr-fgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.mr-form{padding:var(--mr-s5)}}
@media(min-width:1024px){.mr-cgrid{grid-template-columns:minmax(0,6fr) minmax(0,6fr)}.mr-mapbox{height:100%;min-height:520px}}

/* footer */
.mr-footer{padding-top:var(--mr-s7);color:#fff}
.mr-footer__grid{display:grid;gap:var(--mr-s6);grid-template-columns:minmax(0,1fr);padding-bottom:var(--mr-s6)}
.mr-footer__brand{display:grid;gap:var(--mr-s3);align-content:start;max-width:420px}
.mr-footer__brand p,.mr-footer__brand a{color:var(--mr-dark-muted);font-size:var(--mr-fs-sm)}
.mr-footer a:hover{color:var(--mr-yellow)}
.mr-footer__brand .mr-logo img{height:64px;width:64px}
.mr-footer__links{display:grid;gap:var(--mr-s5);grid-template-columns:repeat(2,minmax(0,1fr))}
.mr-footer h4{font-size:var(--mr-fs-xs);letter-spacing:.16em;text-transform:uppercase;color:var(--mr-yellow);margin-bottom:var(--mr-s2)}
.mr-footer li a{display:inline-flex;align-items:center;min-height:36px;color:#fff;font-size:var(--mr-fs-sm)}
.mr-social{display:flex;gap:var(--mr-s2)}
.mr-root .mr-social a{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border:2px solid #fff;color:#fff;transition:background var(--mr-d) var(--mr-ease),color var(--mr-d) var(--mr-ease)}
.mr-root .mr-social a:hover{background:#fff;color:var(--mr-ink)}
.mr-copy{border-top:1px solid rgba(255,255,255,.2);padding-block:var(--mr-s4);color:var(--mr-dark-muted);font-size:var(--mr-fs-xs)}
@media(min-width:768px){.mr-footer__grid{grid-template-columns:minmax(0,5fr) minmax(0,7fr);column-gap:var(--mr-s7)}.mr-footer__links{grid-template-columns:repeat(3,minmax(0,1fr))}}

@keyframes mr-fade{from{opacity:0}to{opacity:1}}
@keyframes mr-load{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes mr-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes mr-slide{from{transform:translateY(110%)}to{transform:none}}
@keyframes mr-bike{from{opacity:0;transform:translateX(48px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){
.mr-root *,.mr-root *::before,.mr-root *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
.mr-js .mr-reveal,.mr-js:not(.mr-go) .mr-anim,.mr-js:not(.mr-go) .mr-line>span{opacity:1!important;transform:none!important}
.mr-root .mr-loader{transition:opacity 200ms linear!important}
}
`;

// ===== DATA =====
type Category = "Scooter" | "Underbone" | "Big Bike";
interface Bike {
  id: string;
  name: string;
  category: Category;
  cc: number;
  trans: string;
  fuel: string;
  rate: number;
  desc: string;
  best: string;
  deposit: number;
  riders: string;
}
const BIKES: Bike[] = [
  { id: "bike-1", name: "City Scooter 125", category: "Scooter", cc: 125, trans: "Automatic", fuel: "Gasoline", rate: 500, desc: "Light, easy automatic for city streets and short hops. Under-seat storage fits a helmet or day bag.", best: "Solo riders, daily commutes", deposit: 3000, riders: "1 to 2" },
  { id: "bike-2", name: "Maxi Scooter 155", category: "Scooter", cc: 155, trans: "Automatic", fuel: "Gasoline", rate: 650, desc: "Roomier seat and steadier ride for two. A comfortable pick for longer day trips out of the city.", best: "Couples, weekend trips", deposit: 3000, riders: "2" },
  { id: "bike-3", name: "Underbone 115", category: "Underbone", cc: 115, trans: "Manual 4-speed", fuel: "Gasoline", rate: 600, desc: "Tough, fuel-sipping everyday bike for narrow streets and rougher roads. Simple to ride and easy to park.", best: "Errands, budget travel", deposit: 3000, riders: "1 to 2" },
  { id: "bike-4", name: "Sport Underbone 150", category: "Underbone", cc: 150, trans: "Manual 6-speed", fuel: "Gasoline", rate: 750, desc: "A livelier underbone with a sportier stance and extra pull for provincial roads and hills.", best: "Confident riders, day tours", deposit: 3000, riders: "1 to 2" },
  { id: "bike-5", name: "Touring Big Bike 400", category: "Big Bike", cc: 400, trans: "Manual 6-speed", fuel: "Gasoline", rate: 1800, desc: "Stable, comfortable big bike built for highway miles. Requires a motorcycle license with full endorsement.", best: "Long road trips", deposit: 10000, riders: "1 to 2" },
  { id: "bike-6", name: "Naked Big Bike 650", category: "Big Bike", cc: 650, trans: "Manual 6-speed", fuel: "Gasoline", rate: 2400, desc: "Upright, torquey and easy to handle for experienced riders who want real power on weekend rides.", best: "Experienced weekend riders", deposit: 10000, riders: "1 to 2" },
];
const MIN_RATE = Math.min(...BIKES.map((b) => b.rate));

interface RateRow { category: Category; daily: number; weekly: number; monthly: number; deposit: number; models: string }
const RATE_ROWS: RateRow[] = [
  { category: "Scooter", daily: 500, weekly: 3100, monthly: 11000, deposit: 3000, models: "City Scooter 125, Maxi Scooter 155" },
  { category: "Underbone", daily: 600, weekly: 3700, monthly: 13500, deposit: 3000, models: "Underbone 115, Sport Underbone 150" },
  { category: "Big Bike", daily: 1800, weekly: 11000, monthly: 38000, deposit: 10000, models: "Touring 400, Naked 650" },
];
const INCLUSIONS = [
  { t: "Helmet", d: "One sanitized helmet per rider, sized at pickup." },
  { t: "Basic roadside assistance", d: "Call us for flat tires or a stall within Metro Manila and nearby." },
  { t: "Mileage terms", d: "150 km per day included. PHP 5 per extra kilometer." },
  { t: "Phone holder", d: "Fitted to the handlebar so navigation stays in view." },
  { t: "Rain gear", d: "A poncho comes with every rental during the wet season." },
  { t: "Pickup walkthrough", d: "We note fuel level and condition together, then hand over the keys." },
];
const ADDONS = [
  { t: "Extra helmet", p: "PHP 100 / day" },
  { t: "Delivery or pickup (Metro Manila)", p: "PHP 300 / way" },
  { t: "Top box", p: "PHP 150 / day" },
  { t: "Additional rider on license", p: "PHP 200 / rental" },
];
const REQS = [
  { t: "Valid driver's license", d: "A Philippine license or an International Driving Permit that covers motorcycles. Minimum age 18 for scooters and underbones, 21 for big bikes." },
  { t: "Government ID", d: "One valid government-issued photo ID. We note the details on the rental sheet." },
  { t: "Passport for foreign guests", d: "Bring your passport and a valid entry stamp or visa page for our records." },
  { t: "Security deposit", d: "PHP 3,000 for scooters and underbones, PHP 10,000 for big bikes. Refunded in full after a clean return inspection." },
  { t: "Payment methods", d: "Cash, GCash, or bank transfer. The rental fee is settled at pickup together with the deposit." },
  { t: "Return condition", d: "Return on time, with the helmet and keys, at the same fuel level. Report any scratches or damage right away." },
];
const WHY = [
  { icon: "wallet" as const, t: "Affordable rates", d: "Daily rates from PHP 500, with weekly and monthly discounts posted openly. No hidden fees." },
  { icon: "wrench" as const, t: "Well-maintained motorcycles", d: "Every bike is checked before each rental: brakes, tires, lights, chain and oil." },
  { icon: "key" as const, t: "Easy process", d: "Send an inquiry, confirm with us, bring your documents, and ride out." },
  { icon: "calendar" as const, t: "Flexible rental options", d: "Rent by the day, the week, or the month, with delivery available in Metro Manila." },
  { icon: "phone" as const, t: "Real customer support", d: "A person answers your calls and messages, from pickup to return." },
];
const STEPS = [
  { icon: "helmet" as const, t: "Choose your motorcycle", d: "Browse the fleet and pick the bike that fits your route, riders and budget." },
  { icon: "mail" as const, t: "Send us an inquiry", d: "Tell us the bike, your dates and your questions using the form below." },
  { icon: "phone" as const, t: "Confirm details with the shop", d: "We reply with rates, requirements and pickup time so there are no surprises." },
  { icon: "key" as const, t: "Pick up your motorcycle", d: "Bring your documents, do the walkthrough with us, and take the keys." },
];
const STATS = [
  { to: 24, suffix: "", label: "Bikes in the fleet", dec: 0 },
  { to: 1800, suffix: "+", label: "Happy renters", dec: 0 },
  { to: 6, suffix: "", label: "Years operating", dec: 0 },
  { to: 4.9, suffix: "", label: "Average rating", dec: 1 },
];
interface Review { name: string; who: string; bike: string; length: string; rating: number; quote: string; initials: string }
const REVIEWS: Review[] = [
  { name: "Marielle S.", who: "Weekend rider, Quezon City", bike: "City Scooter 125", length: "3 days", rating: 5, initials: "MS", quote: "Pickup took ten minutes. The scooter was clean, the helmet fit, and the staff walked me through every scratch before I left." },
  { name: "Daniel K.", who: "Visitor from Singapore", bike: "Touring Big Bike 400", length: "5 days", rating: 5, initials: "DK", quote: "I rode south for four days and the bike never missed a beat. The deposit came back the moment I returned it." },
  { name: "Jerome A.", who: "Commuter, Las Piñas", bike: "Underbone 115", length: "1 month", rating: 5, initials: "JA", quote: "The monthly rate beat what I was paying for transport, and when a tire went flat they sorted it the same day." },
  { name: "Hannah L.", who: "Visitor from Australia", bike: "Maxi Scooter 155", length: "1 week", rating: 4, initials: "HL", quote: "Clear prices, honest advice on routes, and a bike that felt safe in traffic. I would rent again on my next trip." },
];
const FAQS = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Foreign guests need a passport and a valid license, either a home-country license that covers motorcycles or an International Driving Permit. A security deposit applies." },
  { q: "What happens if the bike breaks down?", a: "Call the shop number on your rental sheet. We give basic roadside assistance within Metro Manila and nearby areas, and swap the bike where we can. Breakdowns from normal wear are never charged to you." },
  { q: "Can I take the bike on a ferry?", a: "Short ferry crossings can be arranged. Tell us your route in your inquiry so we can approve it and note it on the rental sheet. Ferry fees are paid by the renter." },
  { q: "What if I return late?", a: "There is a 30-minute grace period. After that, a late fee of PHP 150 per hour applies, capped at one extra day rate after five hours. Message us early if your plans change." },
  { q: "Is there a mileage limit?", a: "Each rental includes 150 km per day. Extra kilometers are PHP 5 each. Weekly and monthly rentals pool the included mileage across the rental period." },
  { q: "How do I get my deposit back?", a: "We inspect the bike with you at return. If it is on time, at the same fuel level, and free of new damage, the deposit is refunded on the spot or by GCash within 24 hours." },
  { q: "How do I get a bike for my dates?", a: "Send an inquiry with the bike you like and your rental period. We reply with rates and requirements, and confirm the details with you before pickup." },
];
const CONTACT = {
  name: "R&M Rental and Transport Services",
  address: "Alabang-Zapote Road, Las Piñas City, Metro Manila",
  phone: "+63 917 555 0142",
  email: "hello@rmrentalandtransport.ph",
  hours: "Daily, 8 AM to 8 PM",
};
const NAV = [
  { id: "home", label: "Home" },
  { id: "fleet", label: "Our Motorcycles" },
  { id: "rates", label: "Rates & Requirements" },
  { id: "how", label: "How It Works" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

function fmt(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function bikeImg(id: string): ImgCfg {
  return MOTORCYCLE_IMAGES[id];
}

// ===== HOOKS =====
function useReducedMotion(): boolean {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const on = () => setR(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}
function useInView(ref: { current: HTMLElement | null }): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}
function useScrolled(limit: number): boolean {
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > limit);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [limit]);
  return s;
}
function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
}

// ===== ICONS =====
const PATHS = {
  helmet: "M3 14a9 9 0 0 1 18 0v4a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5z M10 11h11",
  key: "M7.5 15.5a4 4 0 1 1 4-4L20 12v3h-3v3h-3v-3h-2.5",
  fuel: "M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15 M3 20h13 M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3 M7 8h5",
  license: "M3 6h18v12H3z M7 11h5 M7 14h3 M15 11a1.5 1.5 0 1 0 0 .01 M13 15.5h4",
  calendar: "M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4",
  pin: "M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  wrench: "M15 5a4 4 0 0 0 4.7 5.4L10 20a2 2 0 0 1-3-3l9.6-9.7A4 4 0 0 0 15 5z",
  shield: "M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z M9 12l2 2 4-4",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2",
  check: "M4 12.5l5 5L20 6.5",
  arrow: "M4 12h15 M13 6l6 6-6 6",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  plus: "M12 5v14 M5 12h14",
  menu: "M4 7h16 M4 12h16 M4 17h16",
  close: "M6 6l12 12 M18 6L6 18",
  wallet: "M3 7h15a3 3 0 0 1 3 3v8H6a3 3 0 0 1-3-3z M3 7l12-3v3 M16 13.5h2",
  facebook: "M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M17.5 6.5h.01",
};
type IconName = keyof typeof PATHS;
function Icon({ name }: { name: IconName }) {
  return (
    <svg className="mr-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name].split(" M").map((d, i) => (
        <path key={i} d={i === 0 ? d : "M" + d} />
      ))}
    </svg>
  );
}
function Stars({ n }: { n: number }) {
  return (
    <span className="mr-stars">
      <span className="mr-vh">Rated {n} out of 5</span>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true" style={{ opacity: i < n ? 1 : 0.3 }}>
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9z" />
        </svg>
      ))}
    </span>
  );
}

// ===== SMALL HELPERS =====
// Scroll reveal: visible by default, hidden state only after JS adds .mr-js
function Reveal({ children, i = 0, className = "" }: { children: ReactNode; i?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return (
    <div ref={ref} className={`mr-reveal ${seen ? "mr-in" : ""} ${className}`} style={{ ["--mr-i" as string]: i }}>
      {children}
    </div>
  );
}
function Counter({ to, dec = 0, suffix = "" }: { to: number; dec?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref);
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!seen || reduce) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduce, to]);
  return (
    <span ref={ref} className="mr-tab">
      {fmt(Math.round(v * Math.pow(10, dec)) / Math.pow(10, dec) === v ? Number(v.toFixed(0)) : 0) && v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))(?<!\.\d*)/g, ",")}
      {suffix}
    </span>
  );
}
function Photo({ cfg, w, h, eager = false, className = "", alt }: { cfg: ImgCfg; w: number; h: number; eager?: boolean; className?: string; alt: string }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`mr-photo ${className}`}>
      {bad ? (
        <div className="mr-imgfail" role="img" aria-label={alt}>{cfg.label}</div>
      ) : (
        <img
          src={cfg.url}
          alt={alt}
          width={w}
          height={h}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          {...(eager ? ({ fetchPriority: "high" } as object) : {})}
          onError={() => setBad(true)}
        />
      )}
    </div>
  );
}
function FleetImg({ id, eager = false }: { id: string; eager?: boolean }) {
  const cfg = bikeImg(id);
  const [bad, setBad] = useState(false);
  const alt = cfg.label.split(" - ")[1] ?? "Rental motorcycle";
  return (
    <div className="mr-fleetimg">
      {bad ? (
        <div className="mr-imgfail" role="img" aria-label={alt}>{cfg.label}</div>
      ) : (
        <img
          src={cfg.url}
          alt={`${alt} available for rent`}
          width={1200}
          height={900}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          {...(eager ? ({ fetchPriority: "high" } as object) : {})}
          onError={() => setBad(true)}
        />
      )}
    </div>
  );
}
function StageArt() {
  const cfg = SITE_IMAGES.heroBike;
  const [bad, setBad] = useState(false);
  if (bad) {
    return (
      <div className="mr-imgfail" role="img" aria-label="Rental scooter ready for pickup">{cfg.label}</div>
    );
  }
  return (
    <img
      className="mr-stage__art"
      src={cfg.url}
      alt="City scooter from the rental fleet, parked and ready for pickup"
      width={1600}
      height={1067}
      loading="eager"
      decoding="async"
      {...({ fetchPriority: "high" } as object)}
      onError={() => setBad(true)}
    />
  );
}
interface BtnProps {
  variant: "primary" | "dark" | "light";
  children: ReactNode;
  to?: string;
  full?: boolean;
  small?: boolean;
  onClick?: () => void;
  extra?: ButtonHTMLAttributes<HTMLButtonElement>;
}
function Btn({ variant, children, to, full, small, onClick, extra }: BtnProps) {
  const cls = `mr-btn mr-btn--${variant}${full ? " mr-btn--full" : ""}${small ? " mr-btn--sm" : ""}`;
  const inner = <span className="mr-btn__in">{children}</span>;
  if (to) {
    return (
      <a
        className={cls}
        href={`#${to}`}
        onClick={(e) => {
          e.preventDefault();
          goTo(to);
          if (onClick) onClick();
        }}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} {...extra}>
      {inner}
    </button>
  );
}
function SectionHeader({ layout, num, eyebrow, title, intro }: { layout: "left" | "split" | "rail" | "stacked"; num: string; eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className={`mr-sh mr-sh--${layout}`}>
      <p className="mr-eyebrow">{num} / {eyebrow}</p>
      <h2 className="mr-h2 mr-display">{title}</h2>
      {intro ? <p className="mr-intro">{intro}</p> : null}
    </div>
  );
}

// ===== HEADER (two-tier nav + slide-out menu) =====
function Header() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    burger.current?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const root = panel.current;
    const focusables = () => Array.from(root?.querySelectorAll<HTMLElement>("a[href],button") ?? []);
    focusables()[0]?.focus();
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
      if (e.key === "Tab") {
        const f = focusables();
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
      }
    };
    document.addEventListener("keydown", on);
    return () => document.removeEventListener("keydown", on);
  }, [open]);
  const link = (id: string, cls: string, label: string) => (
    <a
      key={id}
      className={cls}
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        setOpen(false);
        goTo(id);
      }}
    >
      {label}
    </a>
  );
  return (
    <>
      <header className={`mr-header mr-dark ${scrolled ? "mr-scrolled" : ""}`}>
        <div className="mr-utility">
          <div className="mr-wrap">
            <span>Open {CONTACT.hours.toLowerCase()}</span>
            <span className="mr-utility__loc">Pickup: {CONTACT.address}</span>
            <a href="tel:+639175550142">Call {CONTACT.phone}</a>
          </div>
        </div>
        <div className="mr-bar">
          <div className="mr-wrap mr-bar__in">
            <a className="mr-logo" href="#home" aria-label="R&M Rental and Transport Services, home" onClick={(e) => { e.preventDefault(); goTo("home"); }}>
              <img src={LOGO.url} alt="R&M Rental and Transport Services logo" width={1024} height={1024} decoding="async" />
            </a>
            <nav className="mr-nav" aria-label="Main">
              {NAV.map((n) => link(n.id, "", n.label))}
            </nav>
            <div className="mr-bar__cta">
              <Btn variant="primary" to="contact" small>Contact Us</Btn>
            </div>
            <button ref={burger} type="button" className="mr-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>
      <div className="mr-menu-back" data-open={open} onClick={close} aria-hidden="true" />
      <div ref={panel} className="mr-menu" data-open={open} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="mr-menu__top">
          <button type="button" className="mr-iconbtn" aria-label="Close menu" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Mobile">{NAV.map((n) => link(n.id, "mr-menu__link", n.label))}</nav>
        <Btn variant="primary" to="contact" full onClick={() => setOpen(false)}>Contact Us</Btn>
        <p className="mr-menu__phone">{CONTACT.phone} - {CONTACT.hours}</p>
      </div>
    </>
  );
}

// ===== HERO =====
const TRUST: { icon: IconName; t: string }[] = [
  { icon: "helmet", t: "Helmet included" },
  { icon: "shield", t: "No hidden fees" },
  { icon: "clock", t: "Pickup from 8 AM" },
  { icon: "calendar", t: `Daily rates from PHP ${fmt(MIN_RATE)}` },
];
function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || rm) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (window.scrollY < 1200) el.style.setProperty("--mr-py", String(window.scrollY));
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  const idx = (n: number) => ({ ["--mr-i" as string]: n });
  return (
    <section id="home" ref={ref} className="mr-hero" aria-label="Welcome">
      <div className="mr-wrap mr-hero__grid">
        <div className="mr-hero__text">
          <p className="mr-eyebrow mr-anim" style={idx(0)}>Motorcycle rental / Las Piñas, Metro Manila</p>
          <h1 className="mr-display">
            <span className="mr-line" style={idx(1)}><span>Helmet on.</span></span>
            <span className="mr-line" style={idx(2)}><span>Keys in hand.</span></span>
            <span className="mr-line mr-line--hl" style={idx(3)}><span>Go ride.</span></span>
          </h1>
          <p className="mr-hero__desc mr-anim" style={idx(4)}>
            Scooters, underbones and big bikes for visitors, commuters and weekend riders. Clear daily rates, a helmet with every rental, and pickup from 8 AM.
          </p>
        </div>
        <div className="mr-hero__stagecell">
          <div className="mr-stage mr-anim mr-anim--bike" style={idx(2)}>
            <div className="mr-stage__panel">
              <span className="mr-stage__num mr-display" aria-hidden="true">{MIN_RATE}</span>
              <div className="mr-stage__bike"><StageArt /></div>
            </div>
            <Photo cfg={SITE_IMAGES.hero} w={1000} h={750} eager className="mr-stage__photo" alt="Rental car and scooters parked and ready for pickup on a city street" />
            <div className="mr-stage__rate"><small>From</small><strong className="mr-display mr-tab">PHP {fmt(MIN_RATE)} / day</strong></div>
            <div className="mr-stage__chip"><Icon name="clock" />Pickup from 8 AM</div>
          </div>
        </div>
        <div className="mr-hero__cta mr-anim" style={idx(5)}>
          <Btn variant="primary" to="fleet" full>View Our Motorcycles</Btn>
          <Btn variant="dark" to="rates" full>Rates &amp; Requirements</Btn>
        </div>
      </div>
      <ul className="mr-wrap mr-trust mr-anim" style={idx(6)} aria-label="Why renters trust us">
        {TRUST.map((t) => (
          <li key={t.t}><Icon name={t.icon} />{t.t}</li>
        ))}
      </ul>
      <div className="mr-checker" aria-hidden="true" />
    </section>
  );
}

// ===== FLEET (snap-scroll strip) =====
function BikeCard({ bike }: { bike: Bike }) {
  const [open, setOpen] = useState(false);
  const pid = `mr-more-${bike.id}`;
  return (
    <article className="mr-bike" aria-label={bike.name}>
      <div className="mr-bike__stage">
        <FleetImg id={bike.id} />
        <span className="mr-bike__cat">{bike.category}</span>
        <span className="mr-bike__rate mr-tab">PHP {fmt(bike.rate)}<small> / day</small></span>
      </div>
      <div className="mr-bike__body">
        <h3 className="mr-display">{bike.name}</h3>
        <dl className="mr-specs">
          <div><dt>Engine</dt><dd>{bike.cc} cc</dd></div>
          <div><dt>Gearbox</dt><dd>{bike.trans}</dd></div>
          <div><dt>Fuel</dt><dd>{bike.fuel}</dd></div>
        </dl>
        <p className="mr-bike__desc">{bike.desc}</p>
        <div id={pid} className="mr-more" data-open={open} aria-hidden={!open}>
          <div>
            <dl>
              <div><dt>Best for</dt><dd>{bike.best}</dd></div>
              <div><dt>Riders</dt><dd>{bike.riders}</dd></div>
              <div><dt>Deposit</dt><dd>PHP {fmt(bike.deposit)}</dd></div>
            </dl>
          </div>
        </div>
        <div className="mr-bike__cta">
          <Btn variant="light" small onClick={() => setOpen((o) => !o)} extra={{ "aria-expanded": open, "aria-controls": pid }}>
            {open ? "Hide Details" : "View Details"}
          </Btn>
          <Btn variant="primary" small to="contact">Ask About This Bike</Btn>
        </div>
      </div>
    </article>
  );
}
function Fleet() {
  const cats = ["All", ...Array.from(new Set(BIKES.map((b) => b.category)))];
  const [cat, setCat] = useState("All");
  const strip = useRef<HTMLDivElement>(null);
  const list = BIKES.filter((b) => cat === "All" || b.category === cat);
  const pick = (c: string) => {
    setCat(c);
    strip.current?.scrollTo({ left: 0 });
  };
  const step = (dir: number) => {
    const el = strip.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 16), behavior: rm ? "auto" : "smooth" });
  };
  return (
    <section id="fleet" className="mr-sec mr-surface-white" aria-labelledby="mr-fleet-h">
      <div className="mr-wrap">
        <div id="mr-fleet-h">
          <SectionHeader layout="split" num="01" eyebrow="Our motorcycles" title={<>Pick the bike that <em>fits your route</em></>} intro="Every bike is serviced between rentals and handed over with a helmet. Daily rates are shown on each photo." />
        </div>
        <div className="mr-toolbar">
          <div className="mr-filters" role="group" aria-label="Filter by category">
            {cats.map((c) => (
              <button key={c} type="button" className="mr-chip" aria-pressed={cat === c} onClick={() => pick(c)}>
                <span>{c}</span>
              </button>
            ))}
          </div>
          <div className="mr-arrows">
            <button type="button" className="mr-iconbtn" aria-label="Previous motorcycles" onClick={() => step(-1)}><Icon name="left" /></button>
            <button type="button" className="mr-iconbtn" aria-label="Next motorcycles" onClick={() => step(1)}><Icon name="right" /></button>
          </div>
        </div>
        <div ref={strip} className="mr-strip" role="region" aria-label="Motorcycle fleet, scrollable" tabIndex={0}>
          {list.map((b) => (
            <BikeCard key={b.id} bike={b} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== RATES (spec-sheet table + blocks) =====
function Rates() {
  const save = (daily: number, total: number, days: number) => Math.round((1 - total / (daily * days)) * 100);
  return (
    <section id="rates" className="mr-sec mr-surface-paper" aria-labelledby="mr-rates-h">
      <div className="mr-wrap">
        <div id="mr-rates-h">
          <SectionHeader layout="left" num="02" eyebrow="Rental rates" title={<>Posted rates, <em>no surprises</em></>} intro="Rates are in Philippine pesos per bike. Weekly and monthly rentals cost less per day. Deposit is refunded at return." />
        </div>
        <table className="mr-table">
          <caption className="mr-vh">Rental rates by motorcycle category</caption>
          <thead>
            <tr><th scope="col">Category</th><th scope="col">Daily (from)</th><th scope="col">Weekly</th><th scope="col">Monthly</th><th scope="col">Deposit</th></tr>
          </thead>
          <tbody>
            {RATE_ROWS.map((r) => (
              <tr key={r.category}>
                <th scope="row">{r.category}<small>{r.models}</small></th>
                <td data-label="Daily"><span><b className="mr-rate mr-display mr-tab">PHP {fmt(r.daily)}</b></span></td>
                <td data-label="Weekly"><span><b className="mr-rate mr-display mr-tab">PHP {fmt(r.weekly)}</b><span className="mr-save">Save {save(r.daily, r.weekly, 7)}%</span></span></td>
                <td data-label="Monthly"><span><b className="mr-rate mr-display mr-tab">PHP {fmt(r.monthly)}</b><span className="mr-save">Save {save(r.daily, r.monthly, 30)}%</span></span></td>
                <td data-label="Deposit"><span><b className="mr-rate mr-display mr-tab">PHP {fmt(r.deposit)}</b></span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mr-rates-grid">
          <div className="mr-block">
            <h3 className="mr-display"><Icon name="shield" />What is included</h3>
            <ul className="mr-checks">
              {INCLUSIONS.map((i) => (
                <li key={i.t}><Icon name="check" /><div><strong>{i.t}</strong><span>{i.d}</span></div></li>
              ))}
            </ul>
          </div>
          <div className="mr-stack">
            <div className="mr-block">
              <h3 className="mr-display"><Icon name="wrench" />Optional add-ons</h3>
              <ul className="mr-price">
                {ADDONS.map((a) => (
                  <li key={a.t}><span>{a.t}</span><b className="mr-tab">{a.p}</b></li>
                ))}
              </ul>
            </div>
            <div className="mr-block">
              <h3 className="mr-display"><Icon name="fuel" />Fuel and late returns</h3>
              <div className="mr-policy">
                <p><strong>Fuel.</strong> Fuel level is noted at pickup. Return at the same level, or we refill at pump price plus a PHP 100 service fee.</p>
                <p><strong>Late return.</strong> 30-minute grace period, then PHP 150 per hour, capped at one extra day rate after five hours.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS (dark band, numerals) =====
function Requirements() {
  return (
    <section id="requirements" className="mr-sec mr-dark" aria-labelledby="mr-req-h">
      <div className="mr-wrap">
        <div id="mr-req-h">
          <SectionHeader layout="stacked" num="03" eyebrow="Requirements and terms" title={<>Bring these six things <em>and ride</em></>} intro="Simple terms, written down before you arrive, so pickup takes minutes." />
        </div>
        <ol className="mr-req">
          {REQS.map((r, i) => (
            <li key={r.t}>
              <span className="mr-req__n mr-display mr-tab" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div><h3 className="mr-display">{r.t}</h3><p>{r.d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ===== WHY CHOOSE US (statement + stacked list) =====
function WhyUs() {
  return (
    <section id="why" className="mr-sec mr-surface-white" aria-labelledby="mr-why-h">
      <div className="mr-wrap mr-why">
        <div className="mr-why__lead">
          <p className="mr-eyebrow">04 / Why choose us</p>
          <h2 id="mr-why-h" className="mr-display">Fair rates, <em>well-kept bikes,</em> and a person who picks up the phone.</h2>
          <Photo cfg={SITE_IMAGES.whyUs} w={1200} h={900} alt="A scooter parked on a narrow city street, ready for a renter" />
        </div>
        <ul className="mr-why__list">
          {WHY.map((w, i) => (
            <li key={w.t}>
              <Reveal i={i} className="mr-why__ic"><Icon name={w.icon} /></Reveal>
              <div><h3 className="mr-display">{w.t}</h3><p>{w.d}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS (line draws on scroll) =====
function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = () => {
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.75 - r.top) / Math.max(1, r.height);
      el.style.setProperty("--mr-p", String(Math.min(1, Math.max(0.04, p))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <section id="how" className="mr-sec mr-surface-paper" aria-labelledby="mr-how-h">
      <div className="mr-wrap">
        <div id="mr-how-h">
          <SectionHeader layout="rail" num="05" eyebrow="How it works" title={<>Four steps from inquiry <em>to keys</em></>} intro="No app and no account. Just a conversation with the shop, then pickup." />
        </div>
        <div ref={ref} className="mr-steps">
          <div className="mr-steps__line" aria-hidden="true"><div className="mr-steps__fill" /></div>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.t} className="mr-step">
                <span className="mr-step__n mr-display mr-tab"><span>{i + 1}</span></span>
                <div><Icon name={s.icon} /><h3 className="mr-display">{s.t}</h3><p>{s.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT (split + stats strip, cobalt band) =====
function About() {
  return (
    <section id="about" className="mr-sec mr-cobalt" aria-labelledby="mr-about-h">
      <div className="mr-wrap">
        <div className="mr-about">
          <div className="mr-about__text">
            <p className="mr-eyebrow">06 / About us</p>
            <h2 id="mr-about-h" className="mr-h2 mr-display">Built by riders in <em>Las Piñas</em></h2>
            <p>R&amp;M Rental and Transport Services began with a few scooters and one simple promise: rent honest bikes at honest prices. We still run it that way, with the same crew on the counter and in the garage.</p>
            <p>Our mission is to get you moving safely, whether you are a visitor exploring the south, a commuter beating traffic, or a weekend rider who wants a different view of the road.</p>
            <ul className="mr-about__pillars">
              <li><Icon name="shield" /><span>Safety first: helmets, checks and clear briefings every rental.</span></li>
              <li><Icon name="check" /><span>Straight talk on rates, deposits and what is included.</span></li>
            </ul>
          </div>
          <Photo cfg={SITE_IMAGES.about} w={1200} h={900} alt="A red scooter parked in front of a building, typical of our rental pickup scenes" />
        </div>
        <ul className="mr-stats">
          {STATS.map((s) => (
            <li key={s.label}>
              <strong className="mr-display"><Counter to={s.to} dec={s.dec} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS (featured + thumbnails) =====
function Testimonials() {
  const [sel, setSel] = useState(0);
  const r = REVIEWS[sel];
  return (
    <section id="reviews" className="mr-sec mr-surface-white" aria-labelledby="mr-rev-h">
      <div className="mr-wrap">
        <div id="mr-rev-h">
          <SectionHeader layout="left" num="07" eyebrow="Renter reviews" title={<>Heard on the <em>return counter</em></>} />
        </div>
        <div className="mr-testi">
          <figure className="mr-feature" aria-live="polite">
            <Stars n={r.rating} />
            <blockquote>{r.quote}</blockquote>
            <figcaption className="mr-feature__meta">
              <span className={`mr-av mr-av--${sel % 4}`}><span>{r.initials}</span></span>
              <span><strong>{r.name}</strong>{r.who}</span>
              <span>Rented: {r.bike}, {r.length}</span>
            </figcaption>
          </figure>
          <div className="mr-thumbs" role="group" aria-label="Choose a review">
            {REVIEWS.map((v, i) => (
              <button key={v.name} type="button" className="mr-thumb" aria-pressed={sel === i} onClick={() => setSel(i)}>
                <span className={`mr-av mr-av--${i % 4}`}><span>{v.initials}</span></span>
                <span><strong>{v.name}</strong><small>{v.bike} / {v.length}</small></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== FAQ (sticky heading left) =====
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mr-sec mr-surface-paper" aria-labelledby="mr-faq-h">
      <div className="mr-wrap mr-faq">
        <div className="mr-faq__side">
          <div id="mr-faq-h">
            <SectionHeader layout="left" num="08" eyebrow="FAQ" title={<>Renter <em>questions</em></>} intro="Cannot find your answer? Send us an inquiry and we reply with details." />
          </div>
          <Btn variant="light" to="contact">Send an Inquiry</Btn>
        </div>
        <div className="mr-faq__list">
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="mr-faq__item">
                <h3>
                  <button type="button" className="mr-faq__q" aria-expanded={on} aria-controls={`mr-faq-${i}`} id={`mr-faq-btn-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                    <span>{f.q}</span>
                    <Icon name="plus" />
                  </button>
                </h3>
                <div id={`mr-faq-${i}`} role="region" aria-labelledby={`mr-faq-btn-${i}`} className="mr-faq__a" data-open={on}>
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ===== CONTACT (info strip, then form + Leaflet map) =====
interface LMap { setView(c: [number, number], z: number): LMap; remove(): void; invalidateSize(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LTile { addTo(m: LMap): LTile }
interface LeafletLib {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap;
  tileLayer(u: string, o: { attribution: string; maxZoom: number }): LTile;
  marker(c: [number, number], o: { icon: unknown; title: string }): LMarker;
  divIcon(o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
}
function MapBox() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let dead = false;
    const getL = () => (window as unknown as { L?: LeafletLib }).L;
    const init = () => {
      const L = getL();
      if (dead || !L || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
      const pin =
        '<svg width="40" height="48" viewBox="0 0 24 29" xmlns="http://www.w3.org/2000/svg"><path d="M12 28s9-8 9-16A9 9 0 0 0 3 12c0 8 9 16 9 16z" fill="#D3141E" stroke="#0B0C12" stroke-width="1.5"/><circle cx="12" cy="12" r="3.6" fill="#fff"/></svg>';
      const icon = L.divIcon({ html: pin, className: "mr-pin", iconSize: [40, 48], iconAnchor: [20, 46], popupAnchor: [0, -42] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon, title: MAP_CONFIG.markerLabel })
        .addTo(map)
        .bindPopup(`<strong style="color:#0B0C12">${CONTACT.name}</strong><br><span style="color:#52607A">${CONTACT.address}</span>`);
      window.setTimeout(() => map?.invalidateSize(), 200);
    };
    if (!document.getElementById("mr-leaflet-css")) {
      const l = document.createElement("link");
      l.id = "mr-leaflet-css";
      l.rel = "stylesheet";
      l.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(l);
    }
    if (getL()) {
      init();
    } else {
      let s = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
      if (!s) {
        s = document.createElement("script");
        s.id = "mr-leaflet-js";
        s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        s.async = true;
        document.body.appendChild(s);
      }
      s.addEventListener("load", init);
    }
    return () => {
      dead = true;
      document.getElementById("mr-leaflet-js")?.removeEventListener("load", init);
      map?.remove();
    };
  }, []);
  return (
    <div className="mr-mapbox" role="region" aria-label={`Map showing the pickup shop at ${CONTACT.address}`}>
      <div ref={el} className="mr-map" />
    </div>
  );
}
function Contact() {
  const info: { icon: IconName; k: string; v: ReactNode }[] = [
    { icon: "pin", k: "Pickup address", v: CONTACT.address },
    { icon: "phone", k: "Phone", v: <a href="tel:+639175550142">{CONTACT.phone}</a> },
    { icon: "mail", k: "Email", v: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> },
    { icon: "clock", k: "Opening hours", v: CONTACT.hours },
  ];
  return (
    <section id="contact" className="mr-sec mr-surface-white" aria-labelledby="mr-contact-h">
      <div className="mr-wrap">
        <div id="mr-contact-h">
          <SectionHeader layout="split" num="09" eyebrow="Contact and pickup" title={<>Tell us your dates, <em>we handle the rest</em></>} intro="Send an inquiry or call the shop. We reply with rates, requirements and a pickup time." />
        </div>
        <div className="mr-banner">
          <Photo cfg={SITE_IMAGES.contact} w={1600} h={600} className="" alt="Rental vehicles parked outside the pickup location" />
          <p className="mr-banner__txt">Pickup and return: {CONTACT.address}</p>
        </div>
        <div className="mr-info">
          {info.map((i) => (
            <div key={i.k}><Icon name={i.icon} /><span><strong>{i.k}</strong>{i.v}</span></div>
          ))}
        </div>
        <div className="mr-cgrid">
          <form className="mr-form" noValidate aria-label="Inquiry form">
            <h3 className="mr-display">Send an inquiry</h3>
            <div className="mr-fgrid">
              <div className="mr-field"><label htmlFor="mr-name">Full name</label><input id="mr-name" type="text" placeholder="Juan Dela Cruz" autoComplete="name" /></div>
              <div className="mr-field"><label htmlFor="mr-email">Email</label><input id="mr-email" type="email" placeholder="you@email.com" autoComplete="email" /></div>
              <div className="mr-field"><label htmlFor="mr-phone">Phone number</label><input id="mr-phone" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></div>
              <div className="mr-field">
                <label htmlFor="mr-bike">Motorcycle of interest</label>
                <select id="mr-bike" defaultValue="">
                  <option value="" disabled>Choose a motorcycle</option>
                  {BIKES.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mr-field"><label htmlFor="mr-period">Rental period</label><input id="mr-period" type="text" placeholder="3 days, starting Dec 12" /></div>
            <div className="mr-field"><label htmlFor="mr-msg">Message</label><textarea id="mr-msg" placeholder="Number of riders, route, questions about requirements" /></div>
            <Btn variant="primary" full>Send Inquiry<Icon name="arrow" /></Btn>
          </form>
          <MapBox />
        </div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  // Read the year after mount: reading the current time during prerender is an error.
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return (
    <>
      <div className="mr-checker" aria-hidden="true" />
      <footer className="mr-footer mr-dark">
        <div className="mr-wrap mr-footer__grid">
          <div className="mr-footer__brand">
            <a className="mr-logo" href="#home" aria-label="Back to top" onClick={(e) => { e.preventDefault(); goTo("home"); }} style={{ justifySelf: "start" }}>
              <img src={LOGO.url} alt="R&M Rental and Transport Services logo" width={1024} height={1024} loading="lazy" decoding="async" />
            </a>
            <p>Motorcycle rentals for visitors, commuters and weekend riders in Las Piñas and Metro Manila.</p>
            <a href="tel:+639175550142">{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <p>{CONTACT.address}</p>
            <div className="mr-social">
              <a href="#contact" aria-label="Facebook" onClick={(e) => { e.preventDefault(); goTo("contact"); }}><Icon name="facebook" /></a>
              <a href="#contact" aria-label="Instagram" onClick={(e) => { e.preventDefault(); goTo("contact"); }}><Icon name="instagram" /></a>
            </div>
          </div>
          <div className="mr-footer__links">
            <div>
              <h4>Explore</h4>
              <ul>
                {NAV.slice(0, 3).map((n) => (
                  <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); goTo(n.id); }}>{n.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Renting</h4>
              <ul>
                {NAV.slice(3).map((n) => (
                  <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); goTo(n.id); }}>{n.label}</a></li>
                ))}
                <li><a href="#faq" onClick={(e) => { e.preventDefault(); goTo("faq"); }}>FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4>Hours</h4>
              <ul><li><span style={{ color: "#AEB9CC", fontSize: ".875rem" }}>{CONTACT.hours}</span></li></ul>
            </div>
          </div>
        </div>
        <div className="mr-wrap mr-copy">
          <p>&copy; {year} {CONTACT.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

// ===== LOADER =====
function Loader({ leave }: { leave: boolean }) {
  return (
    <div className="mr-loader" role="status" aria-live="polite" aria-label="Loading R&M Rental and Transport Services" data-leave={leave}>
      <img src={LOGO.url} alt="R&M Rental and Transport Services logo" width={1024} height={1024} decoding="async" />
      <div className="mr-loader__track" aria-hidden="true"><span className="mr-loader__fill" /></div>
      <p className="mr-loader__label">Getting your ride ready</p>
    </div>
  );
}

// ===== PAGE =====
export default function Page() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");
  const [js, setJs] = useState(false);

  useEffect(() => {
    setJs(true);
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = LOGO.url;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, []);

  useEffect(() => {
    const start = performance.now();
    let done = false;
    let t1 = 0;
    let t2 = 0;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, 1200 - (performance.now() - start));
      t1 = window.setTimeout(() => {
        setPhase("leave");
        t2 = window.setTimeout(() => setPhase("gone"), 350);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    const max = window.setTimeout(finish, 3000);
    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(max);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <div className={`mr-root ${fontDisplay.variable} ${fontBody.variable} ${js ? "mr-js" : ""} ${phase !== "show" ? "mr-go" : ""}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {phase !== "gone" ? <Loader leave={phase === "leave"} /> : null}
      <Header />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <Requirements />
        <WhyUs />
        <HowItWorks />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}