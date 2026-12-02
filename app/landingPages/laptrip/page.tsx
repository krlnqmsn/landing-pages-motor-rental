"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF — LAP TRIP Motocar Rentals ("Lapter in every trip"), big bike rentals only
Mark: cartoon tire mascot with dragonfly wings, chunky rounded 3D lettering with an orange drop shadow, navy outlines.
Colors (sampled from logo):
  #FFC73A sun yellow  = surfaces / hero band
  #FFE066 light yellow = highlights, hover
  #F28C1B orange      = accents, rate tags, signature shadow
  #23215F navy        = actions (buttons), text, outlines
  #FFF6DA cream       = light surfaces (tinted toward the yellow); #3E4C73 tire steel = muted text/borders
Personality: playful, bold, friendly. Style: sticker-like and sporty. Motif: the wing slant (angled corner cut) on buttons, photos, dividers.
Fonts: Fredoka (rounded display, matches the lettering) + DM Sans (body).
Avoid: purple/blue gradients, glass effects, neon, dark moody "racing" looks, sharp corporate minimalism, emoji icons.
*/
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Fredoka, DM_Sans } from "next/font/google";

const display = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--mr-font-display", display: "swap", fallback: ["Arial Rounded MT Bold", "Trebuchet MS", "sans-serif"] });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--mr-font-body", display: "swap", fallback: ["system-ui", "Segoe UI", "sans-serif"] });

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO = {
  label: "Brand logo (loading screen, navbar, footer, favicon)",
  url: "https://scontent.fmnl17-4.fna.fbcdn.net/v/t39.30808-6/467397487_122208642068024944_2333515942894566855_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=I4ExrYmU0wUQ7kNvwFKuTeU&_nc_oc=Adqo2qT4dOfR1cgNvslPObQN5_wWXyDJjF4_lKrCC_ucRU3ITm61HnovXSCOyf51U2M&_nc_zt=23&_nc_ht=scontent.fmnl17-4.fna&_nc_gid=ddtY9U2XBy3oxuUW9Hd4hw&_nc_ss=7b3a8&oh=00_AQWAunzBhXVuBeIhT5qy9dOA6cm-McI-dEMFhTQYoH9c_w&oe=6B158B0E",
};

// ===== SITE IMAGES =====
const SITE_IMAGES = {
  hero: { label: "HERO - main image at top of the page (uses the brand logo)", url: LOGO.url },
  about: { label: "ABOUT US - bike photo beside the story", url: "https://i.pinimg.com/736x/ef/df/ef/efdfefbb5d93f7206205635e7dddf76e.jpg" },
  whyUs: { label: "WHY CHOOSE US - side image", url: "https://i.pinimg.com/736x/1f/a6/06/1fa6066460d3bfd1d85e99bdd1315d1c.jpg" },
  contact: { label: "CONTACT - pickup bike photo beside the form", url: "https://i.pinimg.com/736x/17/d0/71/17d071d8bbe5d4a328193dc75ec36675.jpg" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  "naked-800": { label: "MOTORCYCLE - Naked 800 (naked big bike)", url: "https://i.pinimg.com/736x/61/05/42/610542fad36a1e80c809ce74c0574860.jpg" },
  "sport-650": { label: "MOTORCYCLE - Sport 650 (sport big bike)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "adv-800": { label: "MOTORCYCLE - Adventure 800 (adventure big bike)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "cruiser-900": { label: "MOTORCYCLE - Cruiser 900 (cruiser big bike)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "sport-1000": { label: "MOTORCYCLE - Sport 1000 (sport big bike)", url: "https://i.pinimg.com/736x/0c/e2/12/0ce2124a975352f52d3c4e5274d057be.jpg" },
  "naked-650": { label: "MOTORCYCLE - Naked 650 (naked big bike)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates, Las Piñas, Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "Lap Trip Pickup Shop",
};

// ===== CSS =====
const CSS = `
.mr-root{--c-sun:#FFC73A;--c-light:#FFE066;--c-orange:#F28C1B;--c-navy:#23215F;--c-ink:#14133A;--c-cream:#FFF6DA;--c-steel:#3E4C73;--c-white:#FFFDF5;
--c-border:rgba(35,33,95,.22);--c-muted:#46456E;
--f-12:.75rem;--f-14:.875rem;--f-16:1rem;--f-20:1.25rem;--f-28:1.75rem;--f-40:clamp(2rem,5vw,2.5rem);--f-64:clamp(2.75rem,9vw,4rem);--f-96:clamp(3.25rem,13vw,6rem);
--s-4:4px;--s-8:8px;--s-16:16px;--s-24:24px;--s-32:32px;--s-48:48px;--s-64:64px;--s-96:96px;
--r-sm:8px;--r-md:16px;--r-lg:28px;--sh-1:0 4px 0 var(--c-navy);--sh-2:0 12px 32px rgba(35,33,95,.22);
--cut:clamp(14px,2.5vw,24px);--ease:cubic-bezier(.22,.8,.3,1);--dur:260ms;--max:1200px;--gut:clamp(16px,4vw,32px);--sec:clamp(64px,10vw,112px);
font-family:var(--mr-font-body),system-ui,sans-serif;color:var(--c-navy);background:var(--c-white);font-size:var(--f-16);line-height:1.6;position:relative;overflow-x:clip}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box}
.mr-root h1,.mr-root h2,.mr-root h3,.mr-root h4,.mr-root p,.mr-root ul,.mr-root ol,.mr-root figure{margin:0;padding:0}
.mr-root ul,.mr-root ol{list-style:none}.mr-root img{display:block;max-width:100%}.mr-root a{color:inherit;text-decoration:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-root .leaflet-container img{max-width:none!important}
.mr-root :focus-visible{outline:3px solid var(--c-orange);outline-offset:3px}
.mr-wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gut)}
.mr-sec{padding:var(--sec) 0;position:relative;scroll-margin-top:72px}
.mr-h{font-family:var(--mr-font-display),sans-serif;font-weight:700;line-height:1.02;letter-spacing:-.02em}
.mr-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:var(--s-24)}
.mr-icon{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
/* loader */
.mr-loader{position:fixed;inset:0;z-index:200;background:var(--c-sun);display:grid;place-items:center;transition:opacity 400ms var(--ease),visibility 400ms;overflow:hidden}
.mr-loader--out{opacity:0;visibility:hidden}
.mr-loader::before,.mr-loader::after{content:"";position:absolute;left:-10%;width:120%;height:22vh;background:var(--c-light);transform:skewY(-8deg)}
.mr-loader::before{top:-6vh}.mr-loader::after{bottom:-6vh;background:var(--c-orange);transform:skewY(-8deg)}
.mr-loader__box{position:relative;z-index:1;text-align:center;animation:mr-float 1.6s var(--ease) infinite alternate}
.mr-loader__logo{width:min(70vw,340px);height:auto;margin:0 auto;border-radius:var(--r-lg)}
.mr-loader__bar{width:min(60vw,240px);height:10px;margin:var(--s-24) auto 0;background:rgba(35,33,95,.18);border-radius:99px;overflow:hidden}
.mr-loader__bar i{display:block;height:100%;width:40%;background:var(--c-navy);border-radius:99px;animation:mr-run 1.1s var(--ease) infinite}
.mr-loader__txt{margin-top:var(--s-8);font-family:var(--mr-font-display);font-weight:600;font-size:var(--f-14);letter-spacing:.14em;text-transform:uppercase}
@keyframes mr-run{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}
@keyframes mr-float{to{transform:translateY(-8px)}}
/* buttons */
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s-8);min-height:48px;padding:0 var(--s-24);font-family:var(--mr-font-display);font-weight:600;font-size:var(--f-16);border:0;cursor:pointer;text-align:center;
clip-path:polygon(var(--s-8) 0,100% 0,calc(100% - var(--s-8)) 100%,0 100%);padding-inline:calc(var(--s-24) + 4px);transition:transform var(--dur) var(--ease),background var(--dur) var(--ease),color var(--dur) var(--ease)}
.mr-root .mr-btn--p,.mr-root a.mr-btn--p{background:var(--c-navy);color:var(--c-white)}.mr-root .mr-btn--p:hover,.mr-root a.mr-btn--p:hover{background:var(--c-orange);color:var(--c-navy);transform:translateY(-2px)}
.mr-root .mr-btn--s,.mr-root a.mr-btn--s{background:var(--c-white);color:var(--c-navy)}.mr-root .mr-btn--s:hover,.mr-root a.mr-btn--s:hover{background:var(--c-light);color:var(--c-navy);transform:translateY(-2px)}
.mr-btn--sm{min-height:44px;padding-inline:var(--s-24)}
.mr-link{display:inline-flex;align-items:center;gap:var(--s-8);min-height:44px;font-weight:700;background:none;border:0;cursor:pointer;border-bottom:3px solid var(--c-orange);padding:0;transition:gap var(--dur) var(--ease)}
.mr-link:hover{gap:var(--s-16)}
/* nav */
.mr-nav{position:sticky;top:0;z-index:50;background:var(--c-sun);border-bottom:3px solid var(--c-navy);transition:padding var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
.mr-nav__in{display:flex;align-items:center;justify-content:space-between;gap:var(--s-16);padding:var(--s-8) 0;transition:padding var(--dur) var(--ease)}
.mr-nav--c .mr-nav__in{padding:0}.mr-nav--c{box-shadow:var(--sh-2)}
.mr-nav__logo{height:64px;width:64px;object-fit:cover;border-radius:50%;border:3px solid var(--c-navy);transition:all var(--dur) var(--ease)}
.mr-nav--c .mr-nav__logo{height:44px;width:44px}
.mr-nav__links{display:none;gap:var(--s-24);font-weight:700;font-size:var(--f-14)}
.mr-nav__links a{display:inline-flex;align-items:center;min-height:44px;border-bottom:3px solid transparent;transition:border-color var(--dur) var(--ease)}
.mr-nav__links a:hover{border-color:var(--c-navy)}
.mr-nav__cta{display:none}
.mr-burger{display:inline-flex;align-items:center;justify-content:center;gap:var(--s-8);min-width:48px;height:48px;padding:0 var(--s-16);background:var(--c-navy);color:var(--c-white);border:0;border-radius:var(--r-sm);cursor:pointer;flex:0 0 auto;font-family:var(--mr-font-display);font-weight:600;font-size:var(--f-14);line-height:1}
.mr-burger--icon{width:48px;padding:0}
.mr-burger .mr-icon{width:24px;height:24px;display:block;stroke:var(--c-white);color:var(--c-white)}
.mr-drawer{position:fixed;inset:0 0 0 auto;width:min(86vw,340px);background:var(--c-navy);color:var(--c-white);z-index:90;padding:var(--s-24);transform:translateX(105%);transition:transform 350ms var(--ease);display:flex;flex-direction:column;gap:var(--s-8);visibility:hidden}
.mr-drawer--open{transform:none;visibility:visible}
.mr-drawer a{font-family:var(--mr-font-display);font-weight:600;font-size:var(--f-28);min-height:48px;padding:var(--s-4) 0;border-bottom:1px solid rgba(255,255,255,.18)}
.mr-drawer .mr-burger{align-self:flex-end;background:var(--c-sun);color:var(--c-navy);margin-bottom:var(--s-16)}
.mr-drawer .mr-burger .mr-icon{stroke:var(--c-navy);color:var(--c-navy)}
.mr-scrim{position:fixed;inset:0;background:rgba(20,19,58,.55);z-index:80;opacity:0;visibility:hidden;transition:opacity var(--dur)}
.mr-scrim--open{opacity:1;visibility:visible}
@media(min-width:1024px){.mr-nav__links{display:flex}.mr-nav__cta{display:inline-flex}.mr-burger{display:none}}
/* section header */
.mr-sh{max-width:680px;margin-bottom:var(--s-48)}
.mr-eyebrow{display:inline-flex;align-items:center;gap:var(--s-8);font-family:var(--mr-font-display);font-weight:600;font-size:var(--f-14);letter-spacing:.14em;text-transform:uppercase;margin-bottom:var(--s-16)}
.mr-eyebrow b{background:var(--c-navy);color:var(--c-light);padding:2px 10px;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%)}
.mr-sh h2{font-size:var(--f-64)}.mr-sh p{margin-top:var(--s-16);color:var(--c-muted);font-size:var(--f-20);max-width:56ch}
.mr-dark .mr-sh p,.mr-dark .mr-eyebrow{color:inherit}
/* photo treatment */
.mr-photo{position:relative;background:var(--c-white);clip-path:polygon(var(--cut) 0,100% 0,100% calc(100% - var(--cut)),calc(100% - var(--cut)) 100%,0 100%,0 var(--cut));overflow:hidden;border:0}
.mr-photo img{width:100%;height:100%;object-fit:contain;mix-blend-mode:normal;transition:transform 400ms var(--ease)}
/* hero */
.mr-hero{background:var(--c-sun);padding:var(--s-48) 0 0;position:relative;overflow:hidden}
.mr-hero::after{content:"";position:absolute;left:-5%;right:-5%;bottom:0;height:34%;background:var(--c-orange);clip-path:polygon(0 40%,100% 0,100% 100%,0 100%);z-index:0}
.mr-hero__in{position:relative;z-index:1;display:grid;gap:var(--s-32)}
.mr-hero h1{font-size:var(--f-96);text-transform:uppercase;-webkit-text-stroke:3px var(--c-white);paint-order:stroke fill;text-shadow:4px 4px 0 var(--c-orange)}
.mr-hero h1 span{color:var(--c-white);-webkit-text-stroke:3px var(--c-navy)}
.mr-hero p.lead{font-size:var(--f-20);max-width:46ch;margin:var(--s-24) 0}
.mr-hero__btns{display:flex;flex-wrap:wrap;gap:var(--s-16)}
.mr-hero__img{display:none;position:relative;margin-top:var(--s-16)}
.mr-hero__img img{width:100%;height:auto;max-width:520px;margin:0 auto;aspect-ratio:1/1;object-fit:contain;padding:var(--s-16);background:var(--c-cream);border:4px solid var(--c-navy);border-radius:var(--r-lg);box-shadow:12px 12px 0 var(--c-orange);will-change:transform}
.mr-trust{position:relative;z-index:1;display:grid;grid-template-columns:1fr;gap:var(--s-16);background:linear-gradient(180deg,#2B2870 0%,var(--c-navy) 100%);color:var(--c-white);padding:clamp(24px,4vw,40px) var(--gut);margin-top:var(--s-24);border-top:4px solid var(--c-sun)}
.mr-trust li{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:var(--s-16);text-align:left;padding:clamp(16px,2vw,24px) var(--s-8);background:transparent;border:0;box-shadow:none}
.mr-trust__icon{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:var(--c-sun);color:var(--c-navy);box-shadow:0 4px 0 rgba(242,140,27,.55);flex:none}
.mr-trust__icon .mr-icon{width:28px;height:28px;stroke-width:2}
.mr-trust__body{display:flex;flex-direction:column;gap:2px;min-width:0}
.mr-trust__label{font-family:var(--mr-font-display);font-size:clamp(.95rem,1.5vw,1.05rem);font-weight:600;line-height:1.25;letter-spacing:.01em;color:var(--c-white)}
.mr-trust__desc{font-size:var(--f-12);line-height:1.4;color:rgba(255,246,218,.72)}
@media(min-width:560px){.mr-trust{grid-template-columns:1fr 1fr}}
@media(min-width:900px){.mr-hero__in{grid-template-columns:1.1fr 1fr;align-items:center}.mr-hero__img{display:block;margin:0 calc(var(--s-96)*-.6) 0 0}.mr-trust{grid-template-columns:repeat(4,1fr);gap:var(--s-24)}}
/* fleet */
.mr-filters{display:flex;flex-wrap:wrap;gap:var(--s-8);margin-bottom:var(--s-32)}
.mr-chip{min-height:44px;padding:0 var(--s-16);border:2px solid var(--c-navy);background:transparent;font-weight:700;cursor:pointer;border-radius:99px;transition:all var(--dur) var(--ease)}
.mr-chip:hover{background:var(--c-light)}.mr-chip[aria-pressed="true"]{background:var(--c-navy);color:var(--c-light)}
.mr-fleet{display:grid;gap:var(--s-32);grid-template-columns:1fr}
.mr-bike{display:flex;flex-direction:column;background:var(--c-cream);border:3px solid var(--c-navy);border-radius:var(--r-md);box-shadow:var(--sh-1);transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease);overflow:hidden}
.mr-bike:hover{transform:translateY(-6px);box-shadow:0 10px 0 var(--c-navy)}.mr-bike:hover .mr-photo img{transform:scale(1.06) translateX(6px)}
.mr-bike .mr-photo{aspect-ratio:4/3;margin:var(--s-8);background:var(--c-white)}
.mr-bike .mr-photo img{mix-blend-mode:normal}
.mr-bike__rate{position:absolute;top:var(--s-16);right:0;z-index:2;background:var(--c-orange);color:var(--c-navy);font-family:var(--mr-font-display);font-weight:700;padding:var(--s-4) var(--s-16) var(--s-4) var(--s-24);clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}
.mr-bike__rate small{font-size:var(--f-12);font-weight:500}
.mr-bike__b{padding:var(--s-16) var(--s-24) var(--s-24);display:flex;flex-direction:column;gap:var(--s-16);flex:1}
.mr-bike h3{font-size:var(--f-28)}
.mr-specs{display:flex;flex-wrap:wrap;gap:var(--s-8)}.mr-specs li{font-size:var(--f-12);font-weight:700;padding:2px 10px;border:2px solid var(--c-navy);border-radius:99px}
.mr-bike p{color:var(--c-muted);font-size:var(--f-14)}
.mr-bike__btns{display:flex;flex-wrap:wrap;gap:var(--s-8);margin-top:auto}
.mr-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease)}.mr-more--open{grid-template-rows:1fr}
.mr-more>div{overflow:hidden;font-size:var(--f-14)}.mr-more ul{border-top:2px dashed var(--c-border);padding-top:var(--s-8);display:grid;gap:var(--s-4)}
@media(min-width:700px){.mr-fleet{grid-template-columns:repeat(2,1fr)}.mr-bike:nth-child(even){margin-top:var(--s-32)}}
@media(min-width:1024px){.mr-fleet{grid-template-columns:repeat(3,1fr)}.mr-bike:nth-child(even){margin-top:0}.mr-bike:nth-child(3n+2){margin-top:var(--s-32)}}
/* rates */
.mr-rates{background:var(--c-cream)}
.mr-rcols{display:grid;gap:var(--s-32);grid-template-columns:1fr}
.mr-rate-grid{display:grid;gap:var(--s-16);grid-template-columns:1fr;align-content:start}
.mr-rate-card{background:var(--c-white);border:3px solid var(--c-navy);border-radius:var(--r-md);padding:var(--s-24);box-shadow:var(--sh-1);transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
.mr-rate-card:hover{transform:translateY(-4px);box-shadow:0 9px 0 var(--c-navy)}
.mr-rate-card h3{font-size:var(--f-20);line-height:1.15}
.mr-rate-card__day{display:flex;align-items:baseline;gap:var(--s-8);margin:var(--s-8) 0 var(--s-16);padding-bottom:var(--s-16);border-bottom:2px solid var(--c-border)}
.mr-rate-card__day b{font-family:var(--mr-font-display);font-weight:700;font-size:var(--f-28);line-height:1}
.mr-rate-card__day span{font-size:var(--f-12);font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--c-muted)}
.mr-rate-card__rows{display:grid;gap:var(--s-8)}
.mr-rate-card__rows li{display:flex;align-items:center;gap:var(--s-8);font-size:var(--f-14)}
.mr-rate-card__rows li>span{color:var(--c-muted);font-weight:500}
.mr-rate-card__rows b{margin-left:auto;font-weight:700;white-space:nowrap}
.mr-rate-card__rows em{font-style:normal;font-weight:700;font-size:var(--f-12);background:var(--c-sun);border-radius:99px;padding:1px 8px;white-space:nowrap}
.mr-panel{background:var(--c-white);border:3px solid var(--c-navy);border-radius:var(--r-md);padding:var(--s-24);margin-bottom:var(--s-16)}
.mr-panel h3{font-size:var(--f-20);margin-bottom:var(--s-8)}
.mr-incl{display:grid;gap:var(--s-4)}
.mr-incl li{display:flex;gap:var(--s-8);align-items:flex-start;font-size:var(--f-14);padding:var(--s-4) 0}
.mr-incl .mr-icon{color:var(--c-orange);stroke-width:3;margin-top:2px}
.mr-addon{display:grid;gap:var(--s-8);margin-top:var(--s-8)}
.mr-addon li{display:flex;justify-content:space-between;align-items:center;gap:var(--s-16);font-size:var(--f-14);padding:var(--s-8) var(--s-16);background:var(--c-cream);border:2px solid var(--c-border);border-radius:var(--r-sm)}
.mr-addon b{white-space:nowrap}
@media(min-width:560px){.mr-rate-grid{grid-template-columns:repeat(2,1fr)}}
@media(min-width:900px){.mr-rcols{grid-template-columns:7fr 5fr;align-items:start}}
/* requirements ticket */
.mr-ticket{display:grid;grid-template-columns:1fr;background:var(--c-sun);border:3px solid var(--c-navy);border-radius:var(--r-md)}
.mr-ticket__main{padding:var(--s-32)}.mr-ticket__stub{padding:var(--s-32);background:var(--c-navy);color:var(--c-white);display:flex;flex-direction:column;gap:var(--s-16);justify-content:center;border-top:4px dashed var(--c-sun)}
.mr-ticket ol{counter-reset:r;display:grid;gap:var(--s-16)}.mr-ticket li{counter-increment:r;display:grid;grid-template-columns:44px 1fr;gap:var(--s-16)}
.mr-ticket li::before{content:counter(r,decimal-leading-zero);font-family:var(--mr-font-display);font-weight:700;font-size:var(--f-28);line-height:1}
.mr-ticket li strong{display:block}.mr-ticket li span{font-size:var(--f-14)}
.mr-stub__big{font-family:var(--mr-font-display);font-size:var(--f-40);font-weight:700;color:var(--c-sun);line-height:1}
@media(min-width:900px){.mr-ticket{grid-template-columns:2fr 1fr}.mr-ticket__stub{border-top:0;border-left:4px dashed var(--c-sun)}}
/* why */
.mr-why{display:grid;gap:var(--s-48);grid-template-columns:1fr}
.mr-why__list li{display:grid;grid-template-columns:56px 1fr;gap:var(--s-16);padding:var(--s-24) 0;border-top:3px solid var(--c-navy)}
.mr-why__list li:first-child{border-top:0}.mr-why__list .mr-icon{width:40px;height:40px;color:var(--c-orange)}
.mr-why__list h3{font-size:var(--f-28);margin-bottom:var(--s-4)}.mr-why__list p{color:var(--c-muted)}
.mr-why__img{align-self:start;aspect-ratio:1/1}
@media(min-width:900px){.mr-why{grid-template-columns:5fr 7fr;align-items:start}.mr-why__img{position:sticky;top:96px}}
/* steps */
.mr-dark{background:var(--c-navy);color:var(--c-white)}
.mr-steps{position:relative;display:grid;gap:var(--s-32);grid-template-columns:1fr}
.mr-step{position:relative;display:grid;grid-template-columns:52px minmax(0,1fr);gap:var(--s-16);align-items:start}
.mr-step__n{display:grid;place-items:center;width:52px;height:52px;background:var(--c-sun);color:var(--c-navy);font-family:var(--mr-font-display);font-weight:700;font-size:var(--f-20);line-height:1;border-radius:50%;border:3px solid var(--c-navy);box-shadow:0 0 0 3px rgba(255,255,255,.16)}
.mr-step:not(:last-child)::before{content:"";position:absolute;left:25px;top:64px;bottom:calc(var(--s-32) * -1 + 6px);width:2px;background:repeating-linear-gradient(180deg,rgba(255,255,255,.35) 0 6px,transparent 6px 14px)}
.mr-step h3{font-size:var(--f-20);line-height:1.2;margin-bottom:var(--s-8)}
.mr-step p{font-size:var(--f-14);opacity:.82;max-width:38ch}
@media(min-width:900px){
.mr-steps{grid-template-columns:repeat(4,1fr);gap:var(--s-24)}
.mr-step{grid-template-columns:1fr}
.mr-step:not(:last-child)::before{left:64px;right:calc(var(--s-24) * -1);top:25px;bottom:auto;width:auto;height:2px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 6px,transparent 6px 14px)}
}
/* about */
.mr-about{display:grid;gap:var(--s-48);grid-template-columns:1fr}.mr-about__img{aspect-ratio:4/3}
.mr-about p+p{margin-top:var(--s-16)}.mr-about__copy p{color:var(--c-muted);max-width:58ch}
.mr-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-16);margin-top:var(--s-32)}
.mr-stat{background:var(--c-sun);padding:var(--s-16) var(--s-24);clip-path:polygon(var(--s-8) 0,100% 0,calc(100% - var(--s-8)) 100%,0 100%)}
.mr-stat b{display:block;font-family:var(--mr-font-display);font-size:var(--f-40);line-height:1.1}.mr-stat span{font-size:var(--f-14);font-weight:700}
@media(min-width:900px){.mr-about{grid-template-columns:1fr 1fr;align-items:center}}
/* testimonials */
.mr-tm{background:var(--c-cream)}.mr-tms{display:grid;gap:var(--s-24);grid-template-columns:1fr}
.mr-quote{background:var(--c-white);border:3px solid var(--c-navy);border-radius:var(--r-md);padding:clamp(32px,6vw,56px);display:flex;flex-direction:column;gap:var(--s-24);transition:transform var(--dur) var(--ease)}
.mr-quote:hover{transform:translateY(-4px)}.mr-quote--big{background:var(--c-sun);box-shadow:var(--sh-1)}.mr-quote--big blockquote{font-family:var(--mr-font-display);font-size:var(--f-28);line-height:1.2}
.mr-quote blockquote{margin:0}.mr-stars{display:flex;color:var(--c-orange)}.mr-stars .mr-icon{fill:currentColor;width:20px;height:20px}
.mr-who{display:flex;gap:var(--s-16);align-items:center;margin-top:auto;font-size:var(--f-14)}.mr-who b{display:block}
.mr-av{width:48px;height:48px;border-radius:50%;background:var(--c-navy);color:var(--c-light);display:grid;place-items:center;font-family:var(--mr-font-display);font-weight:700}
@media(min-width:800px){.mr-tms{grid-template-columns:repeat(2,1fr)}.mr-quote--big{grid-row:span 2}}
@media(min-width:1024px){.mr-tms{grid-template-columns:1.3fr 1fr 1fr}}
/* faq */
.mr-faq{display:grid;gap:var(--s-48);grid-template-columns:1fr}.mr-faq__list{border-top:3px solid var(--c-navy)}
.mr-q{border-bottom:3px solid var(--c-navy)}
.mr-q h3{font-size:inherit}.mr-q button{width:100%;min-height:64px;display:flex;justify-content:space-between;align-items:center;gap:var(--s-16);text-align:left;background:none;border:0;cursor:pointer;font-family:var(--mr-font-display);font-weight:600;font-size:var(--f-20);padding:var(--s-8) 0}
.mr-q .mr-icon{transition:transform var(--dur) var(--ease)}.mr-q button[aria-expanded="true"] .mr-icon{transform:rotate(45deg)}
.mr-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease);visibility:hidden}.mr-a--open{grid-template-rows:1fr;visibility:visible}
.mr-a>div{overflow:hidden}.mr-a p{padding-bottom:var(--s-16);color:var(--c-muted);max-width:60ch}
@media(min-width:900px){.mr-faq{grid-template-columns:4fr 8fr}}
/* contact */
.mr-contact{display:grid;gap:var(--s-48);grid-template-columns:1fr}
.mr-info li{display:flex;gap:var(--s-16);padding:var(--s-8) 0;align-items:flex-start}.mr-info .mr-icon{color:var(--c-sun)}
.mr-info a:hover{color:var(--c-sun)}
.mr-soc{display:flex;gap:var(--s-8);margin-top:var(--s-16)}.mr-soc a{display:grid;place-items:center;width:44px;height:44px;border:2px solid currentColor;border-radius:var(--r-sm);transition:background var(--dur),color var(--dur)}
.mr-soc a:hover{background:var(--c-sun);color:var(--c-navy)}
.mr-form{background:var(--c-cream);color:var(--c-navy);padding:var(--s-32);border-radius:var(--r-md);border:3px solid var(--c-sun);display:grid;gap:var(--s-16)}
.mr-form label{display:grid;gap:var(--s-4);font-weight:700;font-size:var(--f-14)}
.mr-form input,.mr-form select,.mr-form textarea{min-height:48px;padding:var(--s-8) var(--s-16);border:2px solid var(--c-navy);border-radius:var(--r-sm);background:var(--c-white);font-weight:400}
.mr-form textarea{min-height:120px;resize:vertical}
.mr-form input:focus-visible,.mr-form select:focus-visible,.mr-form textarea:focus-visible{outline:3px solid var(--c-orange);outline-offset:1px}
.mr-fg{display:grid;gap:var(--s-16);grid-template-columns:1fr}
.mr-map{height:360px;border:3px solid var(--c-navy);border-radius:var(--r-md);box-shadow:var(--sh-1);overflow:hidden;z-index:0}
.mr-map .leaflet-tile-pane{filter:sepia(.45) saturate(1.3) hue-rotate(-12deg)}
.mr-pin{background:none;border:0}.mr-contact__side{display:grid;gap:var(--s-24);align-content:start}
@media(min-width:600px){.mr-fg{grid-template-columns:1fr 1fr}.mr-fg .mr-full{grid-column:1/-1}}
@media(min-width:1000px){.mr-contact{grid-template-columns:5fr 7fr}}
/* footer */
.mr-foot{background:var(--c-ink);color:var(--c-white);padding:var(--s-48) 0 var(--s-24)}
.mr-foot__g{display:grid;gap:var(--s-32);grid-template-columns:1fr}
.mr-foot img.mr-foot__logo{width:96px;height:96px;object-fit:cover;border-radius:50%;border:3px solid var(--c-sun)}
.mr-foot h4{font-family:var(--mr-font-display);color:var(--c-sun);margin-bottom:var(--s-8)}
.mr-foot li a{display:inline-flex;align-items:center;min-height:36px}.mr-foot li a:hover{color:var(--c-sun)}
.mr-foot small{display:block;margin-top:var(--s-32);padding-top:var(--s-16);border-top:1px solid rgba(255,255,255,.2);opacity:.8}
@media(min-width:800px){.mr-foot__g{grid-template-columns:2fr 1fr 2fr}}
/* edge + reveal */
.mr-edge{height:var(--cut);background:var(--c-sun);clip-path:polygon(0 100%,100% 0,100% 100%)}
.mr-rv{opacity:0;transform:translateY(24px);transition:opacity 400ms var(--ease),transform 400ms var(--ease);transition-delay:var(--d,0ms)}.mr-rv--in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.mr-root *,.mr-root *::before,.mr-root *::after{animation:none!important;transition-duration:1ms!important}.mr-rv{opacity:1;transform:none}.mr-hero__img img{transform:none!important}}
`;

// ===== DATA =====
type Cat = "Sport" | "Naked" | "Adventure" | "Cruiser";
interface Bike { id: string; name: string; cat: Cat; cc: number; trans: string; fuel: string; rate: number; desc: string; extra: string[] }
const BIKES: Bike[] = [
  { id: "naked-800", name: "Naked 800", cat: "Naked", cc: 800, trans: "6-speed manual", fuel: "Unleaded 95", rate: 3800, desc: "Upright seating and torquey power. A good first big bike for city loops and coastal runs.", extra: ["Seat height: 810 mm", "Fuel tank: 15 L", "License: Restriction 2 (A) or international"] },
  { id: "sport-650", name: "Sport 650", cat: "Sport", cc: 650, trans: "6-speed manual", fuel: "Unleaded 95", rate: 3500, desc: "Light, full-fairing and easy to handle. Good for weekend highway rides to Tagaytay.", extra: ["Seat height: 805 mm", "Fuel tank: 15 L", "ABS standard"] },
  { id: "adv-800", name: "Adventure 800", cat: "Adventure", cc: 800, trans: "6-speed manual", fuel: "Unleaded 95", rate: 4500, desc: "Tall suspension and a big tank for rough provincial roads and multi-day trips.", extra: ["Seat height: 850 mm", "Fuel tank: 20 L", "Luggage rack included"] },
  { id: "cruiser-900", name: "Cruiser 900", cat: "Cruiser", cc: 900, trans: "5-speed manual", fuel: "Unleaded 91", rate: 4200, desc: "Low seat, relaxed posture and a steady rumble. Made for long, slow coastal roads.", extra: ["Seat height: 710 mm", "Fuel tank: 13 L", "Pillion backrest"] },
  { id: "sport-1000", name: "Sport 1000", cat: "Sport", cc: 1000, trans: "6-speed + quickshifter", fuel: "Unleaded 95", rate: 6500, desc: "Our fastest bike. For experienced riders only; extra deposit and a riding check apply.", extra: ["Seat height: 830 mm", "Fuel tank: 17 L", "Traction control, 3 ride modes"] },
  { id: "naked-650", name: "Naked 650", cat: "Naked", cc: 650, trans: "6-speed manual", fuel: "Unleaded 95", rate: 3200, desc: "Our most affordable big bike. Forgiving power and a light feel in traffic.", extra: ["Seat height: 795 mm", "Fuel tank: 14 L", "ABS standard"] },
];
const CATS: Array<"All" | Cat> = ["All", "Sport", "Naked", "Adventure", "Cruiser"];
const peso = (n: number): string => "₱" + n.toLocaleString("en-PH");
const RATES = [
  { cat: "Naked 650-800", d: 3200, w: 19000, m: 66000 },
  { cat: "Sport 650", d: 3500, w: 21000, m: 72000 },
  { cat: "Cruiser 900", d: 4200, w: 25000, m: 86000 },
  { cat: "Adventure 800", d: 4500, w: 27000, m: 92000 },
  { cat: "Sport 1000", d: 6500, w: 39000, m: 135000 },
];
const INCLUDED = ["Full-face helmet for the rider", "Basic roadside assistance (Metro Manila, Cavite, Laguna)", "150 km per day, then ₱15 per extra km", "Phone holder and USB charger", "Rain poncho and bike cover", "Basic tool kit and tire repair kit"];
const ADDONS = [{ n: "Extra helmet (passenger)", p: "₱300 / day" }, { n: "Top box (45 L)", p: "₱400 / day" }, { n: "Delivery within Las Piñas–Alabang", p: "₱500" }, { n: "Action cam mount", p: "₱200 / day" }];
const REQS = [
  { t: "Valid driver's license", d: "Professional or non-professional with Restriction Code A or A1. Minimum age 21. Foreign guests: home license plus an International Driving Permit." },
  { t: "Government ID", d: "Passport, UMID, PhilSys or any ID with photo. We take a photo copy at pickup." },
  { t: "Passport for foreign guests", d: "Original passport with a valid visa stamp." },
  { t: "Security deposit", d: "₱10,000 for 650-900 cc, ₱20,000 for 1000 cc. Refunded in full within 24 hours of return if there is no damage and the tank is full." },
  { t: "Payment methods", d: "Cash, GCash, Maya or bank transfer. Rental fee is paid at pickup." },
  { t: "Return condition", d: "Return on time, with the same fuel level, no new damage, and with the helmet and keys." },
];
const WHY = [
  { i: "tag", t: "Honest, affordable rates", d: "The price you see is the price you pay. Weekly and monthly rentals get a real discount." },
  { i: "wrench", t: "Bikes serviced every 3,000 km", d: "Oil, brakes, chain and tires are checked before every handover. Pickup includes a short walk-around." },
  { i: "key", t: "A short process", d: "Send an inquiry, confirm with us, bring your documents. Most renters ride out in about 20 minutes." },
  { i: "calendar", t: "Flexible rental periods", d: "One day, a long weekend or a month. Extend by messaging us before your return time." },
  { i: "phone", t: "Someone picks up", d: "Call or message us while you ride. We reply from 8 AM to 8 PM, every day." },
];
const STEPS = [
  { t: "Choose your motorcycle", d: "Browse the fleet and pick the bike and rental period that suits your route." },
  { t: "Send us an inquiry", d: "Fill in the form below or message us with your dates and the bike you want." },
  { t: "Confirm details with the shop", d: "We confirm the rate, the deposit and the documents to bring." },
  { t: "Pick up your motorcycle", d: "Come to the shop, check the bike with us, sign, and take the keys." },
];
const STATS = [{ n: 12, s: "", l: "Big bikes in the fleet" }, { n: 1800, s: "+", l: "Happy renters" }, { n: 6, s: "", l: "Years operating" }, { n: 4.9, s: "★", l: "Average rating" }];
const REVIEWS = [
  { n: "Marco D.", b: "Naked 800", p: "3 days", q: "Rode from Las Piñas to Tagaytay and back. The bike was clean, the tank was full at pickup, and the deposit came back the next morning.", big: true },
  { n: "Hannah S.", b: "Adventure 800", p: "1 week", q: "Visiting from Australia. They helped with my IDP paperwork and gave me a route tip for Batangas.", big: false },
  { n: "Jerome L.", b: "Sport 650", p: "2 days", q: "Fair price, no surprise fees. Nice to have a phone holder included.", big: false },
  { n: "Aileen R.", b: "Cruiser 900", p: "5 days", q: "My first big bike rental. They walked me through the controls before I left.", big: false },
];
const FAQS = [
  { q: "Can tourists rent a big bike?", a: "Yes. Bring your passport, your home license and an International Driving Permit (or a Philippine license). We check these at pickup." },
  { q: "What happens if the bike breaks down?", a: "Call us right away. We send help or swap the bike if the fault is not your doing. Basic assistance is included in the rate." },
  { q: "Can I take it on a ferry?", a: "Yes, within Luzon routes such as Batangas–Mindoro, but tell us first so we can note it in the contract. Ferry costs are yours." },
  { q: "What if I return late?", a: "There is a 1-hour grace period. After that we charge ₱400 per hour, up to one extra day's rate. Message us if you are running late." },
  { q: "Is there a mileage limit?", a: "150 km per day. Weekly and monthly rentals average the limit over the period. Extra km cost ₱15 each." },
  { q: "How do I get my deposit back?", a: "We inspect the bike at return. If there is no new damage and the fuel level matches, the deposit goes back by cash, GCash or bank transfer within 24 hours." },
  { q: "Do I need to bring my own gear?", a: "A full-face helmet is included. Jackets and gloves are not; we can recommend a shop nearby." },
  { q: "Can someone else ride the bike?", a: "No. Only the registered renter with a valid license may ride. Insurance does not cover other riders." },
];
const NAV = [["home", "Home"], ["motorcycles", "Our Motorcycles"], ["rates", "Rates & Requirements"], ["how", "How It Works"], ["about", "About Us"], ["contact", "Contact"]];
const ADDRESS = "Alabang–Zapote Road, Pamplona Tres, Las Piñas City 1740";

// ===== HOOKS =====
const reduced = (): boolean => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function useInView<T extends Element>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
function useScrollY(): number {
  const [y, setY] = useState(0);
  useEffect(() => {
    const f = () => setY(window.scrollY);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return y;
}
function go(id: string): void { document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" }); }

// ===== ICONS =====
type IconName = "helmet" | "key" | "fuel" | "card" | "calendar" | "pin" | "wrench" | "shield" | "phone" | "mail" | "clock" | "check" | "plus" | "menu" | "x" | "star" | "arrow" | "fb" | "ig" | "tag";
const PATHS: Record<IconName, string> = {
  helmet: "M3 15a9 9 0 0 1 18 0v3H9l-2-3H3zM12 6v6h9",
  key: "M15 9a4 4 0 1 1-1 2.6L4 20v-3H1v-3l7-7M16 8h.01",
  fuel: "M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3M6 8h6",
  card: "M3 5h18v14H3zM7 10h4M7 14h2M15 11a2 2 0 1 0 0 .01",
  calendar: "M4 6h16v14H4zM4 11h16M8 3v4M16 3v4",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  wrench: "M14.5 6.5a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8zM6 17l-3 3",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  phone: "M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z",
  mail: "M3 5h18v14H3zM3 7l9 7 9-7",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  check: "M4 12l5 5L20 6",
  plus: "M12 5v14M5 12h14",
  menu: "M4 7h16M4 12h16M4 17h16",
  x: "M6 6l12 12M18 6L6 18",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  fb: "M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z",
  ig: "M4 4h16v16H4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01",
  tag: "M3 12V3h9l9 9-9 9zM7.5 7.5h.01",
};
function Icon({ name }: { name: IconName }) {
  return <svg className="mr-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[name]} /></svg>;
}

// ===== SMALL HELPERS =====
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={`mr-rv ${seen ? "mr-rv--in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</div>;
}
function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [ref, seen] = useInView<HTMLElement>();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduced()) { setV(to); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1200, 1);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  const shown = Number.isInteger(to) ? Math.round(v).toLocaleString("en-PH") : v.toFixed(1);
  return <b ref={ref}>{shown}{suffix}</b>;
}
function SectionHeader({ n, eyebrow, title, intro }: { n: string; eyebrow: string; title: string; intro: string }) {
  return (
    <Reveal className="mr-sh">
      <div className="mr-eyebrow"><b>{n}</b>{eyebrow}</div>
      <h2 className="mr-h">{title}</h2>
      <p>{intro}</p>
    </Reveal>
  );
}
function Photo({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (
    <figure className={`mr-photo ${className}`}>
      <img src={src} alt={alt} width={800} height={600} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} />
    </figure>
  );
}

// ===== LOADER =====
function Loader({ out }: { out: boolean }) {
  return (
    <div className={`mr-loader ${out ? "mr-loader--out" : ""}`} role="status" aria-live="polite" aria-hidden={out}>
      <div className="mr-loader__box">
        <img className="mr-loader__logo" src={LOGO.url} alt="Lap Trip Motocar Rentals logo" width={340} height={340} decoding="async" loading="eager" />
        <div className="mr-loader__bar"><i /></div>
        <p className="mr-loader__txt">Warming up the engine</p>
      </div>
    </div>
  );
}

// ===== NAVBAR =====
function Navbar() {
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const nav = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); go(id); };
  return (
    <header className={`mr-nav ${y > 40 ? "mr-nav--c" : ""}`}>
      <div className="mr-wrap mr-nav__in">
        <a href="#home" onClick={nav("home")} aria-label="Lap Trip home"><img className="mr-nav__logo" src={LOGO.url} alt="Lap Trip Motocar Rentals logo" width={64} height={64} decoding="async" /></a>
        <nav aria-label="Main" className="mr-nav__links">
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} onClick={nav(id)}>{l}</a>)}
        </nav>
        <a href="#contact" onClick={nav("contact")} className="mr-btn mr-btn--p mr-nav__cta">Contact Us</a>
        <button className="mr-burger mr-burger--icon" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" /></button>
      </div>
      <div className={`mr-scrim ${open ? "mr-scrim--open" : ""}`} onClick={() => setOpen(false)} />
      <div className={`mr-drawer ${open ? "mr-drawer--open" : ""}`} aria-label="Mobile menu">
        <button className="mr-burger mr-burger--icon" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="x" /></button>
        {NAV.map(([id, l]) => <a key={id} href={`#${id}`} onClick={nav(id)}>{l}</a>)}
        <a href="#contact" onClick={nav("contact")}>Contact Us</a>
      </div>
    </header>
  );
}

// ===== HERO =====
function Hero() {
  const y = useScrollY();
  const shift = reduced() ? 0 : Math.min(y, 600) * 0.08;
  return (
    <section id="home" className="mr-hero" aria-labelledby="h-hero">
      <div className="mr-wrap mr-hero__in">
        <div>
          <div className="mr-eyebrow"><b>Big bike rentals</b>Las Piñas, Metro Manila</div>
          <h1 id="h-hero" className="mr-h">Rent a <span>big bike</span> by the day.</h1>
          <p className="lead">650 to 1000 cc bikes, serviced and ready at our Las Piñas shop. Helmet included, deposit refunded, no hidden fees.</p>
          <div className="mr-hero__btns">
            <a href="#motorcycles" className="mr-btn mr-btn--p" onClick={(e) => { e.preventDefault(); go("motorcycles"); }}>View Our Motorcycles</a>
            <a href="#rates" className="mr-btn mr-btn--s" onClick={(e) => { e.preventDefault(); go("rates"); }}>Rates &amp; Requirements</a>
          </div>
        </div>
        <div className="mr-hero__img">
          <img src={SITE_IMAGES.hero.url} alt="Lap Trip Motocar Rentals logo" width={520} height={520} loading="eager" decoding="async" fetchPriority="high" style={{ transform: `translateY(${shift}px)` }} />
        </div>
      </div>
      <br aria-hidden="true" />
      <ul className="mr-trust">
        <li>
          <span className="mr-trust__icon"><Icon name="helmet" /></span>
          <span className="mr-trust__body"><span className="mr-trust__label">Helmet included</span><span className="mr-trust__desc">Full-face helmet with every rental</span></span>
        </li>
        <li>
          <span className="mr-trust__icon"><Icon name="shield" /></span>
          <span className="mr-trust__body"><span className="mr-trust__label">No hidden fees</span><span className="mr-trust__desc">The price you see is what you pay</span></span>
        </li>
        <li>
          <span className="mr-trust__icon"><Icon name="clock" /></span>
          <span className="mr-trust__body"><span className="mr-trust__label">Pickup from 8 AM</span><span className="mr-trust__desc">Open daily and ready when you are</span></span>
        </li>
        <li>
          <span className="mr-trust__icon"><Icon name="tag" /></span>
          <span className="mr-trust__body"><span className="mr-trust__label">Daily rates from {peso(3200)}</span><span className="mr-trust__desc">Affordable big bike rentals</span></span>
        </li>
      </ul>
    </section>
  );
}

// ===== FLEET =====
function BikeCard({ b, i }: { b: Bike; i: number }) {
  const [open, setOpen] = useState(false);
  const img = MOTORCYCLE_IMAGES[b.id];
  return (
    <Reveal delay={i * 70}>
      <article className="mr-bike">
        <div style={{ position: "relative" }}>
          <Photo src={img.url} alt={`${b.name} ${b.cat.toLowerCase()} big bike available for rent`} />
          <div className="mr-bike__rate">{peso(b.rate)} <small>/ day</small></div>
        </div>
        <div className="mr-bike__b">
          <h3 className="mr-h">{b.name}</h3>
          <ul className="mr-specs"><li>{b.cc} cc</li><li>{b.trans}</li><li>{b.fuel}</li><li>{b.cat}</li></ul>
          <p>{b.desc}</p>
          <div className={`mr-more ${open ? "mr-more--open" : ""}`}><div id={`more-${b.id}`}><ul>{b.extra.map((x) => <li key={x}>{x}</li>)}</ul></div></div>
          <div className="mr-bike__btns">
            <button className="mr-btn mr-btn--s mr-btn--sm" aria-expanded={open} aria-controls={`more-${b.id}`} onClick={() => setOpen(!open)}>{open ? "Hide Details" : "View Details"}</button>
            <a href="#contact" className="mr-btn mr-btn--p mr-btn--sm" onClick={(e) => { e.preventDefault(); go("contact"); }}>Ask About This Bike</a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
function Fleet() {
  const [f, setF] = useState<"All" | Cat>("All");
  const list = BIKES.filter((b) => f === "All" || b.cat === f);
  return (
    <section id="motorcycles" className="mr-sec" aria-labelledby="h-fleet">
      <div className="mr-wrap">
        <SectionHeader n="01" eyebrow="Our Motorcycles" title="The rental fleet" intro="Every bike below is a big bike, 650 cc and up. Rates are per 24-hour rental period, helmet included." />
        <div className="mr-filters" role="group" aria-label="Filter by category">
          {CATS.map((c) => <button key={c} className="mr-chip" aria-pressed={f === c} onClick={() => setF(c)}>{c}</button>)}
        </div>
        <div className="mr-fleet" id="h-fleet">{list.map((b, i) => <BikeCard key={b.id} b={b} i={i} />)}</div>
      </div>
    </section>
  );
}

// ===== RATES =====
function Rates() {
  return (
    <section id="rates" className="mr-sec mr-rates" aria-labelledby="h-rates">
      <div className="mr-wrap">
        <SectionHeader n="02" eyebrow="Rates & what's included" title="Simple, honest pricing" intro="Weekly rentals save about 15%, monthly rentals about 30%. Everything below is already in your price." />
        <div className="mr-rcols">
          <Reveal>
            <div className="mr-rate-grid" id="h-rates">
              {RATES.map((r) => (
                <article className="mr-rate-card" key={r.cat}>
                  <h3 className="mr-h">{r.cat}</h3>
                  <p className="mr-rate-card__day"><b>{peso(r.d)}</b><span>per day</span></p>
                  <ul className="mr-rate-card__rows">
                    <li><span>Weekly</span><b>{peso(r.w)}</b><em>{Math.round((1 - r.w / (r.d * 7)) * 100)}% off</em></li>
                    <li><span>Monthly</span><b>{peso(r.m)}</b><em>{Math.round((1 - r.m / (r.d * 30)) * 100)}% off</em></li>
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mr-panel">
              <h3 className="mr-h">Included in every rental</h3>
              <ul className="mr-incl">{INCLUDED.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul>
            </div>
            <div className="mr-panel">
              <h3 className="mr-h">Optional add-ons</h3>
              <ul className="mr-addon">{ADDONS.map((a) => <li key={a.n}><span>{a.n}</span><b>{a.p}</b></li>)}</ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS =====
function Requirements() {
  return (
    <section className="mr-sec" aria-labelledby="h-req">
      <div className="mr-wrap">
        <SectionHeader n="03" eyebrow="Requirements" title="Bring these on pickup day" intro="Six things to have ready. If a document is missing, we cannot release the bike." />
        <Reveal>
          <div className="mr-ticket" id="h-req">
            <div className="mr-ticket__main"><ol>{REQS.map((r) => <li key={r.t}><div><strong>{r.t}</strong><span>{r.d}</span></div></li>)}</ol></div>
            <div className="mr-ticket__stub">
              <Icon name="card" />
              <div className="mr-stub__big">Pickup 8 AM–6 PM</div>
              <p>Return by the same hour as pickup. Need an after-hours return? Ask us first.</p>
              <a href="#contact" className="mr-btn mr-btn--s" onClick={(e) => { e.preventDefault(); go("contact"); }}>Contact Us</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ===== WHY =====
function Why() {
  return (
    <section className="mr-sec" style={{ paddingTop: 0 }} aria-labelledby="h-why">
      <div className="mr-wrap">
        <SectionHeader n="04" eyebrow="Why choose us" title="Small shop, careful rentals" intro="We only rent big bikes, so we know every one of them." />
        <div className="mr-why" id="h-why">
          <Reveal className="mr-why__img"><Photo src={SITE_IMAGES.whyUs.url} alt="Serviced big bike ready for a rental customer" className="mr-why__img" /></Reveal>
          <ul className="mr-why__list">
            {WHY.map((w, i) => <li key={w.t}><Reveal delay={i * 60}><Icon name={w.i as IconName} /></Reveal><Reveal delay={i * 60}><h3 className="mr-h">{w.t}</h3><p>{w.d}</p></Reveal></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
function How() {
  return (
    <section id="how" className="mr-sec mr-dark" aria-labelledby="h-how">
      <div className="mr-wrap">
        <SectionHeader n="05" eyebrow="How it works" title="Four steps to the keys" intro="No app and no online payment. You talk to a real person at the shop." />
        <Reveal>
          <ol className="mr-steps" id="h-how">
            {STEPS.map((s, i) => (
              <li key={s.t} className="mr-step">
                <span className="mr-step__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="mr-h">{s.t}</h3><p>{s.d}</p></div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section id="about" className="mr-sec" aria-labelledby="h-about">
      <div className="mr-wrap">
        <div className="mr-about" id="h-about">
          <Reveal><Photo src={SITE_IMAGES.about.url} alt="Lap Trip shop bike ready for handover" className="mr-about__img" /></Reveal>
          <div className="mr-about__copy">
            <SectionHeader n="06" eyebrow="About us" title="Lapter in every trip" intro="Lap Trip started with two friends and three bikes in a Las Piñas garage." />
            <Reveal>
              <p>We were tired of rental shops that hid fees and handed over tired bikes. So we built the opposite: few bikes, kept well, with a clear price and a person who answers the phone.</p>
              <p>Our mission is simple. Get you safely on a big bike, whether you are here for a weekend, commuting for a month, or finally trying a 900 cc. Every rental starts with a walk-around and ends with a handshake.</p>
              <div className="mr-stats">{STATS.map((s) => <div className="mr-stat" key={s.l}><Counter to={s.n} suffix={s.s} /><span>{s.l}</span></div>)}</div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  return (
    <section className="mr-sec mr-tm" aria-labelledby="h-tm">
      <div className="mr-wrap">
        <SectionHeader n="07" eyebrow="Renter reviews" title="From the road" intro="Real renters, real trips. Names shortened for privacy." />
        <div className="mr-tms" id="h-tm ">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.n} delay={i * 80} >
              <figure className={`mr-quote ${r.big ? "mr-quote--big" : ""} `}>
                <div className="mr-stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" />)}</div>
                <blockquote>{r.q}</blockquote>
                <figcaption className="mr-who"><span className="mr-av" aria-hidden="true">{r.n[0]}</span><span><b>{r.n}</b>{r.b} · {r.p}</span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FAQ =====
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mr-sec" aria-labelledby="h-faq">
      <div className="mr-wrap mr-faq">
        <SectionHeader n="08" eyebrow="FAQ" title="Before you ask" intro="Straight answers to what renters ask us most." />
        <div className="mr-faq__list" id="h-faq">
          {FAQS.map((f, i) => (
            <div className="mr-q" key={f.q}>
              <h3><button aria-expanded={open === i} aria-controls={`faq-${i}`} id={`faqb-${i}`} onClick={() => setOpen(open === i ? null : i)}>{f.q}<Icon name="plus" /></button></h3>
              <div className={`mr-a ${open === i ? "mr-a--open" : ""}`} id={`faq-${i}`} role="region" aria-labelledby={`faqb-${i}`}><div><p>{f.a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== CONTACT + MAP =====
interface LMap { setView(c: [number, number], z: number): LMap; remove(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LStatic {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap;
  tileLayer(u: string, o: { attribution: string; maxZoom: number }): { addTo(m: LMap): unknown };
  marker(c: [number, number], o: { icon: unknown }): LMarker;
  divIcon(o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
}
function MapBox() {
  const el = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let dead = false;
    const win = window as unknown as { L?: LStatic };
    const build = () => {
      const L = win.L;
      if (dead || !L || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
      const icon = L.divIcon({
        className: "mr-pin", iconSize: [40, 48], iconAnchor: [20, 46], popupAnchor: [0, -42],
        html: '<svg width="40" height="48" viewBox="0 0 40 48"><path d="M20 46C20 46 4 30 4 18a16 16 0 0 1 32 0c0 12-16 28-16 28z" fill="#F28C1B" stroke="#23215F" stroke-width="3"/><circle cx="20" cy="18" r="6" fill="#23215F"/></svg>',
      });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup(`<strong>${MAP_CONFIG.markerLabel}</strong><br/>${ADDRESS}`).openPopup();
    };
    if (!document.getElementById("mr-leaflet-css")) {
      const l = document.createElement("link");
      l.id = "mr-leaflet-css"; l.rel = "stylesheet"; l.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(l);
    }
    let s = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if (win.L) build();
    else {
      if (!s) {
        s = document.createElement("script");
        s.id = "mr-leaflet-js"; s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; s.async = true;
        document.body.appendChild(s);
      }
      s.addEventListener("load", build);
    }
    return () => { dead = true; s?.removeEventListener("load", build); map?.remove(); };
  }, []);
  return <div ref={el} className="mr-map" role="region" aria-label={`Map showing ${MAP_CONFIG.markerLabel}, ${ADDRESS}`} />;
}
function Contact() {
  return (
    <section id="contact" className="mr-sec mr-dark" aria-labelledby="h-contact">
      <div className="mr-wrap">
        <SectionHeader n="09" eyebrow="Contact & pickup" title="Send an inquiry" intro="Tell us the bike and your dates. We reply the same day, usually within the hour." />
        <div className="mr-contact" id="h-contact">
          <div className="mr-contact__side">
            <ul className="mr-info">
              <li><Icon name="pin" /><span>{ADDRESS}</span></li>
              <li><Icon name="phone" /><a href="tel:+639171234567">+63 917 123 4567</a></li>
              <li><Icon name="mail" /><a href="mailto:hello@laptrip.ph">hello@laptrip.ph</a></li>
              <li><Icon name="clock" /><span>Open daily, 8 AM – 8 PM</span></li>
            </ul>
            <div className="mr-soc"><a href="#contact" aria-label="Lap Trip on Facebook"><Icon name="fb" /></a><a href="#contact" aria-label="Lap Trip on Instagram"><Icon name="ig" /></a></div>
            <MapBox />
          </div>
          <form className="mr-form" onSubmit={(e) => e.preventDefault()} aria-label="Inquiry form">
            <div className="mr-fg">
              <label>Full name<input type="text" name="name" placeholder="Juan Dela Cruz" autoComplete="name" /></label>
              <label>Email<input type="email" name="email" placeholder="you@email.com" autoComplete="email" /></label>
              <label>Phone number<input type="tel" name="phone" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></label>
              <label>Motorcycle of interest<select name="bike" defaultValue="">
                <option value="" disabled>Choose a bike</option>
                {BIKES.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.cc} cc)</option>)}
              </select></label>
              <label className="mr-full">Rental period<input type="text" name="period" placeholder="3 days, starting Dec 12" /></label>
              <label className="mr-full">Message<textarea name="message" placeholder="Questions about deposit, delivery or routes?" /></label>
            </div>
            <button type="button" className="mr-btn mr-btn--p">Send Inquiry</button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="mr-foot">
      <div className="mr-wrap">
        <div className="mr-foot__g">
          <div><img className="mr-foot__logo" src={LOGO.url} alt="Lap Trip Motocar Rentals logo" width={96} height={96} loading="lazy" decoding="async" /><p style={{ marginTop: "var(--s-16)", maxWidth: "32ch" }}>Big bike rentals in Las Piñas. Lapter in every trip.</p></div>
          <nav aria-label="Footer"><h4>Explore</h4><ul>{NAV.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}>{l}</a></li>)}</ul></nav>
          <div><h4>Contact</h4><ul><li>{ADDRESS}</li><li><a href="tel:+639171234567">+63 917 123 4567</a></li><li><a href="mailto:hello@laptrip.ph">hello@laptrip.ph</a></li></ul>
            <div className="mr-soc"><a href="#contact" aria-label="Facebook"><Icon name="fb" /></a><a href="#contact" aria-label="Instagram"><Icon name="ig" /></a></div></div>
        </div>
        <small>© {new Date().getFullYear()} Lap Trip Motocar Rentals. All rights reserved.</small>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    link.href = LOGO.url;
    const t1 = window.setTimeout(() => setOut(true), 1800);
    const t2 = window.setTimeout(() => setGone(true), 2300);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, []);
  return (
    <div className={`mr-root ${display.variable} ${body.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {!gone && <Loader out={out} />}
      <Navbar />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <div className="mr-edge" aria-hidden="true" />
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