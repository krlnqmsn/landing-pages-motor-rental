"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF - Fazz Break (Motor Rental Tagaytay)
Mark: arched, wobbly condensed wordmark (orange FAZZ over blue BREAK), a black Vespa-style scooter, small grey "MOTOR RENTAL TAGAYTAY" tagline, cream ground.
Colors: orange #F25205 = actions + big numerals (label on it is ink #1B1612, ~5.2:1); blue #17789C = secondary surface/links (cream label, ~4.9:1);
cream #FFFDE3 = base surface; sand #F5EDBF = alt surface; ink #1B1612 = text + dark bands; warm grey #5A524B = muted text.
Personality: playful, retro, easygoing (road-trip). Style: retro-scooter, sunny, friendly.
Shape language: soft and rounded, with arches. Signature motif: the ARCH (round-top shape) used on the hero panel, buttons (pill), image masks and section edges.
Fonts: Passion One (display, soft-cornered condensed caps like the logo) + Figtree (body).
Avoid: purple/blue gradients, neon, sharp diagonals, racing/stunt imagery, studio dealership looks, exclamation marks, centered-everything.

LAYOUT RECIPE
Nav (a) floating pill | Hero (f) bike on a large arch with headline beside it | Fleet (e) staggered two-column grid | Rates (b) horizontal bands with big numerals |
Requirements (a) numbered index on a dark band | Why us (d) us vs typical rental | How it works (a) vertical line draws on scroll | About (b) pull-quote, small photo, stats in the margin |
Testimonials (b) pausable marquee | FAQ (a) two columns, sticky heading | Contact (d) form on dark panel, map below | Footer (b) two-row with link bar.
Headers: hero n/a, fleet left, rates split, requirements rail, why stacked, how left, about rail, testimonials split, faq (sticky side), contact left.
Rhythm: cream, sand, cream, ink, cream, blue, sand, orange, cream, ink, blue.
*/
import { useEffect, useRef, useState } from "react";
import type { ReactNode, CSSProperties } from "react";
import { Passion_One, Figtree } from "next/font/google";

const display = Passion_One({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--mr-font-display", display: "swap", fallback: ["Impact", "Arial Narrow", "sans-serif"] });
const body = Figtree({ subsets: ["latin"], variable: "--mr-font-body", display: "swap", fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"] });

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO = { label: "Brand logo (navbar, footer, loading screen, favicon)", url: "https://scontent.fmnl17-3.fna.fbcdn.net/v/t39.30808-6/868138054_122109099219510290_4002061422155794616_n.jpg?stp=dst-jpg_tt6&cstp=mx2043x2048&ctp=s2043x2048&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGgeQX5UlVD2VTQs2cb6WF9zughzW_5iXzO6CHNb_mJfMSnGunzyyvMgdmBHNTLGdzfeTXpRelFCRMrF4VF2bkg&_nc_ohc=oN1T12eCSPoQ7kNvwGxn9ne&_nc_oc=Adqg6Go8d7CDsqZ40BqWSZtqZ6DqTiyG7MR68_VVUuMH8R6JkjO6gDo2TaQwILTtGOM&_nc_zt=23&_nc_ht=scontent.fmnl17-3.fna&_nc_gid=HkCpFqS3xRmZEPO7f4bsag&_nc_ss=7b3a8&oh=00_AQX3g8JKyxVXRFbQziaej8Lw5FWqke_GNJ7WueB2rsRmWQ&oe=6B16EEBE" };

// ===== SITE IMAGES =====
const SITE_IMAGES = {
  about: { label: "ABOUT US - parked motorcycles / garage photo", url: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80" },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Mika Santos", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Daniel Reyes", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Hannah Cruz", url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  "bike-1": { label: "MOTORCYCLE - Automatic Scooter A (scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/7f/ee/24/7fee2446382004d9fb0855590b4a01c8.jpg" },
  "bike-2": { label: "MOTORCYCLE - Automatic Scooter B (scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "bike-3": { label: "MOTORCYCLE - Automatic Scooter C (scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "bike-4": { label: "MOTORCYCLE - Underbone D (underbone) - white background (verify model and category)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "bike-5": { label: "MOTORCYCLE - Maxi Scooter E (scooter) - white background (verify model and category)", url: "https://i.pinimg.com/736x/a1/8d/6a/a18d6a42c5ac0733001359805b1d6102.jpg" },
  "bike-6": { label: "MOTORCYCLE - Big Bike F (big bike) - white background (verify model and category)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates, Salaban, Amadeo, Cavite)",
  lat: 14.1678,
  lng: 120.9254,
  zoom: 15,
  markerLabel: "Fazz Break pickup shop",
};

// ===== CSS =====
const CSS = `
.mr-root{
  --mr-ink:#1B1612; --mr-cream:#FFFDE3; --mr-sand:#F5EDBF; --mr-orange:#F25205; --mr-blue:#17789C; --mr-grey:#5A524B; --mr-edge:#8A8260;
  --mr-on-action:#1B1612; /* ink on orange ~5.2:1 */
  --mr-on-blue:#FFFDE3; /* cream on blue ~4.9:1 */
  --mr-on-light:#1B1612; /* ink on cream ~16:1 */
  --mr-on-dark:#FFFDE3; /* cream on ink ~16:1 */
  --mr-muted:#5A524B; /* grey on cream ~7:1 */
  --mr-muted-dark:#E3DCB0; /* on ink ~12:1 */
  --mr-s1:4px;--mr-s2:8px;--mr-s3:16px;--mr-s4:24px;--mr-s5:32px;--mr-s6:48px;--mr-s7:64px;--mr-s8:96px;
  --mr-r-sm:8px;--mr-r-md:16px;--mr-r-lg:28px;--mr-arch:999px 999px var(--mr-r-md) var(--mr-r-md);
  --mr-sh-1:0 2px 0 rgba(27,22,18,.12);--mr-sh-2:0 18px 40px -18px rgba(27,22,18,.45);
  --mr-z-base:1;--mr-z-raised:2;--mr-z-nav:50;--mr-z-menu:60;--mr-z-loader:100;
  --mr-ease:cubic-bezier(.2,.7,.2,1);--mr-t:250ms;
  --mr-max:1200px;--mr-gut:20px;--mr-nav:76px;
  font-family:var(--mr-font-body),system-ui,sans-serif;font-size:16px;line-height:1.6;color:var(--mr-on-light);background:var(--mr-cream);
  color-scheme:light;overflow-x:clip;position:relative;min-height:100vh;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;
}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box}
.mr-root h1,.mr-root h2,.mr-root h3,.mr-root h4,.mr-root p,.mr-root ul,.mr-root ol,.mr-root figure,.mr-root blockquote{margin:0;padding:0}
.mr-root ul,.mr-root ol{list-style:none}
.mr-root img{display:block;max-width:100%}
.mr-root a{color:var(--mr-blue);text-decoration:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;letter-spacing:normal}
.mr-root h1,.mr-root h2,.mr-root h3,.mr-root h4{font-family:var(--mr-font-display),Impact,sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:.004em;line-height:1;overflow-wrap:break-word;text-wrap:balance}
.mr-root :focus-visible{outline:3px solid var(--mr-blue);outline-offset:3px}
.mr-dark :focus-visible,.mr-blue :focus-visible,.mr-orange :focus-visible{outline-color:var(--mr-cream)}
.mr-wrap{width:100%;max-width:var(--mr-max);margin:0 auto;padding:0 var(--mr-gut)}
.mr-sec{padding:clamp(56px,7vw,88px) 0;scroll-margin-top:var(--mr-nav);position:relative}
.mr-cream{background:var(--mr-cream);color:var(--mr-on-light)}
.mr-sand{background:var(--mr-sand);color:var(--mr-on-light)}
.mr-dark{background:var(--mr-ink);color:var(--mr-on-dark)}
.mr-blue{background:var(--mr-blue);color:var(--mr-on-blue)}
.mr-orange{background:var(--mr-orange);color:var(--mr-on-action)}
.mr-dark .mr-muted{color:var(--mr-muted-dark)} .mr-blue .mr-muted{color:var(--mr-on-blue)} .mr-orange .mr-muted{color:var(--mr-on-action)}
.mr-muted{color:var(--mr-muted)}
.mr-h2{font-size:clamp(34px,6.4vw,56px)} .mr-h3{font-size:27px}
.mr-eyebrow{font-weight:800;font-size:14px;letter-spacing:.14em;text-transform:uppercase;display:flex;gap:var(--mr-s2);align-items:center}
.mr-eyebrow b{font-family:var(--mr-font-display),Impact,sans-serif;font-weight:400;font-size:20px;background:var(--mr-orange);color:var(--mr-on-action);border-radius:999px;padding:0 12px;line-height:28px}
.mr-sh{display:grid;gap:var(--mr-s3);margin-bottom:var(--mr-s6)}
.mr-sh p.mr-intro{max-width:56ch;font-size:18px}
@media(min-width:900px){
  .mr-sh--split{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:end;gap:var(--mr-s6)}
  .mr-sh--split .mr-eyebrow{grid-column:1/-1}
  .mr-sh--rail{grid-template-columns:48px minmax(0,1fr);gap:var(--mr-s5)}
  .mr-sh--rail .mr-eyebrow{writing-mode:vertical-rl;transform:rotate(180deg);align-self:start;justify-self:center}
  .mr-sh--rail .mr-sh-body{display:grid;gap:var(--mr-s3)}
}
.mr-sh--stacked .mr-h2{font-size:clamp(48px,10vw,96px)}
/* buttons */
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--mr-s2);min-height:48px;padding:0 var(--mr-s4);border-radius:999px;border:2px solid var(--mr-ink);font-weight:800;font-size:16px;cursor:pointer;text-decoration:none;transition:transform var(--mr-t) var(--mr-ease),background var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease);white-space:nowrap}
.mr-btn svg{width:20px;height:20px}
.mr-btn.mr-btn--p{background:var(--mr-orange);color:#fff;border-color:var(--mr-ink);box-shadow:0 3px 0 var(--mr-ink)}
.mr-btn.mr-btn--p:hover{background:var(--mr-ink);color:var(--mr-cream);border-color:var(--mr-ink);transform:translateY(-2px)}
.mr-btn.mr-btn--p:active{transform:translateY(1px);box-shadow:none;background:var(--mr-ink);color:var(--mr-cream)}
.mr-btn.mr-btn--p:disabled{background:var(--mr-sand);color:var(--mr-muted);border-color:var(--mr-edge);box-shadow:none;cursor:not-allowed}
.mr-btn.mr-btn--s{background:transparent;color:var(--mr-ink);border-color:var(--mr-ink)}
.mr-btn.mr-btn--s:hover{background:var(--mr-blue);color:var(--mr-on-blue);border-color:var(--mr-blue)}
.mr-btn.mr-btn--s:active{background:var(--mr-ink);color:var(--mr-cream)}
.mr-dark .mr-btn.mr-btn--s{color:var(--mr-cream);border-color:var(--mr-cream)}
.mr-dark .mr-btn.mr-btn--s:hover{background:var(--mr-cream);color:var(--mr-ink);border-color:var(--mr-cream)}
.mr-dark .mr-btn.mr-btn--p{border-color:var(--mr-cream);box-shadow:0 3px 0 var(--mr-cream)}
.mr-dark .mr-btn.mr-btn--p:hover{background:var(--mr-cream);color:var(--mr-ink)}
.mr-link{background:none;border:0;padding:0;min-height:44px;font-weight:800;color:var(--mr-blue);cursor:pointer;display:inline-flex;align-items:center;gap:var(--mr-s2);text-decoration:underline;text-underline-offset:4px}
.mr-link:hover{color:var(--mr-ink)}
/* images */
.mr-ph{width:100%;height:100%;display:grid;place-items:center;text-align:center;padding:var(--mr-s3);background:var(--mr-sand);color:var(--mr-ink);font-size:14px;font-weight:700}
.mr-photo{position:relative;aspect-ratio:4/3;border-radius:var(--mr-arch);overflow:hidden;background:var(--mr-sand)}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:grayscale(.35) contrast(1.05)}
.mr-photo::after{content:"";position:absolute;inset:0;background:var(--mr-blue);opacity:.28;mix-blend-mode:multiply;pointer-events:none}
.mr-stage{position:relative;aspect-ratio:4/3;background:var(--mr-cream);border-radius:var(--mr-r-md);display:grid;place-items:center;padding:var(--mr-s5) var(--mr-s5) var(--mr-s6);overflow:hidden}
.mr-stage img{width:100%;height:100%;object-fit:contain;mix-blend-mode:normal;transition:transform 400ms var(--mr-ease)}
.mr-stage::after{content:"";position:absolute;left:18%;right:18%;bottom:var(--mr-s4);height:14px;border-radius:50%;background:rgba(27,22,18,.18);filter:blur(6px)}
/* loader */
.mr-loader{position:fixed;inset:0;z-index:var(--mr-z-loader);background:var(--mr-cream);color:var(--mr-ink);display:grid;place-content:center;justify-items:center;gap:var(--mr-s4);transition:opacity 300ms var(--mr-ease)}
.mr-loader.mr-out{opacity:0;pointer-events:none}
.mr-loader img{width:min(52vw,260px);height:auto;aspect-ratio:1/1;object-fit:contain;border-radius:var(--mr-r-md)}
.mr-loader p{font-family:var(--mr-font-display),Impact,sans-serif;text-transform:uppercase;font-size:20px;letter-spacing:.08em}
.mr-bar{width:min(60vw,260px);height:12px;border:2px solid var(--mr-ink);border-radius:999px;overflow:hidden;background:var(--mr-cream)}
.mr-bar i{display:block;height:100%;width:0;background:var(--mr-orange);border-radius:999px;animation:mr-fill 1.2s var(--mr-ease) forwards}
@keyframes mr-fill{to{width:100%}}
/* nav */
.mr-nav{position:fixed;top:12px;left:0;right:0;z-index:var(--mr-z-nav);display:flex;justify-content:center;padding:0 12px;pointer-events:none}
.mr-pill{pointer-events:auto;display:flex;align-items:center;justify-content:space-between;gap:var(--mr-s3);width:100%;max-width:var(--mr-max);background:var(--mr-cream);color:var(--mr-ink);border:2px solid var(--mr-ink);border-radius:999px;padding:6px 8px 6px 12px;box-shadow:var(--mr-sh-1);transition:padding var(--mr-t) var(--mr-ease),max-width var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease)}
.mr-nav.mr-scrolled .mr-pill{max-width:960px;padding-top:3px;padding-bottom:3px;box-shadow:var(--mr-sh-2)}
.mr-brand{display:flex;align-items:center;gap:var(--mr-s2);color:var(--mr-ink);font-family:var(--mr-font-display),Impact,sans-serif;font-size:20px;text-transform:uppercase;min-height:44px}
.mr-brand img{width:40px;height:40px;object-fit:contain;border-radius:50%;background:var(--mr-cream)}
.mr-links{display:none;gap:var(--mr-s1)}
.mr-links a{color:var(--mr-ink);font-weight:700;font-size:14px;padding:0 12px;min-height:44px;display:inline-flex;align-items:center;border-radius:999px;transition:background var(--mr-t) var(--mr-ease)}
.mr-links a:hover{background:var(--mr-sand);color:var(--mr-ink)}
.mr-navcta{display:none}
.mr-burger{width:44px;height:44px;border-radius:50%;border:2px solid var(--mr-ink);background:var(--mr-cream);color:var(--mr-ink);display:grid;place-items:center;cursor:pointer}
.mr-burger svg{width:22px;height:22px}
@media(min-width:1000px){.mr-links{display:flex}.mr-navcta{display:inline-flex}.mr-burger{display:none}}
.mr-menu{position:fixed;inset:0 0 0 auto;width:min(86vw,340px);z-index:var(--mr-z-menu);background:var(--mr-ink);color:var(--mr-on-dark);padding:var(--mr-s7) var(--mr-s4) var(--mr-s4);display:grid;align-content:start;gap:var(--mr-s2);transform:translateX(105%);transition:transform 350ms var(--mr-ease);visibility:hidden}
.mr-menu.mr-open{transform:none;visibility:visible}
.mr-menu a{color:var(--mr-cream);font-family:var(--mr-font-display),Impact,sans-serif;text-transform:uppercase;font-size:28px;min-height:48px;display:flex;align-items:center;border-bottom:1px solid var(--mr-edge)}
.mr-menu a:not(.mr-btn):hover{color:var(--mr-orange)}
.mr-menu .mr-x{position:absolute;top:16px;right:16px;width:44px;height:44px;border-radius:50%;border:2px solid var(--mr-cream);background:var(--mr-ink);color:var(--mr-cream);display:grid;place-items:center;cursor:pointer}
.mr-x svg{width:22px;height:22px}
/* hero */
.mr-hero{padding:calc(var(--mr-nav) + var(--mr-s6)) 0 var(--mr-s6);overflow:hidden}
.mr-hero-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s6);align-items:center}
.mr-hero h1{font-size:clamp(46px,11.5vw,100px);line-height:.9;letter-spacing:0}
.mr-hero h1 span{color:var(--mr-blue)}
.mr-hero h1 em{font-style:normal;color:var(--mr-orange)}
.mr-hero p.mr-lead{font-size:18px;line-height:1.65;max-width:46ch;margin:var(--mr-s4) 0}
.mr-ctas{display:flex;flex-wrap:wrap;gap:var(--mr-s3)}
.mr-hero-logo{display:grid;place-items:center;padding:var(--mr-s4)}
.mr-hero-logo img{width:min(115%,520px);max-width:none;height:auto;object-fit:contain}
@media(min-width:900px){.mr-hero-grid{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)}}
/* fleet */
.mr-fleet-head{margin-bottom:var(--mr-s5)}
.mr-fleet-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--mr-s3)}
.mr-fleet-row .mr-chips{margin-bottom:0}
.mr-chips{display:flex;flex-wrap:wrap;gap:var(--mr-s2);margin-bottom:var(--mr-s5)}
.mr-chip{min-height:44px;padding:0 var(--mr-s4);border-radius:999px;border:2px solid var(--mr-ink);background:var(--mr-cream);color:var(--mr-ink);font-weight:800;cursor:pointer;transition:all var(--mr-t) var(--mr-ease)}
.mr-chip:hover{background:var(--mr-blue);color:var(--mr-on-blue)}
.mr-chip[aria-pressed="true"]{background:var(--mr-ink);color:var(--mr-cream)}
.mr-fleet{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s5)}
.mr-card{background:var(--mr-cream);color:var(--mr-ink);border:2px solid var(--mr-ink);border-radius:var(--mr-r-lg);padding:var(--mr-s3);display:grid;gap:var(--mr-s3);align-content:start;transition:transform var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease)}
.mr-card:hover{transform:translateY(-4px);box-shadow:var(--mr-sh-2)}
.mr-card:hover .mr-stage img{transform:scale(1.05) translateX(4px)}
.mr-card .mr-stage{border-radius:var(--mr-r-md)}
.mr-rate{position:absolute;top:var(--mr-s3);left:var(--mr-s3);z-index:var(--mr-z-raised);background:var(--mr-blue);color:var(--mr-on-blue);border:2px solid var(--mr-ink);border-radius:999px;padding:2px 14px;font-family:var(--mr-font-display),Impact,sans-serif;font-size:20px}
.mr-cardbody{padding:0 var(--mr-s2) var(--mr-s2);display:grid;gap:var(--mr-s2)}
.mr-meta{display:flex;flex-wrap:wrap;gap:var(--mr-s2)}
.mr-meta li{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;background:var(--mr-sand);color:var(--mr-ink);padding:2px 10px;border-radius:999px}
.mr-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-t) var(--mr-ease)}
.mr-more.mr-open{grid-template-rows:1fr}
.mr-more>div{overflow:hidden;min-height:0}
.mr-more ul{display:grid;gap:var(--mr-s1);padding:var(--mr-s2) 0;font-size:14px}
.mr-more li{display:flex;gap:var(--mr-s2)} .mr-more svg{width:18px;height:18px;flex:none;color:var(--mr-blue);margin-top:3px}
.mr-btnrow{display:flex;flex-wrap:wrap;gap:var(--mr-s2)}
.mr-btnrow .mr-btn{flex:1 1 140px;padding:0 var(--mr-s3);font-size:14px}
.mr-fleet-actions{display:flex;justify-content:center;margin-top:var(--mr-s5)}
@media(min-width:760px){.mr-fleet{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mr-s5) var(--mr-s5)}.mr-fleet>li:nth-child(even){margin-top:var(--mr-s5)}}
/* rates */
.mr-bands{border-top:2px solid var(--mr-ink)}
.mr-band{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--mr-s3);padding:var(--mr-s4) 0;border-bottom:2px solid var(--mr-ink);align-items:end}
.mr-band h3{grid-column:1/-1;font-size:28px}
.mr-band h3 small{font-family:var(--mr-font-body),sans-serif;text-transform:none;font-size:14px;font-weight:600;letter-spacing:0;margin-left:var(--mr-s2);color:var(--mr-muted)}
.mr-num{font-family:var(--mr-font-display),Impact,sans-serif;font-size:clamp(22px,5.4vw,56px);line-height:1.05;color:var(--mr-orange);display:block}
.mr-num small{font-size:14px;font-family:var(--mr-font-body),sans-serif;font-weight:800;color:var(--mr-ink);display:block;letter-spacing:.08em;text-transform:uppercase}
@media(min-width:760px){.mr-band{grid-template-columns:minmax(0,1.2fr) repeat(3,minmax(0,1fr))}.mr-band h3{grid-column:auto}}
.mr-twocol{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s6);margin-top:var(--mr-s6)}
@media(min-width:900px){.mr-twocol{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mr-box{background:var(--mr-sand);color:var(--mr-ink);border-radius:var(--mr-r-lg);padding:var(--mr-s5);border:2px solid var(--mr-ink)}
.mr-box h3{margin-bottom:var(--mr-s3)}
.mr-tick li{display:flex;gap:var(--mr-s2);padding:var(--mr-s1) 0;color:var(--mr-ink);font-weight:600}
.mr-tick svg{width:22px;height:22px;flex:none;color:var(--mr-blue);margin-top:2px}
.mr-price{display:flex;justify-content:space-between;gap:var(--mr-s3);padding:var(--mr-s2) 0;border-bottom:1px dashed var(--mr-edge);color:var(--mr-ink);font-weight:600}
.mr-price b{font-weight:800}
.mr-note{margin-top:var(--mr-s4);font-size:15px;line-height:1.55;color:var(--mr-ink)}
.mr-note b{font-weight:800}
/* requirements */
.mr-req{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s4)}
.mr-req li{border:1px solid var(--mr-edge);border-radius:var(--mr-r-md);padding:var(--mr-s4);display:grid;grid-template-columns:64px minmax(0,1fr);gap:var(--mr-s3);align-items:start;background:rgba(255,253,227,.04);height:100%}
.mr-req .mr-big{font-family:var(--mr-font-display),Impact,sans-serif;font-size:48px;line-height:.9;color:var(--mr-orange)}
.mr-req h3{font-size:26px;margin-bottom:var(--mr-s1);color:var(--mr-cream)}
.mr-req p{color:var(--mr-muted-dark)}
@media(min-width:900px){.mr-req{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* why */
.mr-vs{display:grid;grid-template-columns:minmax(0,1fr);border:2px solid var(--mr-ink);border-radius:var(--mr-r-lg);overflow:hidden;box-shadow:var(--mr-sh-2)}
.mr-vs>div{padding:var(--mr-s5)}
.mr-vs .mr-us{background:var(--mr-orange);color:#fff}
.mr-vs .mr-us .mr-h3,.mr-vs .mr-us li{color:#fff}
.mr-vs .mr-them{background:var(--mr-sand);color:var(--mr-ink)}
.mr-vs h3{margin-bottom:var(--mr-s3);font-size:32px;display:flex;align-items:center;gap:var(--mr-s2)}
.mr-vs h3::before{content:"";width:12px;height:12px;border-radius:50%;background:currentColor;flex:none}
.mr-vs li{padding:var(--mr-s3) 0;border-top:1px solid var(--mr-ink);display:flex;gap:var(--mr-s2);font-weight:600;align-items:flex-start}
.mr-vs .mr-us li{margin-left:-4px;padding-left:4px}
.mr-vs svg{width:22px;height:22px;flex:none;margin-top:2px}
.mr-vs .mr-us svg{color:#fff}
.mr-vs .mr-them svg{color:var(--mr-blue)}
@media(min-width:800px){.mr-vs{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mr-why5{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mr-s3);margin-top:var(--mr-s7)}
.mr-why5 li{border:2px solid var(--mr-ink);border-radius:var(--mr-r-md);padding:var(--mr-s3);font-weight:800;display:flex;flex-direction:column;align-items:flex-start;gap:var(--mr-s2);min-height:110px;background:var(--mr-cream);color:var(--mr-ink);transition:transform var(--mr-t) var(--mr-ease),background var(--mr-t) var(--mr-ease)}
.mr-why5 li:hover{transform:translateY(-3px);background:var(--mr-sand)}
.mr-why5 svg{width:28px;height:28px;color:var(--mr-blue)}
@media(min-width:800px){.mr-why5{grid-template-columns:repeat(5,minmax(0,1fr))}}
/* how */
.mr-how{position:relative;padding-left:var(--mr-s7);display:grid;gap:var(--mr-s6)}
.mr-rail{position:absolute;left:23px;top:8px;bottom:8px;width:4px;background:var(--mr-blue);border-radius:4px;opacity:.55}
.mr-rail i{position:absolute;inset:0;background:var(--mr-cream);border-radius:4px;transform-origin:top;transform:scaleY(var(--mr-p,0))}
.mr-step{position:relative}
.mr-step .mr-dot{position:absolute;left:calc(-1 * var(--mr-s7));top:0;width:50px;height:50px;border-radius:50%;background:var(--mr-cream);color:var(--mr-ink);display:grid;place-items:center;font-family:var(--mr-font-display),Impact,sans-serif;font-size:28px;border:3px solid var(--mr-ink)}
.mr-step h3{font-size:40px;margin-bottom:var(--mr-s1)}
.mr-step p{max-width:52ch}
/* about */
.mr-about{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s6);align-items:start}
.mr-about-art{position:relative}
.mr-about .mr-photo{aspect-ratio:4/5;max-width:none;box-shadow:var(--mr-sh-2)}
.mr-about-badge{position:absolute;left:var(--mr-s3);bottom:var(--mr-s3);background:var(--mr-cream);border:2px solid var(--mr-ink);border-radius:var(--mr-r-md);padding:var(--mr-s2) var(--mr-s3);font-size:13px;font-weight:700;line-height:1.3;box-shadow:var(--mr-sh-1)}
.mr-about-badge b{display:block;font-family:var(--mr-font-display),Impact,sans-serif;font-weight:400;font-size:24px;color:var(--mr-orange)}
.mr-about-copy{display:grid;gap:var(--mr-s4)}
.mr-quote{font-family:var(--mr-font-display),Impact,sans-serif;text-transform:uppercase;font-size:clamp(32px,6vw,56px);line-height:1.02}
.mr-quote span{color:var(--mr-blue)}
.mr-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mr-s3);margin-top:var(--mr-s2)}
.mr-stats li{border:2px solid var(--mr-ink);border-left:6px solid var(--mr-orange);border-radius:var(--mr-r-sm);padding:var(--mr-s3);background:var(--mr-cream);font-size:14px;font-weight:700}
.mr-stats b{font-family:var(--mr-font-display),Impact,sans-serif;font-weight:400;font-size:40px;line-height:1;display:block;color:var(--mr-ink);margin-bottom:2px}
@media(min-width:900px){.mr-about{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:var(--mr-s7)}}
/* testimonials */
.mr-marq{overflow:hidden;padding:var(--mr-s4) 0}
.mr-track{display:flex;gap:var(--mr-s4);width:max-content;animation:mr-scroll 50s linear infinite;padding:2px}
.mr-marq:hover .mr-track,.mr-marq:focus-within .mr-track,.mr-marq.mr-paused .mr-track{animation-play-state:paused}
@keyframes mr-scroll{to{transform:translateX(-50%)}}
.mr-rev{width:min(80vw,340px);background:var(--mr-cream);color:var(--mr-ink);border:2px solid var(--mr-ink);border-radius:var(--mr-r-lg);padding:var(--mr-s5);box-shadow:0 4px 0 rgba(27,22,18,.18);display:grid;gap:var(--mr-s3);align-content:start;white-space:normal}
.mr-stars{display:flex;gap:2px;color:var(--mr-orange)} .mr-stars svg{width:20px;height:20px;stroke:var(--mr-ink);stroke-width:1.5}
.mr-who{display:flex;gap:var(--mr-s3);align-items:center}
.mr-who .mr-av{width:48px;height:48px;border-radius:50%;overflow:hidden;flex:none;background:var(--mr-sand)}
.mr-who .mr-av img{width:100%;height:100%;object-fit:cover}
.mr-who small{display:block;color:var(--mr-muted);font-size:13px;line-height:1.3}
.mr-pause{margin-top:var(--mr-s3)}
/* faq */
.mr-faq{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s5)}
.mr-faq-side{align-self:start}
@media(min-width:900px){.mr-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:var(--mr-s7)}.mr-faq-side{position:sticky;top:calc(var(--mr-nav) + var(--mr-s4))}}
.mr-q{border-top:2px solid var(--mr-ink)} .mr-q:last-child{border-bottom:2px solid var(--mr-ink)}
.mr-q button{width:100%;min-height:56px;display:flex;justify-content:space-between;align-items:center;gap:var(--mr-s3);text-align:left;background:var(--mr-cream);color:var(--mr-ink);border:0;padding:var(--mr-s3) var(--mr-s2);font-weight:800;font-size:18px;cursor:pointer;transition:background var(--mr-t) var(--mr-ease)}
.mr-q button:hover{background:var(--mr-sand);color:var(--mr-ink)}
.mr-q button[aria-expanded="true"]{background:var(--mr-ink);color:var(--mr-cream)}
.mr-q button svg{width:22px;height:22px;flex:none;transition:transform var(--mr-t) var(--mr-ease)}
.mr-q button[aria-expanded="true"] svg{transform:rotate(45deg)}
.mr-ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-t) var(--mr-ease)}
.mr-ans.mr-open{grid-template-rows:1fr}
.mr-ans>div{overflow:hidden;min-height:0}
.mr-ans p{padding:var(--mr-s3) var(--mr-s2) var(--mr-s4);max-width:60ch}
/* contact */
.mr-cgrid{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s6)}
@media(min-width:900px){.mr-cgrid{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}}
.mr-info li{display:flex;gap:var(--mr-s3);padding:var(--mr-s3) 0;border-bottom:1px solid var(--mr-edge)}
.mr-info svg{width:26px;height:26px;flex:none;color:var(--mr-orange)}
.mr-info a{color:var(--mr-cream);text-decoration:underline;text-underline-offset:3px}
.mr-form{background:var(--mr-cream);color:var(--mr-ink);border-radius:var(--mr-r-lg);padding:var(--mr-s5);display:grid;gap:var(--mr-s3);grid-template-columns:minmax(0,1fr)}
@media(min-width:640px){.mr-form{grid-template-columns:repeat(2,minmax(0,1fr))}.mr-form .mr-full{grid-column:1/-1}}
.mr-field{display:grid;gap:var(--mr-s1);min-width:0}
.mr-field label{font-weight:800;font-size:14px;color:var(--mr-ink)}
.mr-field input,.mr-field select,.mr-field textarea{min-height:48px;width:100%;border:2px solid var(--mr-edge);border-radius:var(--mr-r-sm);background:#fff;color:var(--mr-ink);padding:0 var(--mr-s3)}
.mr-field textarea{padding:var(--mr-s3);min-height:120px;resize:vertical}
.mr-field select option{background:#fff;color:var(--mr-ink)}
.mr-field input::placeholder,.mr-field textarea::placeholder{color:var(--mr-muted);opacity:1}
.mr-field input:focus,.mr-field select:focus,.mr-field textarea:focus{border-color:var(--mr-blue);outline:3px solid var(--mr-blue);outline-offset:1px}
.mr-map{height:380px;margin-top:var(--mr-s6);border:3px solid var(--mr-cream);border-radius:var(--mr-r-lg);overflow:hidden;box-shadow:var(--mr-sh-2);background:var(--mr-sand);position:relative;z-index:var(--mr-z-base)}
.mr-map .leaflet-tile-pane{filter:sepia(.35) saturate(.9) hue-rotate(-12deg)}
.mr-map .leaflet-popup-content-wrapper,.mr-map .leaflet-popup-tip{background:var(--mr-cream);color:var(--mr-ink)}
.mr-map .leaflet-popup-content{color:var(--mr-ink);font-family:var(--mr-font-body),sans-serif;margin:12px 16px}
.mr-map .leaflet-popup-content a{color:var(--mr-blue)}
.mr-pin{background:none;border:0}
/* footer */
.mr-foot{padding:var(--mr-s7) 0 var(--mr-s4)}
.mr-foot-grid{display:grid;gap:var(--mr-s5)}
@media(min-width:800px){.mr-foot-grid{grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:var(--mr-s6)}}
.mr-foot h3{font-family:var(--mr-font-display),Impact,sans-serif;font-weight:400;font-size:22px;text-transform:uppercase;letter-spacing:.02em;color:var(--mr-cream);margin-bottom:var(--mr-s2)}
.mr-foot .mr-brand{color:var(--mr-cream);margin-bottom:var(--mr-s3)}
.mr-foot-brand p{max-width:32ch;font-size:15px;color:var(--mr-cream);opacity:.92}
.mr-foot nav ul{display:grid;gap:0}
.mr-foot nav a,.mr-foot-bot a{color:var(--mr-cream);font-weight:700;min-height:40px;display:inline-flex;align-items:center;text-decoration:underline;text-underline-offset:3px}
.mr-foot nav a:hover,.mr-foot-bot a:hover{color:var(--mr-ink);background:var(--mr-cream);border-radius:var(--mr-r-sm);padding:0 8px}
.mr-foot-contact li{display:flex;gap:var(--mr-s2);padding:var(--mr-s1) 0;align-items:flex-start;font-size:15px;color:var(--mr-cream)}
.mr-foot-contact svg{width:20px;height:20px;flex:none;margin-top:3px;color:var(--mr-cream)}
.mr-foot-contact a{color:var(--mr-cream);text-decoration:underline;text-underline-offset:3px}
.mr-foot-contact a:hover{color:var(--mr-ink);background:var(--mr-cream);border-radius:var(--mr-r-sm);padding:0 6px}
.mr-foot-cta p{font-size:15px;margin-bottom:var(--mr-s3);color:var(--mr-cream);opacity:.95;max-width:30ch}
.mr-foot .mr-btn--p{border-color:var(--mr-cream);box-shadow:0 3px 0 var(--mr-cream)}
.mr-foot .mr-btn--p:hover{background:var(--mr-cream);color:var(--mr-ink);border-color:var(--mr-cream)}
.mr-foot-bot{display:flex;flex-wrap:wrap;gap:var(--mr-s3);align-items:center;justify-content:space-between;margin-top:var(--mr-s6);padding-top:var(--mr-s4);border-top:1px solid rgba(255,253,227,.45);font-size:14px}
.mr-soc{display:flex;gap:var(--mr-s2)}
.mr-soc a{width:44px;height:44px;border-radius:50%;border:2px solid var(--mr-cream);color:var(--mr-cream);display:grid;place-items:center;text-decoration:none}
.mr-soc a:hover{background:var(--mr-cream);color:var(--mr-ink)}
.mr-soc svg{width:22px;height:22px}
.mr-ico{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
/* reveal */
.mr-js .mr-rv{opacity:0;transform:translateY(24px);transition:opacity 400ms var(--mr-ease),transform 400ms var(--mr-ease)}
.mr-js .mr-rv.mr-in{opacity:1;transform:none}
.mr-js:not(.mr-go) .mr-hero .mr-rv{opacity:0}
@media(prefers-reduced-motion:reduce){
  .mr-root *,.mr-root *::before,.mr-root *::after{animation-duration:.01ms!important;transition-duration:.01ms!important}
  .mr-js .mr-rv{opacity:1;transform:none}
  .mr-rail i{transform:scaleY(1)}
  .mr-bar i{width:100%}
  .mr-marq{overflow-x:auto}.mr-track{animation:none}
}
`;

// ===== DATA =====
type Cat = "Scooter" | "Underbone" | "Big bike";
interface Bike { id: string; name: string; cat: Cat; cc: string; trans: string; fuel: string; rate: number; desc: string; extras: string[] }
const BIKES: Bike[] = [
  { id: "bike-1", name: "Automatic Scooter A", cat: "Scooter", cc: "125cc", trans: "Automatic", fuel: "Gasoline", rate: 650, desc: "Light, easy and forgiving. The one first-time riders and couples pick for the Tagaytay ridge road.", extras: ["Helmet included", "Under-seat storage", "Fits 2 riders"] },
  { id: "bike-2", name: "Automatic Scooter B", cat: "Scooter", cc: "125cc", trans: "Automatic", fuel: "Gasoline", rate: 650, desc: "Fuel-sipping commuter for short hops to Skyranch, cafes and the market. Easy to park anywhere.", extras: ["Helmet included", "Phone holder", "Fits 2 riders"] },
  { id: "bike-3", name: "Automatic Scooter C", cat: "Scooter", cc: "150cc", trans: "Automatic", fuel: "Gasoline", rate: 750, desc: "A little more pull for the uphill stretches while still easy on the throttle and the budget.", extras: ["Helmet included", "Phone holder", "Fits 2 riders"] },
  { id: "bike-4", name: "Underbone D", cat: "Underbone", cc: "110cc", trans: "Manual (4-speed)", fuel: "Gasoline", rate: 700, desc: "A sturdy, simple bike for riders who like a clutch. Good on bumpy barangay roads.", extras: ["Helmet included", "Rear carrier", "Fits 2 riders"] },
  { id: "bike-5", name: "Maxi Scooter E", cat: "Scooter", cc: "155cc", trans: "Automatic", fuel: "Gasoline", rate: 850, desc: "Roomier seat and stronger brakes for longer rides around Taal and back.", extras: ["Helmet included", "Roomy seat", "Fits 2 riders"] },
  { id: "bike-6", name: "Big Bike F", cat: "Big bike", cc: "400cc", trans: "Manual (6-speed)", fuel: "Premium gasoline", rate: 1500, desc: "For experienced riders with a proper license. Highway-ready and smooth for the long road.", extras: ["Helmet included", "Experienced riders only", "Higher deposit"] },
];
const NAV = [["Home", "home"], ["Our Motorcycles", "motorcycles"], ["Rates & Requirements", "rates"], ["How It Works", "how"], ["About Us", "about"], ["Contact", "contact"]];
const BANDS = [
  { cat: "Scooter", note: "125-155cc automatics", d: 650, w: "4,200", m: "15,000" },
  { cat: "Underbone", note: "110cc manual", d: 700, w: "4,500", m: "16,000" },
  { cat: "Big bike", note: "400cc, license check", d: 1500, w: "9,500", m: "33,000" },
];
const INCLUDED = ["Helmet for the rider", "Basic roadside assistance", "Phone holder on request", "Rain gear on request", "150 km per 22-hour day (extra km at PHP 5)", "Cleaned, checked bike at pickup"];
const ADDONS: [string, string][] = [["Extra helmet", "PHP 50 / day"], ["Delivery within Amadeo / Tagaytay", "PHP 200"], ["Top box", "PHP 100 / day"], ["Return at a different pickup point", "PHP 150"]];
const REQS: [string, string][] = [
  ["Valid driver's license", "Renters must be 18 or older and hold a valid license for the bike class. Big bikes need a restriction code that covers them."],
  ["Government ID", "Bring one valid government ID. We take a photo for our records and return it at pickup."],
  ["Passport for foreign guests", "Foreign visitors show their passport and an international driving permit or a valid foreign license."],
  ["Security deposit", "PHP 2,000 for scooters and underbones, PHP 5,000 for big bikes. Refunded in full when the bike returns in the same condition."],
  ["Payment", "Cash, GCash and bank transfer. Rental fee is settled at pickup."],
  ["Return condition", "Return with the same fuel level, the helmet and the key. Damage beyond normal wear comes out of the deposit."],
];
const WHY: [string, string][] = [["Clear daily rates, deposit refunded on return", "Pads, fees and surprise charges at the counter"], ["Bikes checked and cleaned before every pickup", "Bikes handed over as they came back"], ["Message us, confirm details, collect your keys", "Long forms and hard-to-reach staff"], ["Daily, weekly or monthly, delivery on request", "One fixed rental period"], ["A real person on the phone from 8 AM", "A ticket number and a wait"]];
const STEPS: [string, string][] = [["Choose your motorcycle", "Browse the fleet, compare daily rates and pick the one that suits your route and your license."], ["Send us an inquiry", "Tell us your dates, the bike and how many riders. Call, text or use the form below."], ["Confirm details with the shop", "We reply with the final rate, deposit and what to bring. No surprises on the day."], ["Pick up your motorcycle", "Show your license and ID, check the bike with us, get your helmet and ride out."]];
interface Review { name: string; bike: string; len: string; text: string; img: { label: string; url: string } }
const REVIEWS: Review[] = [
  { name: "Mika Santos", bike: "Automatic Scooter A", len: "2 days", text: "Pickup took ten minutes. The scooter was clean and the owner explained the route to Skyranch.", img: SITE_IMAGES.testimonial1 },
  { name: "Daniel Reyes", bike: "Maxi Scooter E", len: "3 days", text: "Rode to Taal and back with my partner. Comfortable seat, good brakes and the deposit came back right away.", img: SITE_IMAGES.testimonial2 },
  { name: "Hannah Cruz", bike: "Automatic Scooter B", len: "1 day", text: "Cheaper than a Grab for the whole day of cafe hopping. Staff replied on Messenger within minutes.", img: SITE_IMAGES.testimonial3 },
  { name: "Mika Santos", bike: "Underbone D", len: "1 week", text: "Rented for a week while working remotely in Tagaytay. Weekly rate made it a no-brainer.", img: SITE_IMAGES.testimonial1 },
];
const FAQ: [string, string][] = [
  ["Can tourists rent a motorcycle?", "Yes. Foreign guests need their passport and a valid license or an international driving permit. Filipino renters need a valid license."],
  ["What if the bike breaks down?", "Call the shop number. We send basic roadside help or swap the bike, depending on where you are and what happened."],
  ["Can I take the bike on a ferry?", "Not without asking first. Tell us your route before pickup so we can confirm."],
  ["What if I return late?", "A 22-hour day starts at pickup time. Up to one hour late is free. After that we charge PHP 100 per extra hour, up to one more day."],
  ["Is there a mileage limit?", "150 km per 22-hour day for scooters. Extra kilometers are PHP 5 each. Longer rentals get a weekly limit."],
  ["How do I get my deposit back?", "Return the bike with the same fuel level, helmet and key. We check it with you and refund the deposit on the spot."],
  ["Do I have to pre-pay?", "Send an inquiry first so we can confirm availability and the final rate. Payment is settled at pickup."],
];
type IconName = "helmet" | "key" | "fuel" | "card" | "pin" | "wrench" | "shield" | "phone" | "mail" | "clock" | "calendar" | "check" | "x" | "arrow" | "menu" | "plus" | "fb" | "ig" | "pause" | "play";
const ICONS: Record<IconName, string> = {
  helmet: "M4 16a8 8 0 0 1 16 0v3H7.5L4 17zM12 8v4h8",
  key: "M8 15a4 4 0 1 1 3.4-2L20 21h-3v-2h-2v-2h-2.2",
  fuel: "M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M3 20h13M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3M7 8h5",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  wrench: "M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  calendar: "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4",
  check: "M5 12l5 5 9-10",
  x: "M6 6l12 12M18 6L6 18",
  arrow: "M5 12h14M13 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  plus: "M12 5v14M5 12h14",
  fb: "M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z",
  ig: "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  pause: "M8 5v14M16 5v14",
  play: "M7 5l12 7-12 7z",
};

// ===== HOOKS =====
function useInView(): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setSeen(true), 0);
      return () => window.clearTimeout(id);
    }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
function go(e: React.MouseEvent, id: string, after?: () => void) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  if (after) after();
}

// ===== ICONS =====
function Icon({ n, cls }: { n: IconName; cls?: string }) {
  return (<svg className={"mr-ico" + (cls ? " " + cls : "")} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={ICONS[n]} /></svg>);
}
function Star() {
  return (<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z" /></svg>);
}

// ===== HELPERS =====
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView();
  const style: CSSProperties = { transitionDelay: delay + "ms" };
  return (<div ref={ref} className={"mr-rv " + className + (seen ? " mr-in" : "")} style={style}>{children}</div>);
}
function Counter({ to, dec = 0, suffix = "" }: { to: number; dec?: number; suffix?: string }) {
  const [ref, seen] = useInView();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setV(to), 0);
      return () => window.clearTimeout(id);
    }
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
  return (<div ref={ref}>{v.toFixed(dec)}{suffix}</div>);
}
function Img({ src, label, alt, eager, w, h }: { src: string; label: string; alt: string; eager?: boolean; w: number; h: number }) {
  const [bad, setBad] = useState(false);
  if (bad) return (<div className="mr-ph" role="img" aria-label={alt}>{label}</div>);
  return (<img src={src} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" onError={() => setBad(true)} />);
}
function SectionHeader({ n, eyebrow, title, intro, layout = "left", id }: { n: string; eyebrow: string; title: string; intro?: string; layout?: "left" | "split" | "rail" | "stacked"; id: string }) {
  return (
    <div className={"mr-sh mr-sh--" + layout}>
      <div className="mr-eyebrow"><b>{n}</b>{eyebrow}</div>
      <div className="mr-sh-body">
        <h2 className="mr-h2" id={id}>{title}</h2>
      </div>
      {intro ? <p className="mr-intro mr-muted">{intro}</p> : null}
    </div>
  );
}

// ===== NAVIGATION =====
function Nav({ scrolled, open, setOpen }: { scrolled: boolean; open: boolean; setOpen: (b: boolean) => void }) {
  return (
    <>
      <header className={"mr-nav" + (scrolled ? " mr-scrolled" : "")}>
        <div className="mr-pill">
          <a className="mr-brand" href="#home" onClick={(e) => go(e, "home")} aria-label="Fazz Break home">
            <img src={LOGO.url} alt="Fazz Break Motor Rental Tagaytay logo" width={40} height={40} />
            <span>Fazz Break</span>
          </a>
          <nav aria-label="Main" className="mr-links">
            {NAV.map(([l, id]) => (<a key={id} href={"#" + id} onClick={(e) => go(e, id)}>{l}</a>))}
          </nav>
          <a className="mr-btn mr-btn--p mr-navcta" href="#contact" onClick={(e) => go(e, "contact")}>Contact Us</a>
          <button className="mr-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Icon n="menu" /></button>
        </div>
      </header>
      <div className={"mr-menu" + (open ? " mr-open" : "")} role="dialog" aria-label="Menu">
        <button className="mr-x" aria-label="Close menu" onClick={() => setOpen(false)}><Icon n="x" /></button>
        {NAV.map(([l, id]) => (<a key={id} href={"#" + id} onClick={(e) => go(e, id, () => setOpen(false))} tabIndex={open ? 0 : -1}>{l}</a>))}
        <a className="mr-btn mr-btn--p" style={{ marginTop: 16, fontFamily: "inherit", fontSize: 16, textTransform: "none", borderBottom: "2px solid var(--mr-cream)" }} href="#contact" onClick={(e) => go(e, "contact", () => setOpen(false))} tabIndex={open ? 0 : -1}>Contact Us</a>
      </div>
    </>
  );
}

// ===== HERO =====
function Hero() {
  return (
    <section className="mr-sec mr-hero mr-cream" id="home" aria-labelledby="hero-h">
      <div className="mr-wrap">
        <div className="mr-hero-grid">
          <div>
            <Reveal><div className="mr-eyebrow">Motor rental / Tagaytay, Amadeo</div></Reveal>
            <Reveal delay={80}><h1 id="hero-h" style={{ marginTop: 16 }}>Rent a scooter. <span>Take the</span> <em>Tagaytay</em> road.</h1></Reveal>
            <Reveal delay={160}><p className="mr-lead">Fazz Break rents clean, well-kept scooters and bikes along the highway in Salaban, Amadeo. Pick one up, ride the ridge, bring it back the next morning.</p></Reveal>
            <Reveal delay={240}>
              <div className="mr-ctas">
                <a className="mr-btn mr-btn--p" href="#motorcycles" onClick={(e) => go(e, "motorcycles")}>View Our Motorcycles <Icon n="arrow" /></a>
                <a className="mr-btn mr-btn--s" href="#rates" onClick={(e) => go(e, "rates")}>Rates &amp; Requirements</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="mr-hero-logo">
              <Img src={LOGO.url} label={LOGO.label} alt="Fazz Break Motor Rental Tagaytay logo" eager w={600} h={600} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== FLEET =====
function Fleet() {
  const cats = Array.from(new Set(BIKES.map((b) => b.cat)));
  const [cat, setCat] = useState<"All" | Cat>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const filtered = BIKES.filter((b) => cat === "All" || b.cat === cat);
  const list = showAll ? filtered : filtered.slice(0, 2);
  return (
    <section className="mr-sec mr-sand" id="motorcycles" aria-labelledby="fleet-h">
      <div className="mr-wrap">
        <div className="mr-sh mr-fleet-head">
          <div className="mr-eyebrow"><b>01</b>The fleet</div>
          <div className="mr-fleet-row">
            <h2 className="mr-h2" id="fleet-h">Pick your ride</h2>
            <div className="mr-chips" role="group" aria-label="Filter by category">
              {(["All", ...cats] as Array<"All" | Cat>).map((c) => (<button key={c} className="mr-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>))}
            </div>
          </div>
          <p className="mr-intro mr-muted">Six bikes, all cleaned and checked before each pickup. Rates shown per 22-hour day.</p>
        </div>
        <ul className="mr-fleet">
          {list.map((b, i) => {
            const im = MOTORCYCLE_IMAGES[b.id];
            const open = openId === b.id;
            return (
              <li key={b.id}>
                <Reveal delay={i * 60}>
                  <article className="mr-card">
                    <div className="mr-stage">
                      <span className="mr-rate">PHP {b.rate}/day</span>
                      <Img src={im.url} label={im.label} alt={b.name + " motorcycle for rent, " + b.cc} w={800} h={600} />
                    </div>
                    <div className="mr-cardbody">
                      <h3 className="mr-h3">{b.name}</h3>
                      <ul className="mr-meta"><li>{b.cc}</li><li>{b.trans}</li><li>{b.fuel}</li><li>{b.cat}</li></ul>
                      <p className="mr-muted">{b.desc}</p>
                      <div className={"mr-more" + (open ? " mr-open" : "")}><div><ul id={"d-" + b.id}>{b.extras.map((x) => (<li key={x}><Icon n="check" />{x}</li>))}</ul></div></div>
                      <div className="mr-btnrow">
                        <button className="mr-btn mr-btn--s" aria-expanded={open} aria-controls={"d-" + b.id} onClick={() => setOpenId(open ? null : b.id)}>{open ? "Hide Details" : "View Details"}</button>
                        <a className="mr-btn mr-btn--p" href="#contact" onClick={(e) => go(e, "contact")}>Ask About This Bike</a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
        {filtered.length > 2 ? (
          <div className="mr-fleet-actions">
            <button className="mr-btn mr-btn--s" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show Fewer Motorcycles" : "View All Motorcycles"} <Icon n="arrow" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// ===== RATES =====
function Rates() {
  return (
    <section className="mr-sec mr-cream" id="rates" aria-labelledby="rates-h">
      <div className="mr-wrap">
        <SectionHeader id="rates-h" n="02" eyebrow="Rates and inclusions" title="What it costs" layout="split" intro="Daily rates run 22 hours from pickup. Stay longer and the price per day drops." />
        <div className="mr-bands">
          {BANDS.map((b, i) => (
            <Reveal key={b.cat} delay={i * 60}>
              <div className="mr-band">
                <h3>{b.cat}<small>{b.note}</small></h3>
                <span className="mr-num"><small>Daily</small>PHP {b.d}</span>
                <span className="mr-num"><small>Weekly</small>PHP {b.w}</span>
                <span className="mr-num"><small>Monthly</small>PHP {b.m}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mr-twocol">
          <div className="mr-box">
            <h3 className="mr-h3">Included in every rental</h3>
            <ul className="mr-tick">{INCLUDED.map((x) => (<li key={x}><Icon n="check" />{x}</li>))}</ul>
          </div>
          <div className="mr-box">
            <h3 className="mr-h3">Add-ons</h3>
            <ul>{ADDONS.map(([a, p]) => (<li className="mr-price" key={a}><span>{a}</span><b>{p}</b></li>))}</ul>
            <p className="mr-note"><b>Fuel:</b> return with the same level you started with. <b>Late return:</b> one hour free, then PHP 100 per hour.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS =====
function Requirements() {
  return (
    <section className="mr-sec mr-dark" id="requirements" aria-labelledby="req-h">
      <div className="mr-wrap">
        <SectionHeader id="req-h" n="03" eyebrow="Before you rent" title="What to bring" layout="split" intro="Six things to know before pickup. Have them ready and handover takes about ten minutes." />
        <ol className="mr-req">
          {REQS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 50}>
              <li><span className="mr-big" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><h3>{t}</h3><p className="mr-muted">{d}</p></div></li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ===== WHY US =====
function Why() {
  return (
    <section className="mr-sec mr-cream" id="why" aria-labelledby="why-h">
      <div className="mr-wrap">
        <SectionHeader id="why-h" n="04" eyebrow="Why Fazz Break" title="Simple, fair, local" layout="stacked" />
        <Reveal>
          <div className="mr-vs">
            <div className="mr-us"><h3 className="mr-h3">Fazz Break</h3><ul>{WHY.map(([a]) => (<li key={a}><Icon n="check" />{a}</li>))}</ul></div>
            <div className="mr-them"><h3 className="mr-h3">Typical rental</h3><ul>{WHY.map(([, b]) => (<li key={b}><Icon n="x" />{b}</li>))}</ul></div>
          </div>
          <br />
        </Reveal>
        <ul className="mr-why5">
          <li><Icon n="card" />Affordable rates</li><li><Icon n="wrench" />Well-maintained</li><li><Icon n="key" />Easy process</li><li><Icon n="calendar" />Flexible rentals</li><li><Icon n="phone" />Customer support</li>
        </ul>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
function How() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => {
      if (reduce.matches) {
        setP(1);
        return;
      }
      const r = el.getBoundingClientRect();
      const v = (window.innerHeight * 0.75 - r.top) / r.height;
      setP(Math.max(0, Math.min(1, v)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    reduce.addEventListener("change", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      reduce.removeEventListener("change", on);
    };
  }, []);
  const st = { "--mr-p": p } as CSSProperties;
  return (
    <section className="mr-sec mr-blue" id="how" aria-labelledby="how-h">
      <div className="mr-wrap">
        <SectionHeader id="how-h" n="05" eyebrow="How it works" title="Four steps to the road" />
        <div className="mr-how" ref={ref} style={st}>
          <div className="mr-rail" aria-hidden="true"><i /></div>
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 60}>
              <div className="mr-step"><span className="mr-dot" aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  const im = SITE_IMAGES.about;
  return (
    <section className="mr-sec mr-sand" id="about" aria-labelledby="about-h">
      <div className="mr-wrap">
        <SectionHeader id="about-h" n="06" eyebrow="About us" title="Family-run, highway-side" layout="split" intro="A small fleet, checked by the same people who hand you the keys." />
        <div className="mr-about">
          <Reveal className="mr-about-art">
            <div className="mr-photo"><Img src={im.url} label={im.label} alt="Rental motorcycles parked and ready for pickup" w={1200} h={900} /></div>
            <div className="mr-about-badge"><b>8-10 min</b>from Skyranch and SMDC Wind</div>
          </Reveal>
          <div className="mr-about-copy">
            <Reveal>
              <blockquote className="mr-quote">&ldquo;We started with a few scooters and one idea: <span>renting should feel like borrowing from a friend.</span>&rdquo;</blockquote>
            </Reveal>
            <Reveal delay={80}>
              <p style={{ maxWidth: "56ch" }}>Fazz Break sits along the highway in Salaban, Amadeo, about 8-10 minutes from SMDC Wind and Skyranch. We keep a small fleet so we can check every bike ourselves.</p>
              <p style={{ marginTop: 12, maxWidth: "56ch" }}>Our commitment: a fair rate, a clean bike and a deposit back the same day.</p>
            </Reveal>
            <Reveal delay={140}>
              <ul className="mr-stats">
                <li><b><Counter to={6} /></b>Bikes in the fleet</li>
                <li><b><Counter to={1200} suffix="+" /></b>Happy renters</li>
                <li><b><Counter to={3} /></b>Years operating</li>
                <li><b><Counter to={4.9} dec={1} /></b>Average rating</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  const [paused, setPaused] = useState(false);
  const items = [...REVIEWS, ...REVIEWS];
  return (
    <section className="mr-sec mr-orange" id="reviews" aria-labelledby="rev-h">
      <div className="mr-wrap"><SectionHeader id="rev-h" n="07" eyebrow="Renters say" title="Kind words from the road" layout="split" /></div>
      <div className={"mr-marq" + (paused ? " mr-paused" : "")} role="region" aria-label="Customer reviews">
        <div className="mr-track">
          {items.map((r, i) => (
            <figure className="mr-rev" key={i} aria-hidden={i >= REVIEWS.length ? true : undefined}>
              <div className="mr-stars" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => (<Star key={s} />))}</div>
              <blockquote>{r.text}</blockquote>
              <figcaption className="mr-who">
                <span className="mr-av"><Img src={r.img.url} label={r.img.label} alt={"Portrait of " + r.name} w={96} h={96} /></span>
                <span><b>{r.name}</b><small>{r.bike} / {r.len}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="mr-wrap">
        <button className="mr-btn mr-btn--s mr-pause" onClick={() => setPaused(!paused)} aria-pressed={paused}><Icon n={paused ? "play" : "pause"} />{paused ? "Resume scrolling" : "Pause scrolling"}</button>
      </div>
    </section>
  );
}

// ===== FAQ =====
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mr-sec mr-cream" id="faq" aria-labelledby="faq-h">
      <div className="mr-wrap mr-faq">
        <div className="mr-faq-side">
          <div className="mr-eyebrow" style={{ marginBottom: 16 }}><b>08</b>Questions</div>
          <h2 className="mr-h2" id="faq-h">Good to know</h2>
          <p className="mr-muted" style={{ marginTop: 16 }}>Still unsure? Call or text 0945 710 7049.</p>
        </div>
        <div>
          {FAQ.map(([q, a], i) => (
            <div className="mr-q" key={q}>
              <h3 style={{ font: "inherit" }}>
                <button aria-expanded={open === i} aria-controls={"a" + i} id={"q" + i} onClick={() => setOpen(open === i ? null : i)}>{q}<Icon n="plus" /></button>
              </h3>
              <div className={"mr-ans" + (open === i ? " mr-open" : "")} id={"a" + i} role="region" aria-labelledby={"q" + i}><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== MAP =====
interface LMap { remove(): void }
interface LMarker { bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LeafletNS {
  map(el: HTMLElement, o: object): LMap;
  tileLayer(u: string, o: object): { addTo(m: LMap): unknown };
  marker(c: [number, number], o: object): { addTo(m: LMap): LMarker };
  divIcon(o: object): object;
}
function MapBox() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let dead = false;
    const init = () => {
      const L = (window as unknown as { L?: LeafletNS }).L;
      if (dead || !L || !el.current) return;
      map = L.map(el.current, { center: [MAP_CONFIG.lat, MAP_CONFIG.lng], zoom: MAP_CONFIG.zoom, scrollWheelZoom: false });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
      const pin = '<svg width="36" height="44" viewBox="0 0 24 30" xmlns="http://www.w3.org/2000/svg"><path d="M12 29S3 19 3 11a9 9 0 0 1 18 0c0 8-9 18-9 18z" fill="#F25205" stroke="#1B1612" stroke-width="2"/><circle cx="12" cy="11" r="3.5" fill="#1B1612"/></svg>';
      const icon = L.divIcon({ html: pin, className: "mr-pin", iconSize: [36, 44], iconAnchor: [18, 44], popupAnchor: [0, -40] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup("<b>" + MAP_CONFIG.markerLabel + "</b><br/>202 Salaban, Amadeo, Cavite<br/>Front of Salaban DALI Grocery").openPopup();
    };
    if (!document.getElementById("mr-leaflet-css")) {
      const l = document.createElement("link");
      l.id = "mr-leaflet-css"; l.rel = "stylesheet"; l.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(l);
    }
    const existing = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if ((window as unknown as { L?: LeafletNS }).L) init();
    else if (existing) existing.addEventListener("load", init);
    else {
      const s = document.createElement("script");
      s.id = "mr-leaflet-js"; s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; s.async = true;
      s.addEventListener("load", init);
      document.body.appendChild(s);
    }
    return () => { dead = true; if (map) map.remove(); };
  }, []);
  return <div className="mr-map" ref={el} role="region" aria-label="Map showing the Fazz Break pickup shop in Salaban, Amadeo" />;
}

// ===== CONTACT =====
function Contact() {
  return (
    <section className="mr-sec mr-dark" id="contact" aria-labelledby="contact-h">
      <div className="mr-wrap">
        <SectionHeader id="contact-h" n="09" eyebrow="Contact and pickup" title="Send an inquiry" intro="Tell us the bike and the dates. We reply with the final rate and what to bring." />
        <div className="mr-cgrid">
          <ul className="mr-info">
            <li><Icon n="pin" /><span>202 Salaban, Amadeo (Acqua Jenell)<br />Along the highway, front of Salaban DALI Grocery. About 8-10 minutes from SMDC Wind and Skyranch.</span></li>
            <li><Icon n="phone" /><a href="tel:+639457107049">0945 710 7049</a></li>
            <li><Icon n="mail" /><a href="mailto:hello@fazzbreak.example">hello@fazzbreak.example</a></li>
            <li><Icon n="clock" /><span>Open daily, 8:00 AM to 8:00 PM</span></li>
          </ul>
          <form className="mr-form" noValidate aria-label="Inquiry form">
            <div className="mr-field"><label htmlFor="f-name">Full name</label><input id="f-name" type="text" placeholder="Juan Dela Cruz" autoComplete="name" /></div>
            <div className="mr-field"><label htmlFor="f-email">Email</label><input id="f-email" type="email" placeholder="you@example.com" autoComplete="email" /></div>
            <div className="mr-field"><label htmlFor="f-phone">Phone number</label><input id="f-phone" type="tel" placeholder="0917 000 0000" autoComplete="tel" /></div>
            <div className="mr-field"><label htmlFor="f-bike">Motorcycle of interest</label>
              <select id="f-bike" defaultValue=""><option value="" disabled>Choose a bike</option>{BIKES.map((b) => (<option key={b.id} value={b.id}>{b.name} ({b.cc})</option>))}</select></div>
            <div className="mr-field mr-full"><label htmlFor="f-period">Rental period</label><input id="f-period" type="text" placeholder="e.g. 3 days, starting Dec 12" /></div>
            <div className="mr-field mr-full"><label htmlFor="f-msg">Message or question</label><textarea id="f-msg" placeholder="Anything we should know about your trip?" /></div>
            <div className="mr-full"><button type="button" className="mr-btn mr-btn--p">Send Inquiry <Icon n="arrow" /></button></div>
          </form>
        </div>
        <MapBox />
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="mr-foot mr-blue">
      <div className="mr-wrap">
        <div className="mr-foot-grid">
          <div className="mr-foot-brand">
            <a className="mr-brand" href="#home" onClick={(e) => go(e, "home")}>
              <img src={LOGO.url} alt="Fazz Break logo" width={40} height={40} /><span>Fazz Break</span>
            </a>
            <p>Clean, well-kept scooters and bikes for the Tagaytay ridge road. Pickup in Salaban, Amadeo.</p>
            <div className="mr-soc" style={{ marginTop: 16 }}>
              <a href="#contact" aria-label="Facebook" onClick={(e) => go(e, "contact")}><Icon n="fb" /></a>
              <a href="#contact" aria-label="Instagram" onClick={(e) => go(e, "contact")}><Icon n="ig" /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>{NAV.map(([l, id]) => (<li key={id}><a href={"#" + id} onClick={(e) => go(e, id)}>{l}</a></li>))}</ul>
          </nav>
          <div>
            <h3>Visit</h3>
            <ul className="mr-foot-contact">
              <li><Icon n="pin" /><span>202 Salaban, Amadeo, Cavite</span></li>
              <li><Icon n="clock" /><span>Daily, 8 AM to 8 PM</span></li>
              <li><Icon n="phone" /><a href="tel:+639457107049">0945 710 7049</a></li>
            </ul>
          </div>
          <div className="mr-foot-cta">
            <h3>Ready to ride?</h3>
            <p>Tell us your dates and we will confirm the bike, rate and pickup time.</p>
            <a className="mr-btn mr-btn--p" href="#contact" onClick={(e) => go(e, "contact")}>Send an Inquiry <Icon n="arrow" /></a>
          </div>
        </div>
        <div className="mr-foot-bot">
          <span>&copy; 2026 Fazz Break Motor Rental Tagaytay</span>
          <span>202 Salaban, Amadeo, Cavite</span>
        </div>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const [js, setJs] = useState(false);
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setJs(true), 0);
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    link.href = LOGO.url;
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    let ready = document.readyState === "complete";
    let minDone = false;
    let ended = false;
    const finish = () => {
      if (ended) return;
      ended = true;
      setPhase("fade");
      window.setTimeout(() => setPhase("gone"), 350);
    };
    const onLoad = () => { ready = true; if (minDone) finish(); };
    if (!ready) window.addEventListener("load", onLoad);
    const t1 = window.setTimeout(() => { minDone = true; if (ready) finish(); }, 500);
    const t2 = window.setTimeout(finish, 2200);
    return () => { window.removeEventListener("load", onLoad); window.clearTimeout(t1); window.clearTimeout(t2); };
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const cls = "mr-root " + display.variable + " " + body.variable + (js ? " mr-js" : "") + (phase !== "show" ? " mr-go" : "");
  return (
    <div className={cls}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {phase !== "gone" ? (
        <div className={"mr-loader" + (phase === "fade" ? " mr-out" : "")} role="status" aria-live="polite" aria-label="Loading Fazz Break">
          <img src={LOGO.url} alt="Fazz Break Motor Rental Tagaytay logo" width={260} height={260} />
          <div className="mr-bar" aria-hidden="true"><i /></div>
          <p>Getting your ride ready</p>
        </div>
      ) : null}
      <Nav scrolled={scrolled} open={menu} setOpen={setMenu} />
      <main>
        <Hero />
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