"use client";
/* eslint-disable @next/next/no-img-element */

/*
 * BRAND BRIEF - ELL Motorcycle Rental
 * Mark: slanted italic "ELL" in gold on a black badge with a mountain-and-sun top, a gold-edged road swoosh, and a rider in a black jacket with a gold thumbnail accent giving a thumbs up.
 * Colors:
 *   #1A56DB blue   - ACTION (buttons, links, active states)
 *   #0B1F3A navy   - SURFACE (dark sections, nav, footer)
 *   #F5C400 yellow - HIGHLIGHT (rate tags, eyebrows, numbers; always with navy text)
 *   #F5F8FD sky    - tints (light surfaces, image tint)
 *   #10203A ink    - text;  #5A6B82 muted text on light;  #B8C9E0 muted text on dark
 * Personality: friendly, adventurous, dependable. Style: sporty and road-trip, slanted.
 * Fonts: Barlow Condensed (italic 800 display, matches the slanted heavy ELL letters) + Barlow (body).
 * Motif: the forward slant (parallelogram buttons, diagonal photo corner, angled section edges, slanted tags).
 * Avoid: purple gradients, glass or neon effects, black-and-red racing looks, studio dealership shots, exclamation-mark copy.
 */


import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";

const fontDisplay = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--mr-font-display",
  display: "swap",
  fallback: ["Arial Narrow", "Impact", "sans-serif"],
});

const fontBody = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--mr-font-body",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO = {
  label: "Brand logo (navbar, footer, loading screen, favicon)",
  url: "https://scontent.fmnl17-4.fna.fbcdn.net/v/t39.30808-6/906938412_122205807962902856_2774133004242846256_n.jpg?stp=dst-jpg_tt6&cstp=mx750x748&ctp=s750x748&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEyMo8g1a-jsa_7IbXwyfYEYZ5u_lX6J0lhnm7-VfonSa2YECP5nNhsP0KDrJVdPwxae-v6Z9uOb2MaIefixRci&_nc_ohc=MzMiwvb9n74Q7kNvwFRhiS_&_nc_oc=Adqc791C22BWiLDjOh-NyxEQXFfrLPyX4BI-EMfj3u3crnxXpNze0d7vVaA-3zyiT_Y&_nc_zt=23&_nc_ht=scontent.fmnl17-4.fna&_nc_gid=hUWnidzYwTE_HqAnVBzKGw&_nc_ss=7b3a8&oh=00_AQVaDqL5Eu5BDVhTEo_-s45WHYmIhkxw7UrGyvvlUG50dw&oe=6B12E370",
};

// ===== SITE IMAGES =====
interface ConfigImage {
  label: string;
  url: string;
}

const SITE_IMAGES: Record<string, ConfigImage> = {
  hero: { label: "HERO - rental bike parked on a green road under blue sky", url: "https://scontent.fmnl17-4.fna.fbcdn.net/v/t39.30808-6/906938412_122205807962902856_2774133004242846256_n.jpg?stp=dst-jpg_tt6&cstp=mx750x748&ctp=s750x748&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEyMo8g1a-jsa_7IbXwyfYEYZ5u_lX6J0lhnm7-VfonSa2YECP5nNhsP0KDrJVdPwxae-v6Z9uOb2MaIefixRci&_nc_ohc=MzMiwvb9n74Q7kNvwFRhiS_&_nc_oc=Adqc791C22BWiLDjOh-NyxEQXFfrLPyX4BI-EMfj3u3crnxXpNze0d7vVaA-3zyiT_Y&_nc_zt=23&_nc_ht=scontent.fmnl17-4.fna&_nc_gid=hUWnidzYwTE_HqAnVBzKGw&_nc_ss=7b3a8&oh=00_AQVaDqL5Eu5BDVhTEo_-s45WHYmIhkxw7UrGyvvlUG50dw&oe=6B12E370" },
  whyUs: { label: "WHY CHOOSE US - clean, well-kept motorcycle on a sunlit road", url: "https://images.pexels.com/photos/10383336/pexels-photo-10383336.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  about: { label: "ABOUT US - same photo as the logo and hero", url: "https://scontent.fmnl17-4.fna.fbcdn.net/v/t39.30808-6/906938412_122205807962902856_2774133004242846256_n.jpg?stp=dst-jpg_tt6&cstp=mx750x748&ctp=s750x748&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEyMo8g1a-jsa_7IbXwyfYEYZ5u_lX6J0lhnm7-VfonSa2YECP5nNhsP0KDrJVdPwxae-v6Z9uOb2MaIefixRci&_nc_ohc=MzMiwvb9n74Q7kNvwFRhiS_&_nc_oc=Adqc791C22BWiLDjOh-NyxEQXFfrLPyX4BI-EMfj3u3crnxXpNze0d7vVaA-3zyiT_Y&_nc_zt=23&_nc_ht=scontent.fmnl17-4.fna&_nc_gid=hUWnidzYwTE_HqAnVBzKGw&_nc_ss=7b3a8&oh=00_AQVaDqL5Eu5BDVhTEo_-s45WHYmIhkxw7UrGyvvlUG50dw&oe=6B12E370" },
  contact: { label: "CONTACT - bike parked on the street outside the pickup point", url: "https://i.pinimg.com/736x/02/ab/5e/02ab5ee1eb5e436687660aadf56cfd69.jpg" },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Marco D.", url: "https://images.pexels.com/photos/20728826/pexels-photo-20728826/free-photo-of-biker-in-a-helmet-sitting-next-to-his-motorcycle-on-the-quay.jpeg?auto=compress&cs=tinysrgb&w=600" },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Aiko T.", url: "https://images.pexels.com/photos/4560436/pexels-photo-4560436.jpeg?auto=compress&cs=tinysrgb&w=600" },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Rhea S.", url: "https://images.pexels.com/photos/16119667/pexels-photo-16119667/free-photo-of-man-in-helmet-riding-motorbike-in-forest.jpeg?auto=compress&cs=tinysrgb&w=600" },
  testimonial4: { label: "TESTIMONIAL 4 - customer: Daniel W.", url: "https://images.pexels.com/photos/12950523/pexels-photo-12950523.jpeg?auto=compress&cs=tinysrgb&w=600" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, ConfigImage> = {
  "honda-click-125": { label: "MOTORCYCLE - Honda Click 125i (scooter)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "yamaha-nmax-155": { label: "MOTORCYCLE - Yamaha NMAX 155 (scooter)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "yamaha-sniper-155": { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "honda-wave-110": { label: "MOTORCYCLE - Honda Wave RSX 110 (underbone)", url: "https://i.pinimg.com/736x/0c/e2/12/0ce2124a975352f52d3c4e5274d057be.jpg" },
  "kawasaki-versys-300": { label: "MOTORCYCLE - Kawasaki Versys-X 300 (big bike)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
  "enfield-classic-350": { label: "MOTORCYCLE - Royal Enfield Classic 350 (big bike)", url: "https://i.pinimg.com/736x/61/05/42/610542fad36a1e80c809ce74c0574860.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in the Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "ELL Motorcycle Rental - Pickup shop",
};

// ===== SOCIAL LINKS =====
const SOCIAL_LINKS = {
  facebook: { label: "Facebook page", url: "https://www.facebook.com/" },
  instagram: { label: "Instagram profile", url: "https://www.instagram.com/" },
  tiktok: { label: "TikTok profile", url: "https://www.tiktok.com/" },
};

// ============================================================
// STYLES (all tokens live on .mr-root, every class is prefixed mr-)
// ============================================================
const CSS = `
.mr-root{
  --c-navy:#0B1F3A; --c-navy-2:#132A4A; --c-blue:#1A56DB; --c-blue-dark:#1241A8; --c-blue-light:#4C7FE8;
  --c-yellow:#F5C400; --c-sky:#D6E4FF; --c-sky-50:#F5F8FD; --c-sky-100:#E7EFFA;
  --c-ink:#10203A; --c-muted:#5A6B82; --c-muted-dark:#B8C9E0; --c-line:#D9E3F0; --c-line-dark:#243B5E; --c-white:#FFFFFF;

  --t-12:.75rem; --t-14:.875rem; --t-16:1rem; --t-20:1.25rem; --t-28:1.75rem;
  --t-40:clamp(2rem,5vw,2.5rem); --t-64:clamp(2.75rem,8vw,4rem); --t-96:clamp(3.5rem,11vw,6rem);
  --lh-tight:1; --lh-snug:1.15; --lh-body:1.6;
  --tr-display:-.015em; --tr-label:.12em;

  --s-4:.25rem; --s-8:.5rem; --s-16:1rem; --s-24:1.5rem; --s-32:2rem; --s-48:3rem; --s-64:4rem; --s-96:6rem; --s-128:8rem;
  --container:1200px; --gutter:1.25rem; --gap:1.5rem;
  --r-sm:4px; --r-md:8px; --r-lg:14px;
  --sh-1:0 2px 10px rgba(7,11,26,.10); --sh-2:0 18px 40px rgba(7,11,26,.22);
  --ease:cubic-bezier(.2,.7,.2,1); --dur-1:150ms; --dur-2:250ms; --dur-3:400ms;
  --slant:14px; --slant-lg:36px;

  --fg:var(--c-ink); --fg-muted:var(--c-muted); --bg:var(--c-sky-50); --line:var(--c-line); --eyebrow-bg:var(--c-yellow); --eyebrow-fg:var(--c-navy);

  font-family:var(--mr-font-body),system-ui,"Segoe UI",Arial,sans-serif;
  font-size:var(--t-16); line-height:var(--lh-body); color:var(--c-ink); background:var(--c-sky-50);
  position:relative; overflow-x:clip; -webkit-font-smoothing:antialiased;
}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box}
.mr-root h1,.mr-root h2,.mr-root h3,.mr-root h4,.mr-root p,.mr-root ul,.mr-root ol,.mr-root dl,.mr-root dd,.mr-root figure{margin:0;padding:0}
.mr-root ul,.mr-root ol{list-style:none}
.mr-root img{display:block;max-width:100%}
.mr-root a{color:inherit;text-decoration:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-root button{background:none;border:0;padding:0;cursor:pointer}
.mr-root :focus-visible{outline:3px solid var(--c-yellow);outline-offset:3px}
.mr-sec--light :focus-visible,.mr-sec--tint :focus-visible{outline-color:var(--c-blue)}
.mr-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* ---------- layout ---------- */
.mr-container{width:100%;max-width:calc(var(--container) + var(--gutter) * 2);margin-inline:auto;padding-inline:var(--gutter)}
.mr-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--gap)}
.mr-grid>*{grid-column:1/-1;min-width:0}
.mr-sec{padding-block:var(--s-64);position:relative;scroll-margin-top:72px}
.mr-sec--light{--bg:var(--c-white);background:var(--bg)}
.mr-sec--tint{--bg:var(--c-sky-50);--line:var(--c-line);background:var(--bg)}
.mr-sec--dark{--fg:var(--c-white);--fg-muted:var(--c-muted-dark);--bg:var(--c-navy);--line:var(--c-line-dark);--eyebrow-bg:var(--c-yellow);--eyebrow-fg:var(--c-navy);background:var(--bg);color:var(--fg)}
@media(min-width:700px){.mr-root{--gutter:2rem;--gap:2rem}}
@media(min-width:900px){
  .mr-sec{padding-block:var(--s-96)}
  .mr-col-4{grid-column:span 4}.mr-col-5{grid-column:span 5}.mr-col-6{grid-column:span 6}
  .mr-col-7{grid-column:span 7}.mr-col-8{grid-column:span 8}.mr-col-12{grid-column:span 12}
  .mr-start-7{grid-column-start:7}
}

/* ---------- type ---------- */
.mr-display{font-family:var(--mr-font-display),"Arial Narrow",Impact,sans-serif;font-style:italic;font-weight:800;text-transform:uppercase;letter-spacing:var(--tr-display);line-height:var(--lh-tight)}
.mr-h-hero{font-size:var(--t-96)}
.mr-h-sec{font-size:var(--t-64);line-height:.95}
.mr-h-card{font-size:var(--t-28);line-height:var(--lh-snug)}
.mr-h-sm{font-size:var(--t-20);line-height:var(--lh-snug)}
.mr-lead{font-size:var(--t-20);line-height:1.5;color:var(--fg-muted)}
.mr-small{font-size:var(--t-14);color:var(--fg-muted)}
.mr-label{font-size:var(--t-12);font-weight:700;letter-spacing:var(--tr-label);text-transform:uppercase}
.mr-num{font-variant-numeric:tabular-nums}

/* ---------- section header ---------- */
.mr-sh{display:grid;gap:var(--s-16);margin-bottom:var(--s-48);max-width:62rem}
.mr-eyebrow{display:inline-flex;align-items:center;gap:var(--s-8);justify-self:start;padding:var(--s-4) var(--s-24) var(--s-4) var(--s-16);background:var(--eyebrow-bg);color:var(--eyebrow-fg);clip-path:polygon(0 0,100% 0,calc(100% - var(--slant)) 100%,0 100%)}
.mr-sh .mr-lead{max-width:38rem}

/* ---------- buttons ---------- */
.mr-btn{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:var(--s-8);min-height:48px;padding:0 calc(var(--s-24) + var(--slant));font-family:var(--mr-font-display),"Arial Narrow",Impact,sans-serif;font-style:italic;font-weight:700;font-size:var(--t-20);text-transform:uppercase;letter-spacing:.03em;line-height:1;transition:transform var(--dur-2) var(--ease),color var(--dur-2) var(--ease);cursor:pointer;white-space:nowrap}
.mr-btn::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--btn-bg);clip-path:polygon(var(--slant) 0,100% 0,calc(100% - var(--slant)) 100%,0 100%);transition:background var(--dur-2) var(--ease)}
.mr-btn .mr-icon{transition:transform var(--dur-2) var(--ease)}
.mr-btn:hover{transform:translateY(-2px)}
.mr-btn:hover .mr-icon{transform:translateX(3px)}
.mr-btn:active{transform:translateY(0)}
.mr-root .mr-btn-1{--btn-bg:var(--c-blue);color:var(--c-white)}
.mr-btn-1:hover::before{background:var(--c-blue-light)}
.mr-root .mr-btn-2{--btn-bg:var(--c-ink);color:var(--c-white)}
.mr-btn-2:hover::before{background:var(--c-blue)}
.mr-sec--dark .mr-btn-2,.mr-hero .mr-btn-2{--btn-bg:var(--c-white);color:var(--c-navy)}
.mr-sec--dark .mr-btn-2:hover::before,.mr-hero .mr-btn-2:hover::before{background:var(--c-yellow)}
.mr-btn-block{width:100%}
.mr-link{display:inline-flex;align-items:center;gap:var(--s-8);min-height:44px;font-weight:700;border-bottom:2px solid var(--c-yellow);transition:color var(--dur-2) var(--ease),gap var(--dur-2) var(--ease)}
.mr-link:hover{gap:var(--s-16);color:var(--c-blue)}
.mr-sec--dark .mr-link:hover{color:var(--c-yellow)}
.mr-icon{flex:none}
.mr-star{fill:currentColor}

/* ---------- image treatment ---------- */
.mr-photo{position:relative;overflow:hidden;aspect-ratio:var(--ar,4/3);background:var(--c-navy-2);clip-path:polygon(0 0,100% 0,100% 100%,var(--slant-lg) 100%,0 calc(100% - var(--slant-lg)))}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:saturate(.88) contrast(1.05);transition:transform var(--dur-3) var(--ease)}
.mr-photo::after{content:"";position:absolute;inset:0;background:var(--c-blue);mix-blend-mode:multiply;opacity:.18;pointer-events:none}
.mr-photo--sq{--ar:1/1}.mr-photo--wide{--ar:16/10}.mr-photo--tall{--ar:4/5}

/* ---------- motion ---------- */
.mr-reveal{opacity:0;transform:translateY(18px);transition:opacity var(--dur-3) var(--ease) var(--d,0ms),transform var(--dur-3) var(--ease) var(--d,0ms)}
.mr-reveal.mr-in{opacity:1;transform:none}

/* ---------- loader ---------- */
.mr-loader{position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:var(--c-navy);color:var(--c-blue);transition:opacity var(--dur-3) var(--ease),visibility var(--dur-3) var(--ease)}
.mr-loader--out{opacity:0;visibility:hidden}
.mr-loader-inner{display:grid;justify-items:center;gap:var(--s-24);padding:var(--gutter);text-align:center}
.mr-loader-logo{width:min(220px,56vw);aspect-ratio:1/1;overflow:hidden;clip-path:polygon(0 0,100% 0,100% 100%,var(--slant-lg) 100%,0 calc(100% - var(--slant-lg)));animation:mr-pop var(--dur-3) var(--ease) both}
.mr-loader-logo img{width:100%;height:100%;object-fit:cover}
.mr-loader-text{font-size:var(--t-14);letter-spacing:var(--tr-label);text-transform:uppercase;font-weight:700;color:var(--c-muted-dark)}
.mr-loader-road{position:relative;width:min(260px,70vw);height:6px;background:var(--c-navy-2);overflow:hidden;transform:skewX(-20deg)}
.mr-loader-road span{position:absolute;inset:0;width:40%;background:var(--c-yellow);animation:mr-road 1.1s var(--ease) infinite}
@keyframes mr-road{from{transform:translateX(-100%)}to{transform:translateX(260%)}}
@keyframes mr-pop{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}

/* ---------- navigation ---------- */
.mr-nav{position:fixed;top:0;left:0;right:0;z-index:50;background:var(--c-white);transition:background var(--dur-2) var(--ease),box-shadow var(--dur-2) var(--ease)}
.mr-nav[data-scrolled="true"]{background:var(--c-navy);box-shadow:var(--sh-2)}
.mr-nav-bar{display:flex;align-items:center;justify-content:space-between;gap:var(--s-16);height:64px}
.mr-nav-logo{display:block;width:44px;height:44px;overflow:hidden;clip-path:polygon(0 0,100% 0,100% 100%,10px 100%,0 calc(100% - 10px))}
.mr-nav-logo img{width:100%;height:100%;object-fit:cover}
.mr-nav-links{display:none;gap:var(--s-4)}
.mr-nav-links a{display:inline-flex;align-items:center;min-height:44px;padding:0 var(--s-16);color:var(--c-ink);font-weight:600;font-size:var(--t-14);transition:color var(--dur-1) var(--ease)}
.mr-nav-links a:hover{color:var(--c-blue)}
.mr-nav[data-scrolled="true"] .mr-nav-links a{color:var(--c-white)}
.mr-nav[data-scrolled="true"] .mr-nav-links a:hover{color:var(--c-yellow)}
.mr-nav-cta{display:none}
.mr-burger{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;color:var(--c-ink)}
.mr-nav[data-scrolled="true"] .mr-burger{color:var(--c-white)}
.mr-drawer-top .mr-burger{color:var(--c-white)}
.mr-drawer{position:fixed;inset:0;z-index:60;visibility:hidden;transition:visibility var(--dur-3) var(--ease)}
.mr-drawer[data-open="true"]{visibility:visible}
.mr-drawer-back{position:absolute;inset:0;background:rgba(11,31,58,.45);opacity:0;transition:opacity var(--dur-3) var(--ease)}
.mr-drawer[data-open="true"] .mr-drawer-back{opacity:1}
.mr-drawer-panel{position:absolute;top:0;right:0;bottom:0;width:min(86vw,360px);background:var(--c-navy);color:var(--c-white);padding:var(--s-24);display:flex;flex-direction:column;gap:var(--s-16);transform:translateX(100%);transition:transform var(--dur-3) var(--ease);overflow-y:auto}
.mr-drawer[data-open="true"] .mr-drawer-panel{transform:none}
.mr-drawer-top{display:flex;justify-content:flex-end}
.mr-drawer-panel nav a{display:flex;align-items:center;min-height:52px;border-bottom:1px solid var(--c-line-dark);font-family:var(--mr-font-display),Impact,sans-serif;font-style:italic;font-weight:800;text-transform:uppercase;font-size:var(--t-28);transition:color var(--dur-1) var(--ease)}
.mr-drawer-panel nav a:hover{color:var(--c-yellow)}
@media(min-width:1100px){.mr-nav-links{display:flex}.mr-nav-cta{display:inline-flex}.mr-burger{display:none}}

/* ---------- hero ---------- */
.mr-hero{position:relative;background:var(--c-navy);color:var(--c-white);padding-top:calc(var(--s-96) + var(--s-16));overflow:hidden;clip-path:polygon(0 0,100% 0,100% calc(100% - 28px),0 100%);padding-bottom:var(--s-64);--fg-muted:var(--c-muted-dark)}
.mr-hero-grid{position:relative;z-index:2;display:grid;gap:var(--s-32)}
.mr-hero-copy{display:grid;gap:var(--s-24);align-content:start;position:relative;z-index:3}
.mr-hero h1 .mr-hl{color:var(--c-yellow)}
.mr-hero-actions{display:flex;flex-wrap:wrap;gap:var(--s-16)}
.mr-hero-media{position:relative;margin-inline:calc(var(--gutter) * -1)}
.mr-hero-shot{position:relative;aspect-ratio:4/3;overflow:hidden;clip-path:polygon(var(--slant-lg) 0,100% 0,100% 100%,0 100%)}
.mr-hero-shot img{width:100%;height:112%;object-fit:cover;filter:saturate(.88) contrast(1.05);will-change:transform}
.mr-hero-shot::after{content:"";position:absolute;inset:0;background:var(--c-blue);mix-blend-mode:multiply;opacity:.18;pointer-events:none}
.mr-rate-tag{position:absolute;left:var(--s-24);bottom:var(--s-24);z-index:3;background:var(--c-yellow);color:var(--c-navy);padding:var(--s-8) var(--s-24) var(--s-8) var(--s-16);clip-path:polygon(0 0,100% 0,calc(100% - var(--slant)) 100%,0 100%);display:grid;line-height:1}
.mr-rate-tag b{font-family:var(--mr-font-display),Impact,sans-serif;font-style:italic;font-weight:800;font-size:var(--t-28)}
.mr-trust{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:var(--s-16);margin-top:var(--s-32)}
.mr-trust li{display:flex;align-items:center;gap:var(--s-8);padding:var(--s-8) var(--s-16);background:var(--c-yellow);color:var(--c-navy);font-weight:700;font-size:var(--t-14);clip-path:polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%)}
.mr-trust .mr-icon{color:var(--c-navy)}
@media(min-width:900px){
  .mr-hero{padding-top:calc(var(--s-128) + var(--s-16));padding-bottom:var(--s-96)}
  .mr-hero-grid{display:block;min-height:560px}
  .mr-hero-copy{width:62%}
  .mr-hero-media{position:absolute;top:calc(var(--s-128) * -1);right:calc((100vw - 100%) / -2);right:0;bottom:calc(var(--s-96) * -1);width:50vw;margin:0}
  .mr-hero-shot{position:absolute;inset:0;aspect-ratio:auto;clip-path:polygon(var(--slant-lg) 0,100% 0,100% 100%,calc(var(--slant-lg) * 3) 100%)}
  .mr-hero-media{right:calc(50% - 50vw)}
  .mr-hero-copy h1{width:max-content;max-width:none}
  .mr-trust{grid-template-columns:repeat(4,auto);justify-content:start;gap:var(--s-16)}
  .mr-rate-tag{left:auto;right:var(--s-32);bottom:var(--s-64)}
}

/* ---------- hero (mobile): the hero photo becomes the section background ---------- */
@media(max-width:899.98px){
  .mr-hero-grid{position:static}
  .mr-hero-media{position:absolute;inset:0;z-index:0;margin:0}
  .mr-hero-shot{position:absolute;inset:0;aspect-ratio:auto;clip-path:none}
  .mr-hero-shot::after{opacity:.28}
  .mr-hero .mr-rate-tag{display:none}
  .mr-trust{margin-top:calc(var(--s-48) + var(--s-32))}
  .mr-hero::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(11,31,58,.94) 0%,rgba(11,31,58,.76) 42%,rgba(11,31,58,.88) 72%,rgba(11,31,58,.97) 100%)}
}

/* ---------- fleet ---------- */
.mr-filters{display:flex;flex-wrap:wrap;gap:var(--s-16);margin-bottom:var(--s-32)}
.mr-chip{min-height:44px;padding:0 var(--s-32);white-space:nowrap;font-weight:700;font-size:var(--t-14);background:var(--c-white);color:var(--c-navy);clip-path:polygon(0 0,100% 0,calc(100% - 10px) 100%,0 100%);transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease)}
.mr-chip:hover{background:var(--c-sky-50);color:var(--c-blue)}
.mr-chip[aria-pressed="true"]{background:var(--c-blue);color:var(--c-white)}
.mr-strip{display:flex;align-items:flex-start;gap:var(--s-24);overflow-x:auto;scroll-snap-type:x mandatory;padding:var(--s-16) var(--gutter) var(--s-32);margin-inline:calc(var(--gutter) * -1);scrollbar-width:thin;scrollbar-color:var(--c-blue) var(--c-sky-100)}
.mr-card{flex:0 0 min(84vw,340px);scroll-snap-align:start;background:var(--c-white);box-shadow:var(--sh-1);display:flex;flex-direction:column;transition:transform var(--dur-3) var(--ease),box-shadow var(--dur-3) var(--ease)}
.mr-card:hover{transform:translateY(-6px);box-shadow:var(--sh-2)}
.mr-card:hover .mr-photo img{transform:scale(1.06)}
@media(min-width:700px){.mr-card:nth-child(even){margin-top:var(--s-32)}.mr-card:nth-child(3n){flex-basis:380px}}
.mr-card-media{position:relative}
.mr-card .mr-rate-tag{left:var(--s-16);bottom:var(--s-16);display:inline-grid;width:max-content;max-width:calc(100% - var(--s-32));white-space:nowrap}
.mr-card-body{display:grid;gap:var(--s-16);padding:var(--s-24)}
.mr-cat{justify-self:start;padding:2px var(--s-8);background:var(--c-sky-50);color:var(--c-blue-dark);border-radius:var(--r-sm)}
.mr-specs{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:var(--s-16);padding-block:var(--s-8);border-block:1px dashed var(--c-line)}
.mr-specs div{display:grid;gap:2px}
.mr-specs dt{font-size:var(--t-12);color:var(--c-muted);text-transform:uppercase;letter-spacing:var(--tr-label);font-weight:700}
.mr-specs dd{font-weight:700;font-size:var(--t-14);color:var(--c-navy)}
.mr-card-actions{display:grid;gap:var(--s-8)}
.mr-details{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur-3) var(--ease)}
.mr-details[data-open="true"]{grid-template-rows:1fr}
.mr-details>div{overflow:hidden}
.mr-details ul{display:grid;gap:var(--s-8);padding-top:var(--s-8);font-size:var(--t-14)}
.mr-details li{display:flex;gap:var(--s-8);align-items:flex-start}
.mr-details .mr-icon{color:var(--c-blue);margin-top:2px}
.mr-empty{padding:var(--s-32);color:var(--c-muted)}

/* ---------- rates ---------- */
.mr-receipt{background:var(--c-white);padding:var(--s-24);box-shadow:var(--sh-2);position:relative;clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),96% 100%,92% calc(100% - 14px),88% 100%,84% calc(100% - 14px),80% 100%,76% calc(100% - 14px),72% 100%,68% calc(100% - 14px),64% 100%,60% calc(100% - 14px),56% 100%,52% calc(100% - 14px),48% 100%,44% calc(100% - 14px),40% 100%,36% calc(100% - 14px),32% 100%,28% calc(100% - 14px),24% 100%,20% calc(100% - 14px),16% 100%,12% calc(100% - 14px),8% 100%,4% calc(100% - 14px),0 100%);padding-bottom:var(--s-48)}
.mr-receipt-head{display:flex;justify-content:space-between;align-items:flex-end;gap:var(--s-16);padding-bottom:var(--s-16);border-bottom:2px dashed var(--c-line)}
.mr-receipt-row{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--s-8) var(--s-16);padding-block:var(--s-24);border-bottom:1px dashed var(--c-line)}
.mr-receipt-row>header{grid-column:1/-1;display:flex;justify-content:space-between;align-items:baseline;gap:var(--s-16);flex-wrap:wrap}
.mr-receipt-row .mr-price{display:grid;gap:2px}
.mr-receipt-row .mr-price b{font-family:var(--mr-font-display),Impact,sans-serif;font-style:italic;font-weight:800;font-size:var(--t-28);line-height:1;color:var(--c-navy)}
.mr-save{color:var(--c-blue-dark);font-size:var(--t-12);font-weight:700}
.mr-receipt-foot{display:flex;gap:var(--s-8);align-items:center;padding-top:var(--s-16);font-size:var(--t-14);font-weight:600;color:var(--c-muted)}
.mr-receipt-foot .mr-icon{color:var(--c-blue)}
.mr-stack{display:grid;gap:var(--s-32);align-content:start}
.mr-panel{display:grid;gap:var(--s-16)}
.mr-panel h3{padding-bottom:var(--s-8);border-bottom:3px solid var(--c-yellow);justify-self:start}
.mr-check{display:grid;gap:var(--s-8)}
.mr-check li{display:flex;gap:var(--s-8);align-items:flex-start}
.mr-check .mr-icon{color:var(--c-blue);margin-top:2px}
.mr-sec--dark .mr-check .mr-icon{color:var(--c-yellow)}
.mr-addons li{display:flex;justify-content:space-between;gap:var(--s-16);padding-block:var(--s-8);border-bottom:1px dotted var(--line)}
.mr-addons b{white-space:nowrap}
.mr-policy{display:grid;gap:var(--s-16)}
.mr-policy li{display:grid;grid-template-columns:auto 1fr;gap:var(--s-16);align-items:start}
.mr-policy .mr-icon{color:var(--c-blue);margin-top:2px}

/* ---------- requirements ticket ---------- */
.mr-ticket{display:grid;background:var(--c-navy-2);color:var(--c-white);box-shadow:var(--sh-2);position:relative}
.mr-ticket-main{padding:var(--s-24);display:grid;gap:var(--s-24)}
.mr-ticket-stub{padding:var(--s-24);background:var(--c-yellow);color:var(--c-navy);display:grid;gap:var(--s-16);align-content:start;border-top:2px dashed var(--c-blue)}
.mr-req{display:grid;grid-template-columns:auto 1fr;gap:var(--s-16);padding-bottom:var(--s-24);border-bottom:1px dashed var(--c-line)}
.mr-req:last-child{border-bottom:0;padding-bottom:0}
.mr-req-n{display:grid;place-items:center;width:44px;height:44px;background:var(--c-blue);color:var(--c-white);font-family:var(--mr-font-display),Impact,sans-serif;font-style:italic;font-weight:800;font-size:var(--t-28);clip-path:polygon(var(--slant) 0,100% 0,calc(100% - var(--slant)) 100%,0 100%)}
.mr-req h3{margin-bottom:var(--s-4)}
.mr-req p{color:var(--c-muted-dark);font-size:var(--t-14)}
.mr-stub-row{display:flex;justify-content:space-between;align-items:baseline;gap:var(--s-16);padding-bottom:var(--s-8);border-bottom:1px solid rgba(11,31,58,.18)}
.mr-stub-row b{font-family:var(--mr-font-display),Impact,sans-serif;font-style:italic;font-weight:800;font-size:var(--t-28);line-height:1;color:var(--c-navy)}
.mr-stub .mr-small{color:var(--c-navy)}
@media(min-width:900px){
  .mr-ticket{grid-template-columns:1fr 320px}
  .mr-ticket-main{padding:var(--s-48)}
  .mr-ticket-stub{border-top:0;border-left:2px dashed var(--c-blue);padding:var(--s-48) var(--s-24)}
  .mr-ticket-stub::before,.mr-ticket-stub::after{content:"";position:absolute;right:calc(320px - 12px);width:24px;height:24px;border-radius:50%;background:var(--c-blue)}
  .mr-ticket-stub::before{top:-12px}.mr-ticket-stub::after{bottom:-12px}
}

/* ---------- why us ---------- */
.mr-why-list li{display:grid;grid-template-columns:auto 1fr;gap:var(--s-16) var(--s-24);padding-block:var(--s-24);border-top:1px solid var(--line)}
.mr-why-list li:last-child{border-bottom:1px solid var(--line)}
.mr-why-list .mr-icon{color:var(--c-blue);margin-top:4px}
.mr-why-list h3{margin-bottom:var(--s-4)}
.mr-why-list p{color:var(--c-muted)}
.mr-why-media{display:grid;gap:var(--s-16);align-content:start}
.mr-quote{background:var(--c-navy);color:var(--c-white);padding:var(--s-24);border-left:6px solid var(--c-yellow)}
.mr-quote p{font-size:var(--t-20);font-weight:500;color:var(--c-white)}

/* ---------- how it works ---------- */
.mr-steps{display:grid;gap:var(--s-16)}
.mr-step{position:relative;display:grid;gap:var(--s-16);padding:var(--s-24);background:var(--c-white);border:1px solid var(--line);border-top:5px solid var(--c-yellow);box-shadow:var(--sh-1);clip-path:polygon(0 0,100% 0,100% 100%,14px 100%,0 calc(100% - 14px))}
.mr-step-n{display:grid;place-items:center;width:48px;height:48px;background:var(--c-blue);color:var(--c-white);font-family:var(--mr-font-display),Impact,sans-serif;font-style:italic;font-weight:800;font-size:var(--t-28);clip-path:polygon(var(--slant) 0,100% 0,calc(100% - var(--slant)) 100%,0 100%)}
.mr-step h3{margin-bottom:var(--s-8)}
.mr-step p{color:var(--c-muted)}
@media(min-width:700px){.mr-steps{grid-template-columns:repeat(2,1fr)}}
@media(min-width:900px){.mr-steps{grid-template-columns:repeat(4,1fr);gap:var(--s-24)}}

/* ---------- about ---------- */
.mr-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-24);margin-top:var(--s-48)}
.mr-stat{padding-top:var(--s-16);border-top:3px solid var(--c-yellow)}
.mr-stat b{display:block;font-family:var(--mr-font-display),Impact,sans-serif;font-style:italic;font-weight:800;font-size:var(--t-64);line-height:1;letter-spacing:var(--tr-display);color:var(--c-yellow)}
.mr-about-copy{display:grid;gap:var(--s-16);align-content:start}
.mr-about-copy p{color:var(--c-muted-dark)}
.mr-mission{display:grid;gap:var(--s-8);padding:var(--s-24);background:var(--c-navy-2);border-left:6px solid var(--c-yellow)}
@media(min-width:900px){.mr-stats{grid-template-columns:repeat(4,1fr)}}

/* ---------- testimonials ---------- */
.mr-reviews{display:grid;gap:var(--s-24)}
.mr-review{display:grid;gap:var(--s-16);align-content:start;padding:var(--s-24);background:var(--c-white);box-shadow:var(--sh-1);transition:transform var(--dur-3) var(--ease),box-shadow var(--dur-3) var(--ease)}
.mr-review:hover{transform:translateY(-4px);box-shadow:var(--sh-2)}
.mr-review--big{background:var(--c-navy);color:var(--c-white)}
.mr-stars{display:flex;gap:2px;color:var(--c-yellow)}
.mr-review blockquote{margin:0;font-size:var(--t-16);color:var(--c-muted)}
.mr-review--big blockquote{color:var(--c-muted-dark)}
.mr-who{display:flex;align-items:center;gap:var(--s-16)}
.mr-who .mr-photo{width:56px;flex:none;--ar:1/1;clip-path:polygon(0 0,100% 0,100% 100%,10px 100%,0 calc(100% - 10px))}
.mr-who p{font-size:var(--t-14);color:var(--c-muted)}
.mr-review--big .mr-who p{color:var(--c-muted-dark)}
.mr-who b{display:block;color:inherit;font-size:var(--t-16)}
@media(min-width:700px){.mr-reviews{grid-template-columns:repeat(2,1fr)}}

/* ---------- faq ---------- */
.mr-faq{display:grid;border-top:2px solid var(--c-line)}
.mr-faq-item{border-bottom:1px solid var(--c-line)}
.mr-faq-q{display:flex;width:100%;align-items:center;justify-content:space-between;gap:var(--s-16);min-height:64px;padding:var(--s-16) 0;text-align:left;font-weight:700;font-size:var(--t-20);transition:color var(--dur-1) var(--ease);color:var(--c-navy)}
.mr-faq-q:hover{color:var(--c-blue)}
.mr-faq-q .mr-icon{color:var(--c-blue);transition:transform var(--dur-2) var(--ease)}
.mr-faq-q[aria-expanded="true"] .mr-icon{transform:rotate(45deg)}
.mr-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur-3) var(--ease)}
.mr-faq-a[data-open="true"]{grid-template-rows:1fr}
.mr-faq-a>div{overflow:hidden}
.mr-faq-a p{padding-bottom:var(--s-24);color:var(--c-muted);max-width:40rem}

/* ---------- contact ---------- */
.mr-info{display:grid;gap:var(--s-24);align-content:start}
.mr-info li{display:grid;grid-template-columns:auto 1fr;gap:var(--s-16);align-items:start}
.mr-info .mr-icon{color:var(--c-blue);margin-top:2px}
.mr-info b{display:block}
.mr-socials{display:flex;gap:var(--s-8)}
.mr-social{display:grid;place-items:center;width:48px;height:48px;background:var(--c-navy);color:var(--c-white);clip-path:polygon(var(--slant) 0,100% 0,calc(100% - var(--slant)) 100%,0 100%);transition:background var(--dur-2) var(--ease),color var(--dur-2) var(--ease)}
.mr-social:hover{background:var(--c-yellow);color:var(--c-navy)}
.mr-socials--contact{flex-wrap:wrap;gap:var(--s-16)}
.mr-socials--contact .mr-social{display:inline-flex;min-width:72px;width:auto;height:56px;padding:0 var(--s-24);background:var(--c-blue);color:var(--c-white)}
.mr-socials--contact .mr-social .mr-icon{color:var(--c-white)}
.mr-socials--contact .mr-social:hover{background:var(--c-blue-dark);color:var(--c-white)}
.mr-form{display:grid;gap:var(--s-16);padding:var(--s-24);background:var(--c-white);box-shadow:var(--sh-2);border-top:6px solid var(--c-yellow)}
.mr-field{display:grid;gap:var(--s-4)}
.mr-field label{font-size:var(--t-14);font-weight:700}
.mr-field input,.mr-field select,.mr-field textarea{width:100%;min-height:48px;padding:var(--s-8) var(--s-16);background:var(--c-white);border:2px solid var(--c-line);border-radius:var(--r-sm);transition:border-color var(--dur-1) var(--ease),background var(--dur-1) var(--ease)}
.mr-field textarea{min-height:120px;resize:vertical}
.mr-field input:hover,.mr-field select:hover,.mr-field textarea:hover{border-color:var(--c-blue)}
.mr-field input:focus-visible,.mr-field select:focus-visible,.mr-field textarea:focus-visible{outline:0;border-color:var(--c-blue);background:var(--c-white);box-shadow:0 0 0 3px rgba(26,86,219,.18)}
.mr-two{display:grid;gap:var(--s-16)}
@media(min-width:700px){.mr-two{grid-template-columns:1fr 1fr}}
.mr-map{position:relative;z-index:0;isolation:isolate;height:380px;margin-top:var(--s-48);border:3px solid var(--c-yellow);box-shadow:var(--sh-2);clip-path:polygon(0 0,100% 0,100% 100%,var(--slant-lg) 100%,0 calc(100% - var(--slant-lg)));background:var(--c-sky-50)}
.mr-map .leaflet-container{font:inherit;width:100%;height:100%}
.mr-map .leaflet-tile-pane{filter:saturate(.7) contrast(1.05) hue-rotate(-8deg)}
.mr-map::after{content:"";position:absolute;inset:0;z-index:500;background:var(--c-blue);mix-blend-mode:multiply;opacity:.08;pointer-events:none}
.mr-pin{background:none;border:0}
.mr-pin svg{filter:drop-shadow(0 4px 4px rgba(11,31,58,.35))}

/* ---------- footer ---------- */
.mr-footer{background:var(--c-navy);color:var(--c-white);padding-block:var(--s-64) var(--s-32)}
.mr-footer-grid{display:grid;gap:var(--s-32)}
.mr-footer-logo{display:block;width:96px;height:96px;overflow:hidden;clip-path:polygon(0 0,100% 0,100% 100%,14px 100%,0 calc(100% - 14px))}
.mr-footer-logo img{width:100%;height:100%;object-fit:cover}
.mr-footer h3{margin-bottom:var(--s-16);color:var(--c-yellow)}
.mr-footer li{margin-bottom:var(--s-4)}
.mr-footer li a{display:inline-flex;align-items:center;min-height:36px;color:var(--c-muted-dark);transition:color var(--dur-1) var(--ease)}
.mr-footer li a:hover{color:var(--c-yellow)}
.mr-footer p{color:var(--c-muted-dark);font-size:var(--t-14)}
.mr-copy{display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--s-8);margin-top:var(--s-48);padding-top:var(--s-24);border-top:1px solid var(--c-line-dark)}
@media(min-width:900px){.mr-footer-grid{grid-template-columns:1.2fr 1fr 1.2fr auto}}

/* ---------- reduced motion ---------- */
@media(prefers-reduced-motion:reduce){
  .mr-root *,.mr-root *::before,.mr-root *::after{transition-duration:1ms!important;animation-duration:1ms!important;animation-iteration-count:1!important}
  .mr-reveal{opacity:1;transform:none}
  .mr-hero-shot img{height:100%}
}
`;

// ============================================================
// DATA
// ============================================================
type Category = "scooter" | "underbone" | "big-bike";

interface Motorcycle {
  id: string;
  name: string;
  category: Category;
  cc: number;
  transmission: string;
  fuel: string;
  rate: number;
  blurb: string;
  details: string[];
}

const CATEGORY_LABEL: Record<Category, string> = {
  scooter: "Scooter",
  underbone: "Underbone",
  "big-bike": "Big bike",
};

const MOTORCYCLES: Motorcycle[] = [
  {
    id: "honda-click-125", name: "Honda Click 125i", category: "scooter", cc: 125, transmission: "Automatic", fuel: "Gasoline", rate: 500,
    blurb: "Light, easy to park and sips fuel. The one most first-time renters pick for the city.",
    details: ["Under-seat storage fits a helmet and a small bag", "Fuel tank about 5 L", "Fits 1 rider and 1 passenger", "Mileage limit 150 km per day"],
  },
  {
    id: "yamaha-nmax-155", name: "Yamaha NMAX 155", category: "scooter", cc: 155, transmission: "Automatic", fuel: "Gasoline", rate: 800,
    blurb: "A roomier seat and steadier ride for highway stretches, Tagaytay runs and passengers.",
    details: ["Large under-seat storage", "Fuel tank about 7 L", "Comfortable for 2 adults", "Mileage limit 150 km per day"],
  },
  {
    id: "yamaha-sniper-155", name: "Yamaha Sniper 155", category: "underbone", cc: 155, transmission: "6-speed manual", fuel: "Gasoline", rate: 700,
    blurb: "Sporty and nimble with a real clutch. For riders who like to shift gears on the way to Batangas.",
    details: ["Manual clutch: you must be comfortable on a manual", "Fuel tank about 4 L", "Best for 1 rider with a small bag", "Mileage limit 150 km per day"],
  },
  {
    id: "honda-wave-110", name: "Honda Wave RSX 110", category: "underbone", cc: 110, transmission: "4-speed semi-auto", fuel: "Gasoline", rate: 450,
    blurb: "The everyday workhorse. Easy on fuel and forgiving in traffic, our lowest daily rate.",
    details: ["No hand clutch, just foot shift", "Fuel tank about 4 L", "Fits 1 rider and 1 passenger", "Mileage limit 150 km per day"],
  },
  {
    id: "kawasaki-versys-300", name: "Kawasaki Versys-X 300", category: "big-bike", cc: 296, transmission: "6-speed manual", fuel: "Gasoline", rate: 2500,
    blurb: "Upright seat and long-travel suspension for long days, mountain roads and loaded luggage.",
    details: ["Riders must be 21+ with a motorcycle license", "Fuel tank about 17 L", "Top box available as an add-on", "Mileage limit 200 km per day"],
  },
  {
    id: "enfield-classic-350", name: "Royal Enfield Classic 350", category: "big-bike", cc: 349, transmission: "5-speed manual", fuel: "Gasoline", rate: 2200,
    blurb: "Relaxed, torquey and easy to like. Made for slow scenic rides, not for racing.",
    details: ["Riders must be 21+ with a motorcycle license", "Fuel tank about 13 L", "Single seat plus pillion", "Mileage limit 200 km per day"],
  },
];

const FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All bikes" },
  { id: "scooter", label: "Scooter" },
  { id: "underbone", label: "Underbone" },
  { id: "big-bike", label: "Big bike" },
];

interface RateRow { name: string; spec: string; daily: number; weekly: number; monthly: number }
const RATES: RateRow[] = [
  { name: "Scooter", spec: "125-155cc, automatic", daily: 500, weekly: 3000, monthly: 10500 },
  { name: "Underbone", spec: "110-155cc, manual or semi-auto", daily: 450, weekly: 2700, monthly: 9500 },
  { name: "Big bike", spec: "296-349cc, manual", daily: 2200, weekly: 13000, monthly: 46000 },
];

const INCLUSIONS = [
  "1 helmet per rider, cleaned between rentals",
  "Basic roadside assistance (Metro Manila, Cavite, Laguna, Batangas)",
  "Mileage allowance: 150 km/day (200 km/day on big bikes)",
  "Phone holder mounted on the handlebar",
  "Rain poncho in the under-seat storage",
  "Copy of OR/CR in the bike’s storage box",
];

const ADDONS: { name: string; price: string }[] = [
  { name: "Extra helmet", price: "₱50 / day" },
  { name: "Full-face helmet upgrade", price: "₱100 / day" },
  { name: "Top box", price: "₱100 / day" },
  { name: "Rain jacket set", price: "₱80 / day" },
  { name: "Delivery or pickup (Las Piñas, Parañaque, Muntinlupa)", price: "₱300" },
];

const POLICIES: { icon: "fuel" | "clock" | "wrench"; title: string; text: string }[] = [
  { icon: "fuel", title: "Fuel", text: "Return the bike with the same fuel level you got. If it is more than a quarter tank short, we refuel at pump price plus a ₱100 service fee." },
  { icon: "clock", title: "Late return", text: "One hour grace period. After that it is ₱100 per hour, capped at one full daily rate. Message us early and we will work something out." },
  { icon: "wrench", title: "Extra mileage", text: "Over your daily allowance it is ₱5 per km, counted from the odometer at pickup and return." },
];

const REQUIREMENTS: { title: string; text: string }[] = [
  { title: "Valid driver’s license", text: "A Philippine license with a motorcycle restriction (A or A1). Foreign guests: your home license plus an International Driving Permit. Minimum age 18, or 21 for bikes above 250cc." },
  { title: "Government-issued ID", text: "One valid ID besides your license, such as a UMID, PhilSys ID or postal ID. We record the details and return the card right away." },
  { title: "Passport for foreign guests", text: "We scan the photo page and entry stamp at pickup. We never keep your original passport." },
  { title: "Security deposit", text: "₱3,000 for scooters and underbones, ₱10,000 for big bikes. Refunded after the return inspection, usually the same day, in cash or GCash." },
  { title: "Payment methods", text: "Cash, GCash, Maya or bank transfer. The rental fee is settled at pickup, and add-ons are paid with it." },
  { title: "Return condition", text: "Same fuel level, no new damage, and helmet, keys and phone holder returned. Any deduction from the deposit is itemized and explained." },
];

const WHY_US: { icon: "shield" | "wrench" | "key" | "calendar" | "phone"; title: string; text: string }[] = [
  { icon: "shield", title: "Rates posted in pesos, no surprises", text: "The daily, weekly and monthly rates on this page are what you pay. Deposit and add-ons are listed before you send an inquiry." },
  { icon: "wrench", title: "Bikes serviced between rentals", text: "Brakes, tires, chain, lights and oil are checked every time a bike comes back. Anything that is not right stays in the garage." },
  { icon: "key", title: "A short pickup", text: "Bring your license and ID, walk around the bike with us, sign the sheet and ride. Most pickups take about 15 minutes." },
  { icon: "calendar", title: "Rent for a day or a month", text: "Weekend riders, commuters and long-stay travelers use the same fleet. Longer rentals get a lower daily rate." },
  { icon: "phone", title: "A real person on the phone", text: "If the bike has a problem, message the shop. We pick up during opening hours and reply in the evening." },
];

const STEPS: { title: string; text: string }[] = [
  { title: "Choose your motorcycle", text: "Browse the fleet, compare daily rates and pick a bike that suits your route and license." },
  { title: "Send us an inquiry", text: "Use the form below with your rental period and bike of interest. You can also call or message us." },
  { title: "Confirm details with the shop", text: "We reply with the exact total, the deposit and the documents to bring for your pickup day." },
  { title: "Pick up your motorcycle", text: "Show your license and ID, walk around the bike with us, take the keys and ride." },
];

const STATS: { end: number; decimals: number; suffix: string; label: string }[] = [
  { end: 12, decimals: 0, suffix: "", label: "Bikes in the fleet" },
  { end: 1800, decimals: 0, suffix: "+", label: "Happy renters" },
  { end: 6, decimals: 0, suffix: "", label: "Years operating" },
  { end: 4.9, decimals: 1, suffix: "", label: "Average rating" },
];

interface Review { name: string; bike: string; length: string; stars: number; text: string; photo: string; big?: boolean }
const REVIEWS: Review[] = [
  { name: "Marco D.", bike: "Honda Click 125i", length: "5 days", stars: 5, photo: "testimonial1", big: true, text: "I sent a message the night before. The helmet and phone holder were already on the bike, and my deposit was back in GCash within the hour after I returned it on Sunday." },
  { name: "Aiko T.", bike: "Yamaha NMAX 155", length: "2 weeks", stars: 5, photo: "testimonial2", text: "They checked my home license and my international permit, then showed me the route to Tagaytay on a map. No pressure and no hidden charges." },
  { name: "Rhea S.", bike: "Yamaha Sniper 155", length: "1 month", stars: 5, photo: "testimonial3", text: "I commuted to Makati for a month on the monthly rate. The bike got an oil check halfway through at no extra cost." },
  { name: "Daniel W.", bike: "Royal Enfield Classic 350", length: "3 days", stars: 4, photo: "testimonial4", text: "A great bike for the Batangas coast. I returned it an hour late and they charged me exactly what the policy said." },
];

const FAQS: { q: string; a: string }[] = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Foreign guests need their home license, an International Driving Permit and their passport. We scan the passport at pickup and return it to you right away." },
  { q: "What happens if the bike breaks down?", a: "Call or message the shop. Within our service area (Metro Manila, Cavite, Laguna and Batangas) we send assistance or swap the bike. Repairs from normal wear are on us." },
  { q: "Can I take the bike on a ferry?", a: "Yes, for ferry routes inside the Luzon area, such as Batangas to Mindoro. Tell us your route first so we can note it on the rental sheet. Please ask before taking a bike to any other island group." },
  { q: "What if I return the bike late?", a: "You get a one-hour grace period. After that it is ₱100 per hour, up to one full daily rate. Message us if you are running late and we can often extend the rental." },
  { q: "Is there a mileage limit?", a: "150 km per day on scooters and underbones, and 200 km per day on big bikes. Extra distance is ₱5 per km. Weekly and monthly rentals add the allowance up." },
  { q: "How do I get my deposit back?", a: "We inspect the bike when you return it. If it has no new damage and the fuel level matches, the full deposit is refunded the same day in cash or GCash." },
  { q: "Do you provide helmets and rain gear?", a: "One helmet per rider and a rain poncho are included. Extra helmets, full-face helmets, rain jackets and top boxes are available as add-ons." },
  { q: "Can I pick up or return outside opening hours?", a: "Pickup and return are from 8:00 AM to 7:00 PM daily. Early or late handover is possible for longer rentals if you arrange it with us in advance." },
];

const SHOP = {
  name: "ELL Motorcycle Rental",
  addressLine1: "Unit 3, 128 Alabang-Zapote Road",
  addressLine2: "Pamplona Tres, Las Piñas City 1740",
  phone: "+63 917 555 0142",
  email: "hello@ellrental.ph",
  hours: "Daily, 8:00 AM to 7:00 PM",
};

const NAV_LINKS: { id: string; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "bikes", label: "Our Motorcycles" },
  { id: "rates", label: "Rates & Requirements" },
  { id: "how", label: "How It Works" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

const MIN_RATE = Math.min(...MOTORCYCLES.map((m) => m.rate));

// ============================================================
// HELPERS
// ============================================================
const peso = (n: number): string => "₱" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const bikeImage = (id: string): string => MOTORCYCLE_IMAGES[id]?.url ?? "";
const siteImage = (id: string): string => SITE_IMAGES[id]?.url ?? "";

function goTo(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

// ============================================================
// HOOKS
// ============================================================

/** Returns a callback ref and a flag that flips to true once the element enters the viewport. */
function useInView(threshold = 0.2): [(node: Element | null) => void, boolean] {
  const [node, setNode] = useState<Element | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!node || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [node, seen, threshold]);
  return [setNode, seen];
}

/** True once the page has scrolled past a small offset (used to compact the navbar). */
function useScrolled(offset = 24): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

// ============================================================
// ICONS (one 24px grid, one stroke weight)
// ============================================================
interface SvgProps { size?: number; children: ReactNode }
function Svg({ size = 24, children }: SvgProps) {
  return (
    <svg className="mr-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}
interface IconProps { size?: number }
const IconHelmet = (p: IconProps) => (<Svg {...p}><path d="M4 16a8 8 0 0 1 16 0v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /><path d="M11 12h9" /><path d="M8 19v-2" /></Svg>);
const IconKey = (p: IconProps) => (<Svg {...p}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></Svg>);
const IconFuel = (p: IconProps) => (<Svg {...p}><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14" /><path d="M7 8h6" /><path d="M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3" /></Svg>);

const IconCalendar = (p: IconProps) => (<Svg {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Svg>);
const IconPin = (p: IconProps) => (<Svg {...p}><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Svg>);
const IconWrench = (p: IconProps) => (<Svg {...p}><path d="M15 4a4.5 4.5 0 0 0-4 6L3.5 17.5a2 2 0 0 0 3 3L14 13a4.5 4.5 0 0 0 6-4l-3 3-3-1-1-3z" /></Svg>);
const IconShield = (p: IconProps) => (<Svg {...p}><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></Svg>);
const IconPhone = (p: IconProps) => (<Svg {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Svg>);
const IconMail = (p: IconProps) => (<Svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Svg>);
const IconClock = (p: IconProps) => (<Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>);
const IconCheck = (p: IconProps) => (<Svg {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>);
const IconArrow = (p: IconProps) => (<Svg {...p}><path d="M4 12h15M13 6l6 6-6 6" /></Svg>);
const IconPlus = (p: IconProps) => (<Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>);
const IconMenu = (p: IconProps) => (<Svg {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>);
const IconClose = (p: IconProps) => (<Svg {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>);
const IconStar = (p: IconProps) => (<Svg {...p}><path className="mr-star" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></Svg>);
const IconFacebook = (p: IconProps) => (<Svg {...p}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8z" /></Svg>);
const IconInstagram = (p: IconProps) => (<Svg {...p}><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /><path d="M17 7h.01" /></Svg>);
const IconTiktok = (p: IconProps) => (<Svg {...p}><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 4c.4 2.4 2 4 4.5 4.2" /></Svg>);

function PolicyIcon({ name }: { name: "fuel" | "clock" | "wrench" }) {
  if (name === "fuel") return <IconFuel />;
  if (name === "clock") return <IconClock />;
  return <IconWrench />;
}
function WhyIcon({ name }: { name: "shield" | "wrench" | "key" | "calendar" | "phone" }) {
  if (name === "shield") return <IconShield />;
  if (name === "wrench") return <IconWrench />;
  if (name === "key") return <IconKey />;
  if (name === "calendar") return <IconCalendar />;
  return <IconPhone />;
}

// ============================================================
// SMALL HELPERS
// ============================================================

/** Fade/slide in when scrolled into view, with an optional stagger delay in ms. */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView(0.12);
  return (
    <div ref={ref} className={`mr-reveal ${seen ? "mr-in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Animated number that counts up once visible. */
function Counter({ end, decimals = 0, suffix = "" }: { end: number; decimals?: number; suffix?: string }) {
  const [ref, seen] = useInView(0.4);
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 1 : 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(end * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, end]);
  const text = value.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return <span ref={ref} className="mr-num">{text}{suffix}</span>;
}

/** Anchor that smooth-scrolls inside the page without touching global scroll styles. */
function Anchor({ to, className, children, onNavigate }: { to: string; className?: string; children: ReactNode; onNavigate?: () => void }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        goTo(to);
        if (onNavigate) onNavigate();
      }}
    >
      {children}
    </a>
  );
}

/** One header pattern for every section: numbered eyebrow, display headline, short intro. */
function SectionHeader({ num, eyebrow, title, intro }: { num: string; eyebrow: string; title: string; intro: string }) {
  return (
    <Reveal>
      <header className="mr-sh">
        <span className="mr-eyebrow mr-label"><span className="mr-num">{num}</span> {eyebrow}</span>
        <h2 className="mr-display mr-h-sec">{title}</h2>
        <p className="mr-lead">{intro}</p>
      </header>
    </Reveal>
  );
}

/** Photo with the shared image treatment (tint, diagonal corner, fixed aspect ratio). */
function Photo({ src, alt, ratio, eager = false, w = 1200, h = 900 }: { src: string; alt: string; ratio?: "sq" | "wide" | "tall"; eager?: boolean; w?: number; h?: number }) {
  const cls = ratio ? `mr-photo mr-photo--${ratio}` : "mr-photo";
  return (
    <div className={cls}>
      <img
        src={src}
        alt={alt}
        width={w}
        height={h}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        {...(eager ? { fetchPriority: "high" as const } : {})}
      />
    </div>
  );
}

// ============================================================
// LOADER: first-load screen with the logo
// ============================================================
function Loader({ done }: { done: boolean }) {
  return (
    <div className={`mr-loader ${done ? "mr-loader--out" : ""}`} role="status" aria-live="polite" aria-label="Loading ELL Motorcycle Rental">
      <div className="mr-loader-inner">
        <div className="mr-loader-logo">
          <img src={LOGO.url} width={220} height={220} alt="ELL Motorcycle Rental logo" referrerPolicy="no-referrer" decoding="async" loading="eager" />
        </div>
        <p className="mr-loader-text">Getting the bikes ready</p>
        <div className="mr-loader-road" aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}

// ============================================================
// NAVIGATION
// ============================================================
function Navigation() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="mr-nav" data-scrolled={scrolled}>
      <div className="mr-container">
        <div className="mr-nav-bar">
          <Anchor to="home" className="mr-nav-logo">
            <img src={LOGO.url} width={56} height={56} alt="ELL Motorcycle Rental logo - go to top" referrerPolicy="no-referrer" decoding="async" />
          </Anchor>
          <nav aria-label="Primary" className="mr-nav-links">
            {NAV_LINKS.map((l) => (
              <Anchor key={l.id} to={l.id}>{l.label}</Anchor>
            ))}
          </nav>
          <Anchor to="contact" className="mr-btn mr-btn-1 mr-nav-cta">Contact Us</Anchor>
          <button type="button" className="mr-burger" aria-label="Open menu" aria-expanded={open} aria-controls="mr-drawer" onClick={() => setOpen(true)}>
            <IconMenu size={28} />
          </button>
        </div>
      </div>

      <div id="mr-drawer" className="mr-drawer" data-open={open} aria-hidden={!open}>
        <div className="mr-drawer-back" onClick={() => setOpen(false)} />
        <div className="mr-drawer-panel" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="mr-drawer-top">
            <button type="button" className="mr-burger" aria-label="Close menu" onClick={() => setOpen(false)}>
              <IconClose size={28} />
            </button>
          </div>
          <nav aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <Anchor key={l.id} to={l.id} onNavigate={() => setOpen(false)}>{l.label}</Anchor>
            ))}
          </nav>
          <Anchor to="contact" className="mr-btn mr-btn-1 mr-btn-block" onNavigate={() => setOpen(false)}>Contact Us</Anchor>
        </div>
      </div>
    </header>
  );
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  const shotRef = useRef<HTMLImageElement>(null);

  // Subtle parallax on the hero image (skipped for reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = shotRef.current;
        if (el) el.style.transform = `translate3d(0, ${Math.min(window.scrollY, 900) * 0.08}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const facts: { icon: ReactNode; text: string }[] = [
    { icon: <IconHelmet size={20} />, text: "Helmet included" },
    { icon: <IconShield size={20} />, text: "No hidden fees" },
    { icon: <IconClock size={20} />, text: "Pickup from 8 AM" },
    { icon: <IconKey size={20} />, text: `Daily rates from ${peso(MIN_RATE)}` },
  ];

  return (
    <section id="home" className="mr-hero" aria-labelledby="mr-hero-title">
      <div className="mr-container">
        <div className="mr-hero-grid">
          <div className="mr-hero-copy">
            <Reveal>
              <span className="mr-eyebrow mr-label">Las Piñas motorcycle rental</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 id="mr-hero-title" className="mr-display mr-h-hero">
                Hand over the ID.<br /><span className="mr-hl">Take the keys.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mr-lead" style={{ maxWidth: "30rem", color: "var(--c-muted-dark)" }}>
                ELL Motorcycle Rental lends well-kept scooters, underbones and big bikes by the day, week or month. Helmet included, deposit refunded when you return the bike.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mr-hero-actions">
                <Anchor to="bikes" className="mr-btn mr-btn-1">View Our Motorcycles <IconArrow size={20} /></Anchor>
                <Anchor to="rates" className="mr-btn mr-btn-2">Rates &amp; Requirements</Anchor>
              </div>
            </Reveal>
          </div>
          <div className="mr-hero-media">
            <div className="mr-hero-shot">
              <img ref={shotRef} src={siteImage("hero")} width={1600} height={1200} alt="A rental motorcycle parked on a quiet green road under a blue sky, ready for pickup" loading="eager" decoding="async" fetchPriority="high" />
            </div>
            <div className="mr-rate-tag">
              <span className="mr-label">Rentals from</span>
              <b>{peso(MIN_RATE)} / day</b>
            </div>
          </div>
        </div>
        <br />
        <ul className="mr-trust" aria-label="Rental highlights">
          {facts.map((f) => (
            <li key={f.text}>{f.icon}<span>{f.text}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ============================================================
// FLEET
// ============================================================
function BikeCard({ bike }: { bike: Motorcycle }) {
  const [open, setOpen] = useState(false);
  const panelId = `mr-details-${bike.id}`;
  return (
    <article className="mr-card">
      <div className="mr-card-media">
        <Photo src={bikeImage(bike.id)} alt={`${bike.name}, a ${CATEGORY_LABEL[bike.category].toLowerCase()} available for rent`} w={1000} h={750} />
        <div className="mr-rate-tag">
          <span className="mr-label">Per day</span>
          <b>{peso(bike.rate)}</b>
        </div>
      </div>
      <div className="mr-card-body">
        <span className="mr-cat mr-label">{CATEGORY_LABEL[bike.category]}</span>
        <h3 className="mr-display mr-h-card">{bike.name}</h3>
        <dl className="mr-specs">
          <div><dt>Engine</dt><dd>{bike.cc}cc</dd></div>
          <div><dt>Gearbox</dt><dd>{bike.transmission}</dd></div>
          <div><dt>Fuel</dt><dd>{bike.fuel}</dd></div>
        </dl>
        <p className="mr-small">{bike.blurb}</p>
        <div id={panelId} className="mr-details" data-open={open}>
          <div>
            <ul>
              {bike.details.map((d) => (
                <li key={d}><IconCheck size={18} /><span>{d}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mr-card-actions">
          <button type="button" className="mr-btn mr-btn-2 mr-btn-block" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
            {open ? "Hide Details" : "View Details"}
          </button>
          <Anchor to="contact" className="mr-btn mr-btn-1 mr-btn-block">Ask About This Bike</Anchor>
        </div>
      </div>
    </article>
  );
}

function Fleet() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const list = filter === "all" ? MOTORCYCLES : MOTORCYCLES.filter((m) => m.category === filter);
  return (
    <section id="bikes" className="mr-sec mr-sec--light" aria-labelledby="mr-fleet-title">
      <div className="mr-container">
        <SectionHeader num="01" eyebrow="Our motorcycles" title="The fleet, ready at the counter" intro="Six bikes we rent out most. Every bike is serviced between rentals and comes with a helmet. Rates are per day, in pesos." />
        <h3 id="mr-fleet-title" className="mr-visually-hidden">Motorcycle fleet</h3>
        <div className="mr-filters" role="group" aria-label="Filter motorcycles by category">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className="mr-chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
        <div className="mr-strip" tabIndex={0} role="region" aria-label="Motorcycles, scroll sideways to see more">
          {list.map((b) => (
            <BikeCard key={b.id} bike={b} />
          ))}
          {list.length === 0 && <p className="mr-empty">No bikes in this category right now.</p>}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// RATES AND WHAT'S INCLUDED
// ============================================================
function Rates() {
  return (
    <section id="rates" className="mr-sec mr-sec--tint" aria-label="Rental rates">
      <div className="mr-container">
        <SectionHeader num="02" eyebrow="Rates & what’s included" title="One rate card, no fine print" intro="Weekly rentals run about 15% below the daily rate and monthly rentals about 30% below. Deposit and add-ons are listed here too." />
        <div className="mr-grid">
          <div className="mr-col-7">
            <Reveal>
              <div className="mr-receipt" role="group" aria-label="Rate card">
                <div className="mr-receipt-head">
                  <div>
                    <p className="mr-label" style={{ color: "var(--c-blue-dark)" }}>Rate card</p>
                    <h3 className="mr-display mr-h-card">{SHOP.name}</h3>
                  </div>
                  <p className="mr-small mr-num">PHP · per bike</p>
                </div>
                {RATES.map((r) => (
                  <div key={r.name} className="mr-receipt-row">
                    <header>
                      <h4 className="mr-display mr-h-sm">{r.name}</h4>
                      <span className="mr-small">{r.spec}</span>
                    </header>
                    <div className="mr-price"><span className="mr-label mr-small">Daily</span><b className="mr-num">{peso(r.daily)}</b></div>
                    <div className="mr-price"><span className="mr-label mr-small">Weekly</span><b className="mr-num">{peso(r.weekly)}</b><span className="mr-save">Save {peso(r.daily * 7 - r.weekly)}</span></div>
                    <div className="mr-price"><span className="mr-label mr-small">Monthly</span><b className="mr-num">{peso(r.monthly)}</b><span className="mr-save">Save {peso(r.daily * 30 - r.monthly)}</span></div>
                  </div>
                ))}
                <p className="mr-receipt-foot"><IconShield size={20} /> Rates shown are starting rates by category. Each bike’s own daily rate is on its card above.</p>
              </div>
            </Reveal>
          </div>
          <div className="mr-col-5 mr-stack">
            <Reveal delay={80}>
              <div className="mr-panel">
                <h3 className="mr-display mr-h-sm">What’s included</h3>
                <ul className="mr-check">
                  {INCLUSIONS.map((i) => (<li key={i}><IconCheck size={20} /><span>{i}</span></li>))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="mr-panel">
                <h3 className="mr-display mr-h-sm">Optional add-ons</h3>
                <ul className="mr-addons">
                  {ADDONS.map((a) => (<li key={a.name}><span>{a.name}</span><b className="mr-num">{a.price}</b></li>))}
                </ul>
              </div>
            </Reveal>
          </div>
          <div className="mr-col-12">
            <Reveal delay={100}>
              <ul className="mr-policy mr-grid" style={{ marginTop: "var(--s-32)" }}>
                {POLICIES.map((p) => (
                  <li key={p.title} className="mr-col-4">
                    <PolicyIcon name={p.icon} />
                    <div>
                      <h4 className="mr-display mr-h-sm">{p.title}</h4>
                      <p className="mr-small" style={{ marginTop: "var(--s-4)" }}>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// REQUIREMENTS AND TERMS
// ============================================================
function Requirements() {
  return (
    <section id="requirements" className="mr-sec mr-sec--dark" aria-label="Requirements and rental terms">
      <div className="mr-container">
        <SectionHeader num="03" eyebrow="Requirements & terms" title="Bring these on pickup day" intro="Six things to have with you at the counter. Missing a document? Message us first and we will tell you what works." />
        <Reveal>
          <div className="mr-ticket">
            <ol className="mr-ticket-main" aria-label="Renter checklist">
              {REQUIREMENTS.map((r, i) => (
                <li key={r.title} className="mr-req">
                  <span className="mr-req-n mr-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="mr-display mr-h-sm">{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="mr-ticket-stub mr-stub" aria-label="Deposit summary">
              <p className="mr-label">Rental ticket</p>
              <div className="mr-stub-row"><span>Scooter / underbone deposit</span><b className="mr-num">{peso(3000)}</b></div>
              <div className="mr-stub-row"><span>Big bike deposit</span><b className="mr-num">{peso(10000)}</b></div>
              <div className="mr-stub-row"><span>Pickup and return</span><b>8 AM - 7 PM</b></div>
              <p className="mr-small">Deposit is refunded after the return inspection, usually the same day.</p>
              <Anchor to="contact" className="mr-btn mr-btn-2 mr-btn-block">Send an Inquiry</Anchor>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================
// WHY CHOOSE US
// ============================================================
function WhyUs() {
  return (
    <section id="why" className="mr-sec mr-sec--light" aria-label="Why choose us">
      <div className="mr-container">
        <SectionHeader num="04" eyebrow="Why choose us" title="Small shop, careful about the details" intro="We run one pickup point and a small fleet, so we can look after each rental properly." />
        <div className="mr-grid">
          <div className="mr-col-7">
            <ul className="mr-why-list">
              {WHY_US.map((w, i) => (
                <li key={w.title}>
                  <WhyIcon name={w.icon} />
                  <Reveal delay={i * 60}>
                    <h3 className="mr-display mr-h-card">{w.title}</h3>
                    <p>{w.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <div className="mr-col-5 mr-why-media">
            <Reveal>
              <Photo src={siteImage("whyUs")} alt="A clean, well-maintained motorcycle parked on a sunlit road" ratio="tall" w={1000} h={1250} />
            </Reveal>
            <Reveal delay={100}>
              <div className="mr-quote"><p>If a bike isn’t something we would ride ourselves, it doesn’t go out.</p></div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// HOW IT WORKS
// ============================================================
function HowItWorks() {
  return (
    <section id="how" className="mr-sec mr-sec--tint" aria-label="How it works">
      <div className="mr-container">
        <SectionHeader num="05" eyebrow="How it works" title="From inquiry to keys in four steps" intro="No online booking, just a quick conversation with the shop so the bike and the price are clear before you arrive." />
        <ol className="mr-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="mr-step">
              <span className="mr-step-n mr-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <Reveal delay={i * 80}>
                <h3 className="mr-display mr-h-card">{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ============================================================
// ABOUT US
// ============================================================
function About() {
  return (
    <section id="about" className="mr-sec mr-sec--dark" aria-label="About us">
      <div className="mr-container">
        <SectionHeader num="06" eyebrow="About us" title="Built from the routes we ride ourselves" intro="ELL Motorcycle Rental grew out of weekend trips around Las Piñas and Tagaytay, when friends kept asking to borrow our bikes. We turned that habit into a small shop with clear rates, serviced motorcycles and riders who actually know the roads." />
        <div className="mr-grid">
          <div className="mr-col-5">
            <Reveal><Photo src={siteImage("about")} alt="A mechanic servicing a motorcycle in the ELL garage" w={1200} h={900} /></Reveal>
          </div>
          <div className="mr-col-7 mr-about-copy">
            <Reveal>
              <p>We ride these roads ourselves. That is why we know a bike for the city is not the same as a bike for a mountain loop, and why we ask where you are going before we hand over the keys.</p>
            </Reveal>
            <Reveal delay={80}>
              <p>Our rule is simple: clear rates, bikes in working order, and a person who answers the phone. When something goes wrong on the road, we want to hear about it early so we can fix it.</p>
            </Reveal>
            <Reveal delay={140}>
              <div className="mr-mission">
                <p className="mr-label" style={{ color: "var(--c-yellow)" }}>Our commitment</p>
                <p style={{ color: "var(--c-white)", fontSize: "var(--t-20)" }}>Every renter leaves with a safe bike, a fair price and a route they feel good about.</p>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="mr-stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="mr-stat">
                <b><Counter end={s.end} decimals={s.decimals} suffix={s.suffix} /></b>
                <span className="mr-small">{s.label}</span>
              </div>
            </Reveal>
          ))}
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
    <section id="reviews" className="mr-sec mr-sec--light" aria-label="Customer reviews">
      <div className="mr-container">
        <SectionHeader num="07" eyebrow="Rider reviews" title="What renters say after the ride" intro="Short notes from people who rented from us, including how long they kept the bike." />
        <div className="mr-reviews">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 80} className={r.big ? "mr-review mr-review--big" : "mr-review"}>
              <div className="mr-stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((n) => (
                  <span key={n} style={{ opacity: n < r.stars ? 1 : 0.25 }}><IconStar size={20} /></span>
                ))}
              </div>
              <blockquote>{r.text}</blockquote>
              <div className="mr-who">
                <Photo src={siteImage(r.photo)} alt={`Portrait of ${r.name}, a renter`} ratio="sq" w={112} h={112} />
                <p><b>{r.name}</b>{r.bike} · {r.length}</p>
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
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="mr-sec mr-sec--tint" aria-label="Frequently asked questions">
      <div className="mr-container">
        <div className="mr-grid">
          <div className="mr-col-5">
            <SectionHeader num="08" eyebrow="FAQ" title="Questions renters ask first" intro="Can’t find your answer? Send us an inquiry and we will reply the same day." />
            <Anchor to="contact" className="mr-link">Ask us directly <IconArrow size={20} /></Anchor>
          </div>
          <div className="mr-col-7">
            <div className="mr-faq">
              {FAQS.map((f, i) => {
                const open = openIndex === i;
                return (
                  <div key={f.q} className="mr-faq-item">
                    <h3>
                      <button type="button" className="mr-faq-q" aria-expanded={open} aria-controls={`mr-faq-a-${i}`} id={`mr-faq-q-${i}`} onClick={() => setOpenIndex(open ? null : i)}>
                        <span>{f.q}</span>
                        <IconPlus />
                      </button>
                    </h3>
                    <div id={`mr-faq-a-${i}`} role="region" aria-labelledby={`mr-faq-q-${i}`} className="mr-faq-a" data-open={open}>
                      <div><p>{f.a}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// MAP (Leaflet loaded from CDN inside useEffect)
// ============================================================
interface LMap { remove(): void }
interface LMarker { addTo(map: LMap): LMarker; bindPopup(html: string): LMarker; openPopup(): LMarker }
interface LTile { addTo(map: LMap): LTile }
interface LeafletStatic {
  map(el: HTMLElement, opts: { center: [number, number]; zoom: number; scrollWheelZoom: boolean; dragging: boolean }): LMap;
  tileLayer(url: string, opts: { attribution: string; maxZoom: number }): LTile;
  divIcon(opts: { className: string; html: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
  marker(latlng: [number, number], opts: { icon: unknown }): LMarker;
}
const getLeaflet = (): LeafletStatic | undefined => (window as unknown as { L?: LeafletStatic }).L;

const PIN_SVG =
  '<svg width="40" height="48" viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 46C20 46 36 30 36 18a16 16 0 0 0-32 0c0 12 16 28 16 28z" fill="#F5C400" stroke="#0B1F3A" stroke-width="2"/><circle cx="20" cy="18" r="6" fill="#0B1F3A" stroke="#F5C400" stroke-width="2"/></svg>';

function MapView() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const holder: { map: LMap | null } = { map: null };
    let cancelled = false;

    const build = () => {
      const L = getLeaflet();
      if (!L || cancelled || holder.map) return;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const map = L.map(box, { center: [MAP_CONFIG.lat, MAP_CONFIG.lng], zoom: MAP_CONFIG.zoom, scrollWheelZoom: false, dragging: !coarse });
      holder.map = map;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
      const icon = L.divIcon({ className: "mr-pin", html: PIN_SVG, iconSize: [40, 48], iconAnchor: [20, 46], popupAnchor: [0, -42] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon })
        .addTo(map)
        .bindPopup(`<strong>${MAP_CONFIG.markerLabel}</strong><br/>${SHOP.addressLine1}<br/>${SHOP.addressLine2}`)
        .openPopup();
    };

    if (!document.getElementById("mr-leaflet-css")) {
      const link = document.createElement("link");
      link.id = "mr-leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    const existing = document.getElementById("mr-leaflet-js");
    if (getLeaflet()) {
      build();
    } else if (existing) {
      existing.addEventListener("load", build);
    } else {
      const script = document.createElement("script");
      script.id = "mr-leaflet-js";
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.addEventListener("load", build);
      document.body.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (existing) existing.removeEventListener("load", build);
      if (holder.map) {
        holder.map.remove();
        holder.map = null;
      }
    };
  }, []);

  return <div ref={boxRef} className="mr-map" role="region" aria-label={`Map showing the ELL Motorcycle Rental pickup shop at ${SHOP.addressLine1}, ${SHOP.addressLine2}`} />;
}

// ============================================================
// CONTACT
// ============================================================
function Contact() {
  return (
    <section id="contact" className="mr-sec mr-sec--light" aria-label="Contact and pickup location">
      <div className="mr-container">
        <SectionHeader num="09" eyebrow="Contact & pickup" title="Tell us when and what you’d like to ride" intro="Send an inquiry with your dates and the bike you have in mind. We reply with the exact total and what to bring." />
        <div className="mr-grid">
          <div className="mr-col-5 mr-info">
            <Reveal>
              <ul className="mr-info">
                <li><IconPin /><div><b>Pickup shop</b><span>{SHOP.addressLine1}<br />{SHOP.addressLine2}</span></div></li>
                <li><IconPhone /><div><b>Phone / Viber</b><a href="tel:+639175550142">{SHOP.phone}</a></div></li>
                <li><IconMail /><div><b>Email</b><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></div></li>
                <li><IconClock /><div><b>Opening hours</b><span>{SHOP.hours}</span></div></li>
              </ul>
            </Reveal>
            <Reveal delay={80}>
              <div className="mr-socials mr-socials--contact" aria-label="Social links">
                <a className="mr-social" href={SOCIAL_LINKS.facebook.url} aria-label={SOCIAL_LINKS.facebook.label} target="_blank" rel="noopener noreferrer"><IconFacebook /></a>
                <a className="mr-social" href={SOCIAL_LINKS.instagram.url} aria-label={SOCIAL_LINKS.instagram.label} target="_blank" rel="noopener noreferrer"><IconInstagram /></a>
                <a className="mr-social" href={SOCIAL_LINKS.tiktok.url} aria-label={SOCIAL_LINKS.tiktok.label} target="_blank" rel="noopener noreferrer"><IconTiktok /></a>
              </div>
            </Reveal>
          </div>
          <div className="mr-col-7">
            <Reveal>
              <div className="mr-form" role="form" aria-label="Rental inquiry form">
                <div className="mr-two">
                  <div className="mr-field"><label htmlFor="mr-name">Full name</label><input id="mr-name" name="name" type="text" placeholder="Juan dela Cruz" autoComplete="name" /></div>
                  <div className="mr-field"><label htmlFor="mr-email">Email</label><input id="mr-email" name="email" type="email" placeholder="you@email.com" autoComplete="email" /></div>
                </div>
                <div className="mr-two">
                  <div className="mr-field"><label htmlFor="mr-phone">Phone number</label><input id="mr-phone" name="phone" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></div>
                  <div className="mr-field">
                    <label htmlFor="mr-bike">Motorcycle of interest</label>
                    <select id="mr-bike" name="bike" defaultValue="">
                      <option value="" disabled>Select a motorcycle</option>
                      {MOTORCYCLES.map((m) => (<option key={m.id} value={m.id}>{m.name} - {peso(m.rate)}/day</option>))}
                    </select>
                  </div>
                </div>
                <div className="mr-field"><label htmlFor="mr-period">Rental period</label><input id="mr-period" name="period" type="text" placeholder="e.g. 3 days, starting Dec 12" /></div>
                <div className="mr-field"><label htmlFor="mr-message">Message or question</label><textarea id="mr-message" name="message" placeholder="Tell us your route, license type or anything you want to ask." /></div>
                <button type="button" className="mr-btn mr-btn-1 mr-btn-block">Send Inquiry <IconArrow size={20} /></button>
              </div>
            </Reveal>
          </div>
        </div>
        <MapView />
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer className="mr-footer">
      <div className="mr-container">
        <div className="mr-footer-grid">
          <div>
            <Anchor to="home" className="mr-footer-logo">
              <img src={LOGO.url} width={96} height={96} alt="ELL Motorcycle Rental logo" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
            </Anchor>
          </div>
          <nav aria-label="Footer">
            <h3 className="mr-display mr-h-sm">Explore</h3>
            <ul>
              {NAV_LINKS.map((l) => (<li key={l.id}><Anchor to={l.id}>{l.label}</Anchor></li>))}
            </ul>
          </nav>
          <div>
            <h3 className="mr-display mr-h-sm">Contact</h3>
            <p>{SHOP.addressLine1}<br />{SHOP.addressLine2}</p>
            <p style={{ marginTop: "var(--s-8)" }}>{SHOP.phone}<br />{SHOP.email}<br />{SHOP.hours}</p>
          </div>
          <div>
            <h3 className="mr-display mr-h-sm">Follow</h3>
            <div className="mr-socials">
              <a className="mr-social" href={SOCIAL_LINKS.facebook.url} aria-label={SOCIAL_LINKS.facebook.label} target="_blank" rel="noopener noreferrer"><IconFacebook /></a>
              <a className="mr-social" href={SOCIAL_LINKS.instagram.url} aria-label={SOCIAL_LINKS.instagram.label} target="_blank" rel="noopener noreferrer"><IconInstagram /></a>
              <a className="mr-social" href={SOCIAL_LINKS.tiktok.url} aria-label={SOCIAL_LINKS.tiktok.label} target="_blank" rel="noopener noreferrer"><IconTiktok /></a>
            </div>
          </div>
        </div>
        <div className="mr-copy">
          <p>© 2026 {SHOP.name}. All rights reserved.</p>
          <p>Rates in Philippine pesos. Helmet included with every rental.</p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// PAGE
// ============================================================
export default function Page() {
  const [ready, setReady] = useState(false);
  const [gone, setGone] = useState(false);

  // Favicon from LOGO.url
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = LOGO.url;
  }, []);

  // Loading screen: waits for the page load event plus a short minimum so the logo is seen
  useEffect(() => {
    let minDone = false;
    let loaded = document.readyState === "complete";
    const finish = () => {
      if (minDone && loaded) setReady(true);
    };
    const minTimer = window.setTimeout(() => {
      minDone = true;
      finish();
    }, 1500);
    const safety = window.setTimeout(() => setReady(true), 5000);
    const onLoad = () => {
      loaded = true;
      finish();
    };
    if (!loaded) window.addEventListener("load", onLoad);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(safety);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setGone(true), 600);
    return () => window.clearTimeout(t);
  }, [ready]);

  return (
    <div className={`mr-root ${fontDisplay.variable} ${fontBody.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {!gone && <Loader done={ready} />}
      <Navigation />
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