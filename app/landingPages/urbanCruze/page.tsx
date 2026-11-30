"use client";
/* eslint-disable @next/next/no-img-element */

/*
 * BRAND BRIEF: URBAN CRUZE (Motorcycle Rentals)
 * Mark: circular gold ring, gold city skyline, black-and-cream sport bike with gold speed lines,
 * a speedometer arc ending in a red zone, italic heavy sans lettering.
 * Colors (sampled from logo):
 *   #06361B deep green  = main surface (dark sections)    #032410 darker green = nav/hero/footer
 *   #E2B13A gold        = ACTION (buttons) + highlights on dark   #F3CB5C bright gold = hover/focus
 *   #F4EAC9 cream       = light surface + text on dark     #C9341A speedometer red = highlight on light, rate tags
 *   #0E1A12 ink         = text on light (green-tinted black)
 * Personality: confident, urban, quick. Style: sporty-premium with a slanted (italic) motif.
 * Fonts: Barlow Condensed italic 800 (display, matches the logo letterforms), Barlow (body).
 * Signature motif: the forward slant. Parallelogram buttons, angled photo corners, three speed bars.
 * Avoid: purple/blue gradients, glass effects, neon, rounded pill buttons, cartoon icons, racing/stunt imagery,
 * silver/blue tones that are not in the logo, centered-everything layouts.
 */

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--mr-font-display",
  display: "swap",
  fallback: ["Arial Narrow", "Impact", "sans-serif"],
});
const bodyFont = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--mr-font-body",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

interface Img {
  label: string;
  url: string;
}

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO: Img = {
  label: "Brand logo (navbar, footer, favicon)",
  url: "https://scontent.fmnl17-5.fna.fbcdn.net/v/t39.99422-6/914804630_2560230997780022_3704742661912906035_n.png?stp=dst-jpg_tt6&cstp=mx1254x1254&ctp=s1254x1254&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=-SlM8ZDTLn0Q7kNvwFNl-gc&_nc_oc=Adr3-QdtkYBl782FVDkyoYJ-zBlQ8moAHVeWDkZHs47yYFm0iOMBxTfKqIEmjGhoYvQ&_nc_zt=14&_nc_ht=scontent.fmnl17-5.fna&_nc_gid=36iexX8boSrTTmqkr4Lorw&_nc_ss=7b389&oh=00_AQVqftATzJgquSyVwEQhNqqIJ0nGaBUitIRtM4xgMcy-cw&oe=6B12B7FE",
};

// ===== SITE IMAGES =====
const SITE_IMAGES: Record<"hero" | "about" | "whyUs" | "contact", Img> = {
  hero: { label: "HERO - scooter parked on an empty winding road (road-trip feel)", url: "https://unsplash.com/photos/GWqGpsLBxfE/download?force=true&w=1600" },
  about: { label: "ABOUT US - motorcycles lined up in front of a shop", url: "https://unsplash.com/photos/dvGHvS8pkpk/download?force=true&w=1400" },
  whyUs: { label: "WHY CHOOSE US - motorcycle parked on a green road", url: "https://unsplash.com/photos/hnSSODHhBas/download?force=true&w=1200" },
  contact: { label: "CONTACT - scooters parked on a city street (pickup point)", url: "https://unsplash.com/photos/vYOFuku2zLk/download?force=true&w=1200" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, Img> = {
  "click-125": { label: "MOTORCYCLE - Honda Click 125 (scooter)", url: "https://unsplash.com/photos/F8cbdSjjWSU/download?force=true&w=1000" },
  "nmax-155": { label: "MOTORCYCLE - Yamaha NMAX 155 (scooter)", url: "https://unsplash.com/photos/jWO0MqrcWJI/download?force=true&w=1000" },
  "sniper-155": { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone)", url: "https://unsplash.com/photos/Uqkwu7swTW8/download?force=true&w=1000" },
  "rebel-500": { label: "MOTORCYCLE - Honda Rebel 500 (big bike)", url: "https://unsplash.com/photos/j3vc9OvBJJk/download?force=true&w=1000" },
  "z650": { label: "MOTORCYCLE - Kawasaki Z650 (big bike)", url: "https://unsplash.com/photos/Xd3JyigUWsQ/download?force=true&w=1000" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in Las Piñas, Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "Urban Cruze Motorcycle Rentals",
};

// ===== END OF CONFIG =====

// ===== TOKENS + CSS =====
const CSS = `
.mr-root{
--mr-green:#06361B;--mr-green-deep:#032410;--mr-green-soft:#0E4A28;
--mr-gold:#E2B13A;--mr-gold-bright:#F3CB5C;
--mr-cream:#F4EAC9;--mr-cream-deep:#E8DBB0;
--mr-red:#C9341A;--mr-ink:#0E1A12;
--mr-muted-dark:#C7C4A6;--mr-muted-light:#46564A;
--mr-line-dark:rgba(244,234,201,.26);--mr-line-light:rgba(14,26,18,.3);
--mr-s1:4px;--mr-s2:8px;--mr-s3:16px;--mr-s4:24px;--mr-s5:32px;--mr-s6:48px;--mr-s7:64px;--mr-s8:96px;--mr-s9:128px;
--mr-fs-12:.75rem;--mr-fs-14:.875rem;--mr-fs-16:1rem;--mr-fs-20:1.25rem;--mr-fs-28:1.75rem;
--mr-fs-40:clamp(2rem,5vw,2.5rem);--mr-fs-64:clamp(2.5rem,8vw,4rem);--mr-fs-96:clamp(3.5rem,14vw,6rem);
--mr-ff-display:var(--mr-font-display),"Arial Narrow",Impact,sans-serif;
--mr-ff-body:var(--mr-font-body),system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
--mr-r-sm:4px;--mr-r-md:8px;--mr-r-lg:14px;
--mr-sh-1:0 6px 18px rgba(3,36,16,.16);--mr-sh-2:0 18px 40px rgba(3,36,16,.32);
--mr-ease:cubic-bezier(.22,.8,.3,1);--mr-d1:160ms;--mr-d2:260ms;--mr-d3:380ms;
--mr-max:1200px;--mr-gutter:var(--mr-s3);--mr-cut:14px;--mr-section-y:var(--mr-s7);--mr-nav-h:72px;
font-family:var(--mr-ff-body);font-size:var(--mr-fs-16);line-height:1.6;
position:relative;overflow-x:clip;-webkit-font-smoothing:antialiased;
}
@media(min-width:768px){.mr-root{--mr-gutter:var(--mr-s5);--mr-section-y:var(--mr-s8);--mr-cut:18px}}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box}
.mr-root h1,.mr-root h2,.mr-root h3,.mr-root h4,.mr-root p,.mr-root ul,.mr-root ol,.mr-root dl,.mr-root dd{margin:0;padding:0}
.mr-root ul,.mr-root ol{list-style:none}
.mr-root img{max-width:100%;display:block}
.mr-root a{color:inherit}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-dark{--mr-bg:var(--mr-green);--mr-fg:var(--mr-cream);--mr-muted:var(--mr-muted-dark);--mr-line:var(--mr-line-dark);--mr-accent:var(--mr-gold);--mr-surface:var(--mr-green-soft);background:var(--mr-bg);color:var(--mr-fg)}
.mr-light{--mr-bg:var(--mr-cream);--mr-fg:var(--mr-ink);--mr-muted:var(--mr-muted-light);--mr-line:var(--mr-line-light);--mr-accent:var(--mr-red);--mr-surface:var(--mr-cream-deep);background:var(--mr-bg);color:var(--mr-fg)}
.mr-root :focus-visible{outline:3px solid var(--mr-accent,var(--mr-gold));outline-offset:3px}
.mr-container{max-width:var(--mr-max);margin:0 auto;padding:0 var(--mr-gutter)}
.mr-section{padding:var(--mr-section-y) 0;scroll-margin-top:var(--mr-nav-h)}
.mr-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--mr-s4) var(--mr-s4);align-items:start}
.mr-grid.mr-stretch{align-items:stretch}
.mr-grid>*{grid-column:span 12;min-width:0}
@media(min-width:1024px){
.mr-grid{column-gap:var(--mr-s6)}
.mr-c4{grid-column:span 4}.mr-c5{grid-column:span 5}.mr-c6{grid-column:span 6}.mr-c7{grid-column:span 7}.mr-c8{grid-column:span 8}
}
/* type */
.mr-display{font-family:var(--mr-ff-display);font-style:italic;font-weight:800;text-transform:uppercase;letter-spacing:-.015em;line-height:.95}
.mr-h2{font-family:var(--mr-ff-display);font-style:italic;font-weight:800;text-transform:uppercase;letter-spacing:-.015em;line-height:.95;font-size:var(--mr-fs-64)}
.mr-h3{font-family:var(--mr-ff-display);font-style:italic;font-weight:700;text-transform:uppercase;letter-spacing:-.005em;line-height:1.05;font-size:var(--mr-fs-28)}
.mr-small{font-size:var(--mr-fs-14);color:var(--mr-muted)}
.mr-mute{color:var(--mr-muted)}
.mr-bars{display:inline-flex;gap:3px;margin-right:var(--mr-s2);vertical-align:-2px}
.mr-bars i{display:block;width:4px;height:14px;background:currentColor;transform:skewX(-22deg)}
.mr-sh{margin-bottom:var(--mr-s6);max-width:720px}
.mr-eyebrow{font-family:var(--mr-ff-display);font-style:italic;font-weight:700;text-transform:uppercase;letter-spacing:.14em;font-size:var(--mr-fs-14);color:var(--mr-accent);margin-bottom:var(--mr-s3)}
.mr-intro{margin-top:var(--mr-s3);font-size:var(--mr-fs-20);line-height:1.5;color:var(--mr-muted);max-width:56ch}
.mr-icon{flex:none}
/* buttons */
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--mr-s2);min-height:48px;padding:0 var(--mr-s5);border:0;cursor:pointer;text-decoration:none;font-family:var(--mr-ff-display);font-style:italic;font-weight:700;font-size:var(--mr-fs-16);letter-spacing:.08em;text-transform:uppercase;line-height:1;
clip-path:polygon(var(--mr-cut) 0,100% 0,calc(100% - var(--mr-cut)) 100%,0 100%);
transition:background-color var(--mr-d2) var(--mr-ease),transform var(--mr-d2) var(--mr-ease)}
.mr-btn:hover{transform:translateY(-2px)}
.mr-btn:active{transform:translateY(0)}
.mr-btn:focus-visible{outline:3px solid var(--mr-ink);outline-offset:-7px}
.mr-btn .mr-icon{transition:transform var(--mr-d2) var(--mr-ease)}
.mr-btn:hover .mr-icon{transform:translateX(3px)}
.mr-btn-primary{background:var(--mr-gold);color:var(--mr-green-deep)}
.mr-root .mr-btn-primary{color:var(--mr-green-deep)}
.mr-btn-primary:hover{background:var(--mr-gold-bright);color:var(--mr-green-deep)}
.mr-btn-secondary{background:var(--mr-fg);color:var(--mr-bg)}
.mr-root .mr-btn-secondary{color:var(--mr-bg)}
.mr-btn-secondary:hover{background:var(--mr-accent);color:var(--mr-bg)}
.mr-dark .mr-btn-secondary:focus-visible{outline-color:var(--mr-green-deep)}
.mr-link{display:inline-flex;align-items:center;gap:var(--mr-s2);min-height:44px;font-family:var(--mr-ff-display);font-style:italic;font-weight:700;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;color:var(--mr-accent);border-bottom:2px solid currentColor;transition:gap var(--mr-d2) var(--mr-ease)}
.mr-link:hover{gap:var(--mr-s3)}
/* photo treatment: one tint, one angled corner */
.mr-photo{position:relative;overflow:hidden;aspect-ratio:var(--mr-ar,4/3);background:var(--mr-green-soft);
clip-path:polygon(0 0,calc(100% - var(--mr-cut) * 2) 0,100% calc(var(--mr-cut) * 2),100% 100%,0 100%)}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:saturate(.8) contrast(1.05);transition:transform var(--mr-d3) var(--mr-ease)}
.mr-photo::after{content:"";position:absolute;inset:0;background:var(--mr-green);mix-blend-mode:multiply;opacity:.3;pointer-events:none}
/* reveal */
.mr-rv{opacity:0;transform:translateY(18px);transition:opacity var(--mr-d3) var(--mr-ease) var(--mr-delay,0ms),transform var(--mr-d3) var(--mr-ease) var(--mr-delay,0ms)}
.mr-rv.mr-in{opacity:1;transform:none}
@keyframes mr-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
/* loader */
.mr-loader{position:fixed;inset:0;z-index:100;display:grid;place-content:center;justify-items:center;gap:var(--mr-s4);background:var(--mr-green-deep);transition:opacity var(--mr-d3) var(--mr-ease),visibility var(--mr-d3)}
.mr-loader[data-done="1"]{opacity:0;visibility:hidden}
.mr-loader-logo{width:min(48vw,180px);aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px var(--mr-gold),0 0 60px rgba(226,177,58,.35);animation:mr-pulse 1.6s ease-in-out infinite}
.mr-loader-logo img{width:100%;height:100%;object-fit:cover}
.mr-loader-bar{width:min(48vw,180px);height:3px;background:rgba(244,234,201,.22);overflow:hidden}
.mr-loader-bar i{display:block;height:100%;background:var(--mr-gold);transform:translateX(-100%);animation:mr-load 1s var(--mr-ease) forwards}
.mr-loader p{font-family:var(--mr-ff-display);font-style:italic;font-weight:700;letter-spacing:.2em;text-transform:uppercase;font-size:var(--mr-fs-14);color:var(--mr-muted-dark)}
@keyframes mr-pulse{50%{filter:drop-shadow(0 0 26px rgba(243,203,92,.85));transform:scale(1.03)}}
@keyframes mr-load{to{transform:none}}
/* nav */
.mr-nav{position:sticky;top:0;z-index:60;background:var(--mr-green-deep);color:var(--mr-cream);border-bottom:2px solid var(--mr-gold)}
.mr-nav-in{display:flex;align-items:center;justify-content:space-between;gap:var(--mr-s3);height:76px;transition:height var(--mr-d2) var(--mr-ease)}
.mr-nav.is-compact .mr-nav-in{height:56px}
.mr-logo{display:flex;align-items:center;gap:var(--mr-s3);text-decoration:none}
.mr-logo img{width:56px;height:56px;border-radius:50%;object-fit:cover;transition:width var(--mr-d2) var(--mr-ease),height var(--mr-d2) var(--mr-ease)}
.mr-nav.is-compact .mr-logo img{width:40px;height:40px}
.mr-nav-links{display:none;gap:var(--mr-s1)}
.mr-nav-links a,.mr-drawer a.mr-dl{display:inline-flex;align-items:center;min-height:44px;padding:0 var(--mr-s3);font-family:var(--mr-ff-display);font-style:italic;font-weight:600;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;font-size:var(--mr-fs-16);transition:color var(--mr-d1) var(--mr-ease)}
.mr-nav-links a:hover,.mr-drawer a.mr-dl:hover{color:var(--mr-gold-bright)}
.mr-nav-cta{display:none}
.mr-burger{width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:2px solid var(--mr-line-dark);border-radius:var(--mr-r-sm);color:var(--mr-cream);cursor:pointer}
.mr-drawer{position:fixed;inset:0;z-index:70;visibility:hidden;transition:visibility 0s linear var(--mr-d3)}
.mr-drawer.is-open{visibility:visible;transition-delay:0s}
.mr-drawer-bg{position:absolute;inset:0;background:rgba(3,36,16,.7);opacity:0;transition:opacity var(--mr-d3) var(--mr-ease)}
.mr-drawer.is-open .mr-drawer-bg{opacity:1}
.mr-drawer-panel{position:absolute;top:0;right:0;bottom:0;width:min(86vw,360px);background:var(--mr-green-deep);color:var(--mr-cream);padding:var(--mr-s4);display:flex;flex-direction:column;gap:var(--mr-s2);transform:translateX(100%);transition:transform var(--mr-d3) var(--mr-ease);border-left:2px solid var(--mr-gold)}
.mr-drawer.is-open .mr-drawer-panel{transform:none}
.mr-drawer a.mr-dl{font-size:var(--mr-fs-28);min-height:56px;padding:0;border-bottom:1px solid var(--mr-line-dark)}
.mr-drawer-top{display:flex;justify-content:flex-end;margin-bottom:var(--mr-s3)}
.mr-drawer .mr-btn{margin-top:var(--mr-s4)}
@media(min-width:1100px){.mr-nav-links{display:flex}.mr-nav-cta{display:inline-flex}.mr-burger{display:none}}
/* hero */
.mr-hero{background:var(--mr-green-deep);padding:var(--mr-s6) 0 0;position:relative;overflow:hidden;scroll-margin-top:var(--mr-nav-h)}
.mr-speed{position:absolute;left:0;top:var(--mr-s7);width:min(70%,640px);height:auto;color:var(--mr-gold);opacity:.55;pointer-events:none}
.mr-stage{position:relative;display:grid;grid-template-columns:minmax(0,1fr);gap:var(--mr-s4)}
.mr-hero h1{font-size:var(--mr-fs-96);position:relative;z-index:2}
.mr-hero h1 span{display:block}
.mr-hero h1 .mr-gold{color:var(--mr-gold)}
.mr-hero-photo{position:relative;z-index:1;order:3;margin-top:0;--mr-cut:28px}
.mr-hero-photo .mr-photo{--mr-ar:4/3;clip-path:polygon(var(--mr-cut) 0,100% 0,100% 100%,0 100%)}
.mr-hero-photo .mr-photo::after{opacity:.4}
.mr-hero-photo img{transform:translate3d(0,var(--mr-par,0px),0) scale(1.14)}
.mr-tag{display:inline-block;background:var(--mr-red);color:var(--mr-cream);font-family:var(--mr-ff-display);font-style:italic;font-weight:800;text-transform:uppercase;letter-spacing:.04em;padding:var(--mr-s2) var(--mr-s4);line-height:1;font-size:var(--mr-fs-20);clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}
.mr-tag small{font-size:var(--mr-fs-12);font-weight:700;letter-spacing:.1em;margin-left:var(--mr-s1)}
.mr-hero-photo .mr-tag{position:absolute;z-index:3;left:0;bottom:var(--mr-s3);padding-left:var(--mr-s4)}
.mr-hero-copy{position:relative;z-index:2;max-width:46ch;order:2}
.mr-hero-copy p.mr-lead{font-size:var(--mr-fs-20);line-height:1.5;color:var(--mr-muted-dark)}
.mr-cta-row{display:flex;flex-wrap:wrap;gap:var(--mr-s3);margin-top:var(--mr-s4)}
.mr-trust{margin-top:var(--mr-s6);border-top:1px solid var(--mr-line-dark);display:grid;grid-template-columns:1fr 1fr;gap:0}
.mr-trust li{display:flex;align-items:center;gap:var(--mr-s3);padding:var(--mr-s4) var(--mr-s2) var(--mr-s4) 0;font-weight:600;font-size:var(--mr-fs-14);color:var(--mr-cream)}
.mr-trust .mr-icon{color:var(--mr-gold)}
@media(min-width:1024px){
.mr-hero{padding-top:var(--mr-s7)}
.mr-stage{grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:auto 1fr;column-gap:var(--mr-s4);row-gap:var(--mr-s4);min-height:560px}
.mr-hero h1{grid-column:1/9;grid-row:1}
.mr-hero-photo{grid-column:6/13;grid-row:1/3;margin:0;--mr-cut:96px}
.mr-hero-photo .mr-photo{--mr-ar:auto;height:100%}
.mr-hero-copy{grid-column:1/6;grid-row:2;align-self:start}
.mr-trust{grid-template-columns:repeat(4,1fr)}
}
/* bikes */
.mr-filters{display:flex;flex-wrap:wrap;gap:var(--mr-s2);margin-bottom:var(--mr-s5)}
.mr-chip{min-height:44px;padding:0 var(--mr-s4);border:0;cursor:pointer;background:transparent;box-shadow:inset 0 0 0 2px var(--mr-line);font-family:var(--mr-ff-display);font-style:italic;font-weight:700;letter-spacing:.08em;text-transform:uppercase;transform:skewX(-12deg);transition:background-color var(--mr-d1) var(--mr-ease),color var(--mr-d1) var(--mr-ease)}
.mr-chip>span{display:inline-block;transform:skewX(12deg)}
.mr-chip:hover{background:var(--mr-surface)}
.mr-chip[aria-pressed="true"]{background:var(--mr-fg);color:var(--mr-bg);box-shadow:none}
.mr-strip{display:flex;align-items:stretch;gap:var(--mr-s4);overflow-x:auto;scroll-snap-type:x mandatory;padding:var(--mr-s2) var(--mr-gutter) var(--mr-s4);margin:0 calc(var(--mr-gutter) * -1);scrollbar-width:thin;scrollbar-color:var(--mr-red) transparent;-webkit-overflow-scrolling:touch}
.mr-bike{flex:0 0 min(84vw,340px);scroll-snap-align:start;background:var(--mr-surface);border:1px solid var(--mr-line);display:flex;flex-direction:column;animation:mr-rise var(--mr-d3) var(--mr-ease) both;transition:transform var(--mr-d2) var(--mr-ease),box-shadow var(--mr-d2) var(--mr-ease)}
.mr-bike:hover{transform:translateY(-6px);box-shadow:var(--mr-sh-2)}
.mr-bike:hover .mr-photo img{transform:scale(1.07) translateX(-2%)}
.mr-bike .mr-photo{--mr-ar:4/3}
.mr-bike-img{position:relative}
.mr-bike-img .mr-tag{position:absolute;z-index:2;left:0;bottom:var(--mr-s3);padding-left:var(--mr-s4)}
.mr-bike-body{padding:var(--mr-s4);display:flex;flex-direction:column;flex:1}
.mr-cat{font-family:var(--mr-ff-display);font-style:italic;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:var(--mr-fs-12);color:var(--mr-accent);margin-bottom:var(--mr-s1)}
.mr-specs{display:grid;grid-template-columns:.8fr 1.5fr .9fr;gap:var(--mr-s2);margin:var(--mr-s3) 0;padding:var(--mr-s3) 0;border-block:1px dashed var(--mr-line);align-items:start}
.mr-specs dt{font-size:var(--mr-fs-12);text-transform:uppercase;letter-spacing:.08em;color:var(--mr-muted)}
.mr-specs dd{font-weight:700;font-size:var(--mr-fs-14)}
.mr-bike-desc{color:var(--mr-muted);font-size:var(--mr-fs-14);margin-bottom:var(--mr-s4);flex:1}
.mr-bike-actions{display:grid;grid-template-columns:1fr;gap:var(--mr-s2)}
.mr-bike-actions .mr-btn{width:100%;padding:0 var(--mr-s4);font-size:var(--mr-fs-14)}
.mr-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-d3) var(--mr-ease)}
.mr-more.is-open{grid-template-rows:1fr}
.mr-more>div{overflow:hidden}
.mr-more ul{padding-top:var(--mr-s3);display:grid;gap:var(--mr-s2);font-size:var(--mr-fs-14)}
.mr-more li{display:flex;gap:var(--mr-s2);align-items:flex-start}
.mr-more .mr-icon{color:var(--mr-accent);margin-top:2px}
/* rates */
.mr-receipt{background:var(--mr-cream);color:var(--mr-ink);padding:var(--mr-s5) var(--mr-s4) var(--mr-s7);box-shadow:var(--mr-sh-2);
clip-path:polygon(0 0,100% 0,100% 100%,95% calc(100% - 10px),90% 100%,85% calc(100% - 10px),80% 100%,75% calc(100% - 10px),70% 100%,65% calc(100% - 10px),60% 100%,55% calc(100% - 10px),50% 100%,45% calc(100% - 10px),40% 100%,35% calc(100% - 10px),30% 100%,25% calc(100% - 10px),20% 100%,15% calc(100% - 10px),10% 100%,5% calc(100% - 10px),0 100%)}
.mr-receipt-head{display:flex;justify-content:space-between;align-items:baseline;gap:var(--mr-s3);padding-bottom:var(--mr-s3);border-bottom:2px solid var(--mr-ink);margin-bottom:var(--mr-s3)}
.mr-table-wrap{overflow-x:auto}
.mr-rates{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;min-width:440px}
.mr-rates caption{text-align:left;padding-bottom:var(--mr-s2)}
.mr-rates th{font-size:var(--mr-fs-12);text-transform:uppercase;letter-spacing:.08em;text-align:right;padding:var(--mr-s2) 0;color:var(--mr-muted)}
.mr-rates th:first-child,.mr-rates td:first-child{text-align:left}
.mr-rates td{padding:var(--mr-s3) 0;text-align:right;border-bottom:1px dashed var(--mr-line);font-weight:700}
.mr-rates td:first-child{font-weight:400}
.mr-rates .mr-cls{font-family:var(--mr-ff-display);font-style:italic;font-weight:800;text-transform:uppercase;font-size:var(--mr-fs-20);display:block;line-height:1.1}
.mr-rates .mr-mod{font-size:var(--mr-fs-12);color:var(--mr-muted)}
.mr-note{font-size:var(--mr-fs-12);color:var(--mr-muted);margin-top:var(--mr-s3)}
.mr-addons{margin-top:var(--mr-s5)}
.mr-addons h3{margin-bottom:var(--mr-s2)}
.mr-addons li{display:flex;align-items:baseline;gap:var(--mr-s2);padding:var(--mr-s2) 0;font-size:var(--mr-fs-14)}
.mr-addons li::after{content:"";order:1;flex:1;border-bottom:2px dotted var(--mr-line);align-self:flex-end;margin-bottom:6px}
.mr-addons li span:first-child{order:0}
.mr-addons li b{order:2;font-variant-numeric:tabular-nums}
.mr-incl-title{margin-bottom:var(--mr-s4)}
.mr-incl{display:grid;gap:var(--mr-s3)}
.mr-incl li{display:flex;gap:var(--mr-s3);align-items:flex-start;padding-bottom:var(--mr-s3);border-bottom:1px solid var(--mr-line)}
.mr-incl .mr-icon{color:var(--mr-gold);margin-top:2px}
.mr-policies{display:grid;gap:var(--mr-s4);margin-top:var(--mr-s6)}
.mr-policy{border-left:4px solid var(--mr-gold);padding-left:var(--mr-s4)}
.mr-policy .mr-h3{display:flex;align-items:center;gap:var(--mr-s3);margin-bottom:var(--mr-s2)}
@media(min-width:768px){.mr-policies{grid-template-columns:1fr 1fr}.mr-receipt{padding-inline:var(--mr-s6)}}
/* requirements ticket */
.mr-ticket{position:relative;background:var(--mr-surface);border:2px solid var(--mr-ink)}
.mr-ticket-head{display:flex;justify-content:space-between;align-items:center;gap:var(--mr-s3);padding:var(--mr-s3) var(--mr-s4);background:var(--mr-ink);color:var(--mr-cream)}
.mr-ticket-head span{font-family:var(--mr-ff-display);font-style:italic;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:var(--mr-fs-14)}
.mr-reqs{counter-reset:req;display:grid;grid-template-columns:1fr}
.mr-reqs li{counter-increment:req;position:relative;padding:var(--mr-s4) var(--mr-s4) var(--mr-s4) calc(var(--mr-s4) + 64px);border-bottom:1px dashed var(--mr-line)}
.mr-reqs li::before{content:counter(req,decimal-leading-zero);position:absolute;left:var(--mr-s4);top:var(--mr-s4);font-family:var(--mr-ff-display);font-style:italic;font-weight:800;font-size:var(--mr-fs-40);line-height:1;color:var(--mr-red)}
.mr-reqs h3{margin-bottom:var(--mr-s1)}
.mr-reqs p{font-size:var(--mr-fs-14);color:var(--mr-muted)}
.mr-ticket-foot{padding:var(--mr-s3) var(--mr-s4);font-size:var(--mr-fs-14);font-weight:600;display:flex;gap:var(--mr-s3);align-items:center}
.mr-ticket-foot .mr-icon{color:var(--mr-red)}
@media(min-width:900px){.mr-reqs{grid-template-columns:1fr 1fr}.mr-reqs li:nth-child(odd){border-right:1px dashed var(--mr-line)}}
/* why */
.mr-why-img{order:2}
.mr-why-img .mr-photo{--mr-ar:4/5}
@media(min-width:1024px){.mr-why-img{order:0}}
.mr-why-list li{display:grid;grid-template-columns:56px 1fr;gap:var(--mr-s3);padding:var(--mr-s4) 0;border-top:1px solid var(--mr-line)}
.mr-why-list li:last-child{border-bottom:1px solid var(--mr-line)}
.mr-why-n{font-family:var(--mr-ff-display);font-style:italic;font-weight:800;font-size:var(--mr-fs-40);line-height:1;color:var(--mr-gold)}
.mr-why-list .mr-h3{display:flex;align-items:center;gap:var(--mr-s3);margin-bottom:var(--mr-s1)}
.mr-why-list p{color:var(--mr-muted);max-width:52ch}
/* how */
.mr-steps{display:grid;grid-template-columns:1fr;gap:var(--mr-s3)}
.mr-step{position:relative;display:flex;flex-direction:column;gap:var(--mr-s3);padding:var(--mr-s5) var(--mr-s4);background:var(--mr-surface);border-top:3px solid var(--mr-ink);transition:transform var(--mr-d2) var(--mr-ease),box-shadow var(--mr-d2) var(--mr-ease)}
.mr-step:hover{transform:translateY(-4px);box-shadow:var(--mr-sh-1)}
.mr-step-head{display:flex;align-items:center;gap:var(--mr-s3)}
.mr-step-n{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:54px;height:40px;padding:0 var(--mr-s2);background:var(--mr-red);color:var(--mr-cream);font-family:var(--mr-ff-display);font-style:italic;font-weight:800;font-size:var(--mr-fs-20);line-height:1;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}
.mr-step-bar{flex:1;height:2px;background:var(--mr-line)}
.mr-step .mr-h3{font-size:var(--mr-fs-20);line-height:1.1}
.mr-step p{color:var(--mr-muted);font-size:var(--mr-fs-14);line-height:1.55}
@media(min-width:1024px){.mr-steps{grid-template-columns:repeat(4,1fr);gap:var(--mr-s4)}}
/* about */
.mr-story p+p{margin-top:var(--mr-s3)}
.mr-story p{color:var(--mr-muted);font-size:var(--mr-fs-20);line-height:1.5}
.mr-pledge{margin-top:var(--mr-s5);background:var(--mr-surface);padding:var(--mr-s4);border-left:4px solid var(--mr-gold)}
.mr-pledge .mr-h3{margin-bottom:var(--mr-s2)}
.mr-about-img .mr-photo{--mr-ar:3/2}
.mr-stats{display:grid;grid-template-columns:1fr 1fr;margin-top:var(--mr-s5);border-top:1px solid var(--mr-line)}
.mr-stats li{padding:var(--mr-s4) var(--mr-s3) var(--mr-s4) 0}
.mr-stats b{display:block;font-family:var(--mr-ff-display);font-style:italic;font-weight:800;font-size:var(--mr-fs-64);line-height:1;color:var(--mr-gold);font-variant-numeric:tabular-nums}
.mr-stats span{font-size:var(--mr-fs-14);color:var(--mr-muted)}
/* testimonials */
.mr-stretch>div{display:flex}
.mr-fill{display:flex;flex:1;min-width:0}
.mr-quote{margin:0;padding:var(--mr-s5);background:var(--mr-surface);border:1px solid var(--mr-line);display:flex;flex-direction:column;gap:var(--mr-s3);flex:1}
.mr-quote.mr-big{background:var(--mr-green);color:var(--mr-cream);--mr-accent:var(--mr-gold);--mr-muted:var(--mr-muted-dark);--mr-line:var(--mr-line-dark)}
.mr-quote blockquote{margin:0;font-size:var(--mr-fs-20);line-height:1.45;flex:1}
.mr-quote.mr-big blockquote{font-family:var(--mr-ff-display);font-style:italic;font-weight:600;font-size:var(--mr-fs-28);line-height:1.2}
.mr-stars{display:flex;gap:2px;color:var(--mr-accent)}
.mr-who{display:flex;gap:var(--mr-s3);align-items:center;border-top:1px dashed var(--mr-line);padding-top:var(--mr-s3)}
.mr-mono{width:48px;height:48px;flex:none;display:flex;align-items:center;justify-content:center;background:var(--mr-ink);color:var(--mr-cream);font-family:var(--mr-ff-display);font-style:italic;font-weight:800;font-size:var(--mr-fs-20);clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}
.mr-big .mr-mono{background:var(--mr-gold);color:var(--mr-green-deep)}
.mr-who b{display:block}
/* faq */
.mr-faq li{border-top:1px solid var(--mr-line)}
.mr-faq li:last-child{border-bottom:1px solid var(--mr-line)}
.mr-faq-q{width:100%;min-height:64px;display:flex;align-items:center;justify-content:space-between;gap:var(--mr-s3);padding:var(--mr-s3) 0;background:transparent;border:0;text-align:left;cursor:pointer;font-family:var(--mr-ff-display);font-style:italic;font-weight:700;font-size:var(--mr-fs-20);text-transform:uppercase;letter-spacing:.02em;line-height:1.15;transition:color var(--mr-d1) var(--mr-ease)}
.mr-faq-q:hover{color:var(--mr-gold-bright)}
.mr-faq-q .mr-icon{color:var(--mr-gold);transition:transform var(--mr-d2) var(--mr-ease)}
.mr-faq-q[aria-expanded="true"] .mr-icon{transform:rotate(45deg)}
.mr-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-d3) var(--mr-ease)}
.mr-faq-a.is-open{grid-template-rows:1fr}
.mr-faq-a>div{overflow:hidden}
.mr-faq-a p{padding:0 var(--mr-s6) var(--mr-s4) 0;color:var(--mr-muted);max-width:62ch}
/* contact */
.mr-info{display:grid;gap:var(--mr-s3)}
.mr-info li{display:flex;gap:var(--mr-s3);align-items:flex-start}
.mr-info .mr-icon{color:var(--mr-accent);margin-top:3px}
.mr-info a{text-decoration:none;font-weight:600}
.mr-info a:hover{text-decoration:underline}
.mr-info b{display:block;font-family:var(--mr-ff-display);font-style:italic;text-transform:uppercase;letter-spacing:.08em;font-size:var(--mr-fs-14)}
.mr-social{display:flex;gap:var(--mr-s2)}
.mr-social-row{margin-top:var(--mr-s4)}
.mr-social a{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border:2px solid currentColor;transition:background-color var(--mr-d1) var(--mr-ease),color var(--mr-d1) var(--mr-ease)}
.mr-social a:hover{background:var(--mr-fg);color:var(--mr-bg)}
.mr-form{background:var(--mr-surface);border:2px solid var(--mr-ink);padding:var(--mr-s4);display:grid;gap:var(--mr-s4)}
.mr-field{display:grid;gap:var(--mr-s2)}
.mr-field label{font-family:var(--mr-ff-display);font-style:italic;font-weight:700;text-transform:uppercase;letter-spacing:.08em;font-size:var(--mr-fs-14)}
.mr-field input,.mr-field select,.mr-field textarea{width:100%;min-height:48px;padding:var(--mr-s2) var(--mr-s3);background:var(--mr-cream);border:2px solid var(--mr-ink);border-radius:var(--mr-r-sm);transition:box-shadow var(--mr-d1) var(--mr-ease)}
.mr-field textarea{min-height:128px;resize:vertical}
.mr-field input::placeholder,.mr-field textarea::placeholder{color:var(--mr-muted)}
.mr-field input:focus-visible,.mr-field select:focus-visible,.mr-field textarea:focus-visible{outline:3px solid var(--mr-red);outline-offset:2px}
.mr-two{display:grid;gap:var(--mr-s4)}
@media(min-width:640px){.mr-two{grid-template-columns:1fr 1fr}.mr-form{padding:var(--mr-s5)}}
.mr-media-row{margin-top:var(--mr-s7);align-items:stretch}
.mr-media-row .mr-photo{--mr-ar:16/9}
@media(min-width:1024px){.mr-media-row .mr-photo{--mr-ar:auto;height:380px}}
.mr-map{height:380px;width:100%;border:2px solid var(--mr-ink);border-radius:var(--mr-r-lg);box-shadow:var(--mr-sh-1);overflow:hidden;background:var(--mr-cream-deep);z-index:0}
.mr-map .leaflet-tile-pane{filter:grayscale(.55) sepia(.35) hue-rotate(55deg) saturate(.9) contrast(1.05)}
.mr-map .mr-pin{background:none;border:0}
.mr-map .leaflet-popup-content-wrapper{border-radius:var(--mr-r-md);background:var(--mr-cream);color:var(--mr-ink);font-family:var(--mr-ff-body)}
.mr-map .leaflet-popup-tip{background:var(--mr-cream)}
/* footer */
.mr-footer{background:var(--mr-green-deep);color:var(--mr-cream);padding:var(--mr-s7) 0 var(--mr-s5);border-top:2px solid var(--mr-gold);--mr-fg:var(--mr-cream);--mr-bg:var(--mr-green-deep);--mr-muted:var(--mr-muted-dark);--mr-accent:var(--mr-gold)}
.mr-foot-grid{display:grid;gap:var(--mr-s6);align-items:start}
.mr-foot-grid h3{font-family:var(--mr-ff-display);font-style:italic;font-weight:700;text-transform:uppercase;letter-spacing:.12em;font-size:var(--mr-fs-14);color:var(--mr-gold);margin-bottom:var(--mr-s3)}
.mr-foot-grid li a{display:inline-flex;align-items:center;min-height:36px;text-decoration:none;color:var(--mr-cream)}
.mr-foot-grid li a:hover{color:var(--mr-gold-bright)}
.mr-foot-grid li{padding:var(--mr-s1) 0}
.mr-foot-logo img{width:72px;height:72px;border-radius:50%;margin-bottom:var(--mr-s3)}
.mr-copy{margin-top:var(--mr-s6);padding-top:var(--mr-s4);border-top:1px solid var(--mr-line-dark);display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--mr-s2);font-size:var(--mr-fs-14);color:var(--mr-muted-dark)}
@media(min-width:768px){.mr-foot-grid{grid-template-columns:1.4fr 1fr 1.2fr .8fr}}
@media(prefers-reduced-motion:reduce){
.mr-root *,.mr-root *::before,.mr-root *::after{animation:none!important;transition:none!important}
.mr-rv{opacity:1;transform:none}
.mr-hero-photo img{transform:scale(1.14)}
}
`;

// ===== DATA =====
type Category = "scooter" | "underbone" | "big bike";
interface Bike {
  id: string;
  name: string;
  category: Category;
  cc: number;
  transmission: string;
  fuel: string;
  rate: number;
  blurb: string;
  details: string[];
  img: Img;
}

const BIKES: Bike[] = [
  {
    id: "click-125", name: "Honda Click 125", category: "scooter", cc: 125, transmission: "Automatic", fuel: "Gasoline", rate: 500,
    blurb: "Light, low seat, easy to park. The one most first-time renters pick for Las Piñas, Alabang and BGC runs.",
    details: ["Deposit PHP 3,000", "Rider 18+ with a valid license", "150 km a day included", "Under-seat storage fits the helmet"],
    img: MOTORCYCLE_IMAGES["click-125"],
  },
  {
    id: "nmax-155", name: "Yamaha NMAX 155", category: "scooter", cc: 155, transmission: "Automatic", fuel: "Gasoline", rate: 800,
    blurb: "Comfortable for two on longer rides to Tagaytay or Nasugbu. Bigger wheels and a proper windscreen.",
    details: ["Deposit PHP 3,000", "Rider 18+ with a valid license", "150 km a day included", "Passenger footpegs and backrest"],
    img: MOTORCYCLE_IMAGES["nmax-155"],
  },
  {
    id: "sniper-155", name: "Yamaha Sniper 155", category: "underbone", cc: 155, transmission: "6-speed manual", fuel: "Gasoline", rate: 700,
    blurb: "Quick off the line and light in traffic. For riders who want a clutch and a bit more bite.",
    details: ["Deposit PHP 3,000", "Must be comfortable with a manual", "150 km a day included", "Quick-release phone holder fitted"],
    img: MOTORCYCLE_IMAGES["sniper-155"],
  },
  {
    id: "rebel-500", name: "Honda Rebel 500", category: "big bike", cc: 471, transmission: "6-speed manual", fuel: "Gasoline", rate: 2800,
    blurb: "Low and forgiving cruiser for weekend rides down the Cavite coast. Smooth, easy on new big-bike riders.",
    details: ["Deposit PHP 15,000", "Rider 21+, motorcycle license required", "200 km a day included", "Saddle bags on request"],
    img: MOTORCYCLE_IMAGES["rebel-500"],
  },
  {
    id: "z650", name: "Kawasaki Z650", category: "big bike", cc: 649, transmission: "6-speed manual", fuel: "Gasoline", rate: 3500,
    blurb: "Naked middleweight for experienced riders. Upright seating and strong brakes for long loop rides.",
    details: ["Deposit PHP 15,000", "Rider 21+, 2 years riding experience", "200 km a day included", "Riding jacket rental available"],
    img: MOTORCYCLE_IMAGES["z650"],
  },
];

const FILTERS: { key: "all" | Category; label: string }[] = [
  { key: "all", label: "All bikes" },
  { key: "scooter", label: "Scooter" },
  { key: "underbone", label: "Underbone" },
  { key: "big bike", label: "Big bike" },
];

const RATE_ROWS = [
  { cls: "Scooter", models: "Click 125 · NMAX 155", day: 500 },
  { cls: "Underbone", models: "Sniper 155", day: 700 },
  { cls: "Big bike", models: "Rebel 500 · Z650", day: 2800 },
];
const ADDONS = [
  { name: "Extra helmet", price: "PHP 50 / day" },
  { name: "Top box, 35L", price: "PHP 150 / day" },
  { name: "Rain jacket set", price: "PHP 100 / day" },
  { name: "Delivery or pickup, Las Piñas to Parañaque", price: "PHP 300 one way" },
];
const INCLUDED = [
  "Helmet for the rider, cleaned between rentals",
  "Basic roadside assistance from Las Piñas to Cavite",
  "150 km a day on scooters and underbones, 200 km on big bikes",
  "Phone holder and a USB charging cable",
  "Rain poncho stored under the seat",
  "LTO registration papers and CTPL insurance copy",
];
const REQUIREMENTS = [
  { t: "Valid driver’s license", d: "Restriction code A (motorcycle) or a foreign equivalent. Minimum age 18 for scooters and underbones, 21 for big bikes." },
  { t: "One government ID", d: "UMID, passport, PhilID, voter’s ID or any valid government-issued ID with a photo." },
  { t: "Passport for foreign guests", d: "Bring your passport and home license. An International Driving Permit is needed if your license is not in English." },
  { t: "Security deposit", d: "PHP 3,000 for scooters and underbones, PHP 15,000 for big bikes. Refunded after the return inspection." },
  { t: "Payment methods", d: "Cash, GCash, Maya or bank transfer. Rental fee is paid at pickup together with the deposit." },
  { t: "Return condition", d: "Same fuel level, helmet and keys returned, no new damage. Anything found is itemized and taken from the deposit." },
];
const WHY = [
  { icon: "key", t: "Affordable rates", d: "Flat daily prices with the helmet included. Weekly rentals are 10% off and monthly rentals 25% off." },
  { icon: "wrench", t: "Well-maintained bikes", d: "Brakes, tires, lights and chain or belt are checked and logged before every rental goes out." },
  { icon: "license", t: "An easy process", d: "Bring your license and one ID. We go through the bike together at pickup and you are riding in 15 minutes." },
  { icon: "calendar", t: "Flexible rental periods", d: "From a single day to a month or more. Need another day? Message us before the return time." },
  { icon: "phone", t: "Real support", d: "One number, answered by the people who service the bikes. Open 8 AM to 8 PM every day." },
] as const;
const STEPS = [
  { t: "Choose your motorcycle", d: "Browse the fleet, compare class, engine size and daily rate." },
  { t: "Send us an inquiry", d: "Tell us the bike, your dates and a pickup time through the form or by phone." },
  { t: "Confirm details with the shop", d: "We reply with the final rate, deposit and the documents to bring." },
  { t: "Pick up your motorcycle", d: "Show your originals, check the bike with us, get fitted for a helmet, and ride out." },
];
const STATS = [
  { to: 24, suffix: "", dec: 0, label: "bikes in the fleet" },
  { to: 3200, suffix: "+", dec: 0, label: "happy renters" },
  { to: 6, suffix: "", dec: 0, label: "years operating" },
  { to: 4.9, suffix: "/5", dec: 1, label: "average rating" },
];
interface Review { name: string; bike: string; length: string; stars: number; text: string; big?: boolean }
const REVIEWS: Review[] = [
  { name: "Marco D.", bike: "Honda Click 125", length: "5 days", stars: 5, big: true, text: "Picked up at 8:30, helmet fitted, fuel gauge photographed together. Rode to Tagaytay and back with zero issues. The deposit was back in my hand before I finished my coffee." },
  { name: "Hannah W.", bike: "Yamaha NMAX 155", length: "2 weeks", stars: 5, text: "I was worried about paperwork as a foreign guest. Passport and my home license were enough, and the terms were printed in plain English." },
  { name: "Jessa R.", bike: "Yamaha Sniper 155", length: "1 month", stars: 4, text: "The monthly rate saved me nearly PHP 4,000 compared to paying weekly. One flat tire, and someone was with me within the hour." },
  { name: "Paolo and Kim", bike: "Honda Rebel 500", length: "3 days", stars: 5, big: true, text: "Weekend ride along the Cavite coast. The Rebel was clean, tank full, and the team texted to check we were okay on day two." },
];
const FAQS = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Bring your passport and a valid license from your home country. If it is not in English or Roman letters you also need an International Driving Permit. The deposit and rental fee are paid at pickup." },
  { q: "What happens if the bike breaks down?", a: "Call the number on your rental sheet. Within Las Piñas, Parañaque, Muntinlupa and Cavite we send a technician or swap the bike, usually within one to two hours. Mechanical faults are on us. Flat tires and misuse are on the renter." },
  { q: "Can I take the bike on a ferry?", a: "Only with written approval from the shop, and only within Luzon. Ask us before you plan the route so we can confirm the port and the return date." },
  { q: "What if I return late?", a: "There is a one-hour grace period. After that it is PHP 100 per hour, capped at one full day’s rate. Message us before the due time and we will extend if the bike is free." },
  { q: "Is there a mileage limit?", a: "150 km a day on scooters and underbones, 200 km a day on big bikes. Weekly and monthly rentals pool the allowance. Extra distance is PHP 5 per km." },
  { q: "How do I get my deposit back?", a: "After the return inspection. Cash deposits are returned on the spot. GCash, Maya and bank deposits are sent within three banking days. Any deduction is itemized in writing." },
  { q: "What is the fuel policy?", a: "We photograph the fuel gauge together at pickup. Return the bike at the same level. If it comes back lower we refuel it and charge pump price plus PHP 100." },
  { q: "Is there a minimum age?", a: "18 for scooters and underbones with a valid license. 21 for big bikes, with at least two years of riding experience." },
];
const NAV = [
  { id: "mr-home", label: "Home" },
  { id: "mr-bikes", label: "Our Motorcycles" },
  { id: "mr-rates", label: "Rates & Requirements" },
  { id: "mr-how", label: "How It Works" },
  { id: "mr-about", label: "About Us" },
  { id: "mr-contact", label: "Contact" },
];
const SHOP = {
  name: MAP_CONFIG.markerLabel,
  address: "Unit 3, Alabang–Zapote Road, Pamplona Tres, Las Piñas City 1740, Metro Manila",
  phone: "+63 917 555 0142",
  tel: "+639175550142",
  email: "hello@urbancruze.ph",
  hours: "Daily, 8:00 AM to 8:00 PM",
};

const peso = (n: number): string => "PHP " + n.toLocaleString("en-US");

// ===== HOOKS =====
// Smooth-scrolls to a section by id without touching global html styles.
function goTo(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
const jump = (id: string) => (e: MouseEvent<HTMLElement>) => {
  e.preventDefault();
  goTo(id);
};

// ===== ICONS =====
type IconName =
  | "helmet" | "key" | "fuel" | "license" | "calendar" | "pin" | "wrench" | "shield" | "phone" | "mail"
  | "clock" | "check" | "arrow" | "star" | "plus" | "menu" | "close" | "facebook" | "instagram";

const ICONS: Record<IconName, ReactNode> = {
  helmet: (<><path d="M3 15a9 9 0 0 1 18 0v2a2 2 0 0 1-2 2H8a5 5 0 0 1-5-5z" /><path d="M11 10h10" /></>),
  key: (<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></>),
  fuel: (<><path d="M4 20V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15" /><path d="M3 20h12M6 8h6M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3" /></>),
  license: (<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.5-1.5 1.5-2 3-2s2.5.5 3 2M14 10h4M14 13h3" /></>),
  calendar: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  pin: (<><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  wrench: (<path d="M21 7.5a5 5 0 0 1-6.7 4.7L7 19.5a2 2 0 0 1-2.8-2.8l7.3-7.3A5 5 0 0 1 16.5 3l-3 3 .5 3 3 .5 3-3z" />),
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>),
  phone: (<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  check: (<path d="M4 12.5l5 5L20 6.5" />),
  arrow: (<path d="M4 12h15M13 6l6 6-6 6" />),
  star: (<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" />),
  plus: (<path d="M12 5v14M5 12h14" />),
  menu: (<path d="M4 7h16M4 12h16M4 17h10" />),
  close: (<path d="M5 5l14 14M19 5L5 19" />),
  facebook: (<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z" />),
  instagram: (<><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /><path d="M16.8 7.2h.01" /></>),
};

function Icon({ name, size = 24, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return (
    <svg className="mr-icon" width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor"
      strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

// ===== SMALL HELPERS =====
// Fades and slides children in once they enter the viewport.
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`mr-rv ${seen ? "mr-in" : ""} ${className}`} style={{ "--mr-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

// Counts up to a number once visible.
function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = () => {
      const start = performance.now();
      const dur = reduce ? 1 : 1400;
      const tick = (t: number) => {
        const p = Math.min((t - start) / dur, 1);
        setVal(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        run();
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

// The single section header pattern: numbered eyebrow, display headline, intro line.
function SectionHeader({ num, eyebrow, title, intro, id }: { num: string; eyebrow: string; title: ReactNode; intro: string; id: string }) {
  return (
    <header className="mr-sh">
      <p className="mr-eyebrow"><span className="mr-bars" aria-hidden="true"><i /><i /><i /></span>{num} / {eyebrow}</p>
      <h2 className="mr-h2" id={id}>{title}</h2>
      <p className="mr-intro">{intro}</p>
    </header>
  );
}

// Photo with the one shared tint, angled corner and aspect-ratio rule.
function Photo({ img, alt, ratio, w, h, eager = false }: { img: Img; alt: string; ratio?: string; w: number; h: number; eager?: boolean }) {
  const style = ratio ? ({ "--mr-ar": ratio } as CSSProperties) : undefined;
  return (
    <div className="mr-photo" style={style}>
      <img src={img.url} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
    </div>
  );
}

// Tapered gold speed lines echoing the logo.
function SpeedLines() {
  return (
    <svg className="mr-speed" viewBox="0 0 600 120" fill="currentColor" aria-hidden="true" focusable="false">
      <polygon points="0,10 600,16 0,22" />
      <polygon points="40,38 600,44 40,50" />
      <polygon points="0,66 520,72 0,78" />
      <polygon points="90,94 480,99 90,104" />
    </svg>
  );
}

// ===== SECTION COMPONENTS =====
// First-visit loader: the logo pulses while the page settles, then fades out.
function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    let timer = 0;
    // Skip only inside the index page's preview iframes; every real page load gets the full hold.
    let inPreview = false;
    try { inPreview = window.self !== window.top && window.top?.location.pathname === "/"; } catch { inPreview = false; }
    if (inPreview || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDone(true); return; }
    const started = performance.now();
    const finish = () => {
      timer = window.setTimeout(() => setDone(true), Math.max(0, 1000 - (performance.now() - started)));
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("load", finish); };
  }, []);
  return (
    <div className="mr-loader" data-done={done ? "1" : "0"} role="status" aria-label="Loading Urban Cruze Motorcycle Rentals" aria-hidden={done}>
      <div className="mr-loader-logo"><img src={LOGO.url} alt="Urban Cruze Motorcycle Rentals logo" width={180} height={180} decoding="async" /></div>
      <div className="mr-loader-bar"><i /></div>
      <p>Ride the city</p>
    </div>
  );
}
// Sticky navigation. Compacts on scroll, slide-out menu on small screens.
function Nav() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const go = (id: string) => (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => goTo(id), 60);
  };
  return (
    <header className={`mr-nav ${compact ? "is-compact" : ""}`}>
      <div className="mr-container mr-nav-in">
        <a className="mr-logo" href="#mr-home" onClick={go("mr-home")} aria-label="Urban Cruze Motorcycle Rentals, home">
          <img src={LOGO.url} alt="Urban Cruze Motorcycle Rentals logo" width={56} height={56} decoding="async" />
        </a>
        <nav aria-label="Main">
          <ul className="mr-nav-links">
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="mr-btn mr-btn-primary mr-nav-cta" href="#mr-contact" onClick={go("mr-contact")}>Contact Us</a>
        <button type="button" className="mr-burger" aria-label="Open menu" aria-expanded={open} aria-controls="mr-drawer" onClick={() => setOpen(true)}>
          <Icon name="menu" />
        </button>
      </div>
      <div id="mr-drawer" className={`mr-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mr-drawer-bg" onClick={() => setOpen(false)} />
        <div className="mr-drawer-panel" role="dialog" aria-label="Menu">
          <div className="mr-drawer-top">
            <button type="button" className="mr-burger" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="close" /></button>
          </div>
          {NAV.map((n) => (
            <a key={n.id} className="mr-dl" href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>
          ))}
          <a className="mr-btn mr-btn-primary" href="#mr-contact" onClick={go("mr-contact")}>Contact Us</a>
        </div>
      </div>
    </header>
  );
}

// Hero: oversized headline overlapping an angled photo, with a parallax image and trust facts.
function Hero() {
  const parRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = parRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mr-par", `${Math.min(window.scrollY, 700) * 0.1}px`);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  const facts: { icon: IconName; text: string }[] = [
    { icon: "helmet", text: "Helmet included with every rental" },
    { icon: "shield", text: "No hidden fees, ever" },
    { icon: "clock", text: "Pickup from 8 AM daily" },
    { icon: "key", text: "Daily rates from PHP 500" },
  ];
  return (
    <section className="mr-hero" id="mr-home" aria-labelledby="mr-hero-title">
      <SpeedLines />
      <div className="mr-container">
        <div className="mr-stage">
          <h1 className="mr-display" id="mr-hero-title">
            <span>Rent the bike.</span>
            <span className="mr-gold">Ride the city.</span>
          </h1>
          <div className="mr-hero-photo" ref={parRef}>
            <Photo img={SITE_IMAGES.hero} alt="Rental scooter parked on an empty winding road, ready for a day trip" ratio="4 / 3" w={1600} h={1200} eager />
            <span className="mr-tag">PHP 500<small>/ DAY</small></span>
          </div>
          <div className="mr-hero-copy">
            <p className="mr-lead">Motorcycle rentals in Las Piñas. Pick up a clean, fueled bike with a helmet, ride it by the day, week or month, and bring it back when you are done.</p>
            <div className="mr-cta-row">
              <a className="mr-btn mr-btn-primary" href="#mr-bikes" onClick={jump("mr-bikes")}>View Our Motorcycles <Icon name="arrow" size={20} /></a>
              <a className="mr-btn mr-btn-secondary" href="#mr-rates" onClick={jump("mr-rates")}>Rates &amp; Requirements</a>
            </div>
          </div>
        </div>
        <ul className="mr-trust">
          {facts.map((f) => (
            <li key={f.text}><Icon name={f.icon} />{f.text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Fleet strip with category filters, hover lift, and an expandable details panel.
function Bikes() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [open, setOpen] = useState<string | null>(null);
  const list = filter === "all" ? BIKES : BIKES.filter((b) => b.category === filter);
  return (
    <section className="mr-section mr-light" id="mr-bikes" aria-labelledby="mr-bikes-title">
      <div className="mr-container">
        <SectionHeader id="mr-bikes-title" num="01" eyebrow="The fleet" title={<>Pick a bike.<br />See the day rate.</>}
          intro="Every motorcycle below is serviced, fueled and ready at the shop. Rates are per day, helmet included." />
        <div className="mr-filters" role="group" aria-label="Filter motorcycles by category">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className="mr-chip" aria-pressed={filter === f.key} onClick={() => { setFilter(f.key); setOpen(null); }}>
              <span>{f.label}</span>
            </button>
          ))}
        </div>
        <ul className="mr-strip" aria-label="Motorcycles available to rent">
          {list.map((b) => {
            const isOpen = open === b.id;
            return (
              <li key={b.id} className="mr-bike">
                <div className="mr-bike-img">
                  <Photo img={b.img} alt={`${b.name}, a ${b.category} available for rent`} ratio="4 / 3" w={1000} h={750} />
                  <span className="mr-tag">{peso(b.rate)}<small>/ DAY</small></span>
                </div>
                <div className="mr-bike-body">
                  <p className="mr-cat">{b.category}</p>
                  <h3 className="mr-h3">{b.name}</h3>
                  <dl className="mr-specs">
                    <div><dt>Engine</dt><dd>{b.cc} cc</dd></div>
                    <div><dt>Gearbox</dt><dd>{b.transmission}</dd></div>
                    <div><dt>Fuel</dt><dd>{b.fuel}</dd></div>
                  </dl>
                  <p className="mr-bike-desc">{b.blurb}</p>
                  <div className="mr-bike-actions">
                    <button type="button" className="mr-btn mr-btn-secondary" aria-expanded={isOpen} aria-controls={`mr-more-${b.id}`} onClick={() => setOpen(isOpen ? null : b.id)}>
                      {isOpen ? "Hide Details" : "View Details"}
                    </button>
                    <a className="mr-btn mr-btn-primary" href="#mr-contact" onClick={jump("mr-contact")}>Ask About This Bike</a>
                  </div>
                  <div id={`mr-more-${b.id}`} className={`mr-more ${isOpen ? "is-open" : ""}`}>
                    <div>
                      <ul>
                        {b.details.map((d) => (
                          <li key={d}><Icon name="check" size={18} />{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// Rates: receipt-style rate card plus inclusions checklist and policies.
function Rates() {
  return (
    <section className="mr-section mr-dark" id="mr-rates" aria-labelledby="mr-rates-title">
      <div className="mr-container">
        <SectionHeader id="mr-rates-title" num="02" eyebrow="Rates" title={<>Rates you can<br />read at a glance.</>}
          intro="Weekly rentals take 10% off the daily rate. Monthly rentals take 25% off. Prices are in Philippine pesos." />
        <div className="mr-grid">
          <div className="mr-c7">
            <Reveal>
              <div className="mr-receipt mr-light">
                <div className="mr-receipt-head">
                  <span className="mr-h3">Rate card</span>
                  <span className="mr-small">Urban Cruze / Las Piñas</span>
                </div>
                <div className="mr-table-wrap">
                  <table className="mr-rates">
                    <caption className="mr-small">Rental fee per bike class, entry bike shown</caption>
                    <thead>
                      <tr><th scope="col">Class</th><th scope="col">Day</th><th scope="col">Week −10%</th><th scope="col">Month −25%</th></tr>
                    </thead>
                    <tbody>
                      {RATE_ROWS.map((r) => (
                        <tr key={r.cls}>
                          <td><span className="mr-cls">{r.cls}</span><span className="mr-mod">{r.models}</span></td>
                          <td>{peso(r.day)}</td>
                          <td>{peso(Math.round(r.day * 7 * 0.9))}</td>
                          <td>{peso(Math.round(r.day * 30 * 0.75))}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mr-note">Rates shown are for the entry bike in each class. Higher-spec models such as the NMAX 155 and Z650 carry their day rate on the bike tag; the same weekly and monthly discounts apply.</p>
                <div className="mr-addons">
                  <h3 className="mr-h3">Optional add-ons</h3>
                  <ul>
                    {ADDONS.map((a) => (
                      <li key={a.name}><span>{a.name}</span><b>{a.price}</b></li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="mr-c5">
            <Reveal delay={120}>
              <h3 className="mr-h3 mr-incl-title">What’s included</h3>
              <ul className="mr-incl">
                {INCLUDED.map((i) => (
                  <li key={i}><Icon name="check" />{i}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
        <div className="mr-policies">
          <div className="mr-policy">
            <h3 className="mr-h3"><Icon name="fuel" size={24} /> Fuel policy</h3>
            <p className="mr-mute">Bikes go out at the fuel level we photograph together. Return it at the same level, or we refuel and charge pump price plus PHP 100.</p>
          </div>
          <div className="mr-policy">
            <h3 className="mr-h3"><Icon name="clock" size={24} /> Late returns</h3>
            <p className="mr-mute">One-hour grace period. After that, PHP 100 per hour, capped at one full day’s rate. Message us early to extend.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Requirements: printable-style checklist ticket.
function Requirements() {
  return (
    <section className="mr-section mr-light" id="mr-requirements" aria-labelledby="mr-req-title">
      <div className="mr-container">
        <SectionHeader id="mr-req-title" num="03" eyebrow="Requirements" title={<>Bring these.<br />Leave with keys.</>}
          intro="Six things to have in hand at pickup. Originals only; photos and screenshots are not accepted." />
        <Reveal>
          <div className="mr-ticket">
            <div className="mr-ticket-head"><span>Rental requirements</span><span>Valid at pickup</span></div>
            <ol className="mr-reqs">
              {REQUIREMENTS.map((r) => (
                <li key={r.t}><h3 className="mr-h3">{r.t}</h3><p>{r.d}</p></li>
              ))}
            </ol>
            <div className="mr-ticket-foot"><Icon name="license" /> Not sure your license qualifies? Send us a photo through the inquiry form and we will tell you before you come in.</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Why choose us: header and numbered list beside a tall image (header first on mobile).
function WhyUs() {
  return (
    <section className="mr-section mr-dark" aria-labelledby="mr-why-title" id="mr-why">
      <div className="mr-container">
        <div className="mr-grid">
          <div className="mr-c5 mr-why-img">
            <Reveal>
              <Photo img={SITE_IMAGES.whyUs} alt="A rental motorcycle parked on a quiet green road" ratio="4 / 5" w={1200} h={1500} />
            </Reveal>
          </div>
          <div className="mr-c7">
            <SectionHeader id="mr-why-title" num="04" eyebrow="Why Urban Cruze" title={<>Simple rentals,<br />done properly.</>}
              intro="We are a small shop, so every bike gets looked at and every message gets answered by someone who knows the fleet." />
            <ol className="mr-why-list">
              {WHY.map((w, i) => (
                <li key={w.t}>
                  <span className="mr-why-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="mr-h3"><Icon name={w.icon} size={24} />{w.t}</h3>
                    <p>{w.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

// How it works: four numbered cards, stacked on mobile and four across on desktop.
function HowItWorks() {
  return (
    <section className="mr-section mr-light" id="mr-how" aria-labelledby="mr-how-title">
      <div className="mr-container">
        <SectionHeader id="mr-how-title" num="05" eyebrow="How it works" title={<>Four steps from<br />inquiry to keys.</>}
          intro="No app and no account. You talk to the shop, we confirm the details, and the bike is waiting when you arrive." />
        <ol className="mr-steps">
          {STEPS.map((s, i) => (
            <li key={s.t} className="mr-step">
              <div className="mr-step-head">
                <span className="mr-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="mr-step-bar" aria-hidden="true" />
              </div>
              <h3 className="mr-h3">{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// About: brand story, mission, photo and animated stats.
function About() {
  return (
    <section className="mr-section mr-dark" id="mr-about" aria-labelledby="mr-about-title">
      <div className="mr-container">
        <div className="mr-grid">
          <div className="mr-c6">
            <SectionHeader id="mr-about-title" num="06" eyebrow="About us" title={<>Started with<br />two scooters.</>}
              intro="Urban Cruze began in a corner of a garage in Las Piñas." />
            <div className="mr-story">
              <p>Friends visiting from abroad kept borrowing our scooters. One of them offered to pay, and that was the first rental. Six years later we still run it the same way: honest rates, clean bikes, plain terms.</p>
              <p>We know the roads between Alabang, Tagaytay and the Cavite coast because we ride them ourselves, and we tell renters which ones to take.</p>
            </div>
            <div className="mr-pledge">
              <h3 className="mr-h3">Our commitment</h3>
              <p className="mr-mute">Every bike is checked before it goes out: brakes, tires, lights, chain or belt, and fluids. If it is not safe, it does not leave the shop.</p>
            </div>
          </div>
          <div className="mr-c6 mr-about-img">
            <Reveal>
              <Photo img={SITE_IMAGES.about} alt="Motorcycles lined up in front of the rental shop" ratio="3 / 2" w={1400} h={933} />
            </Reveal>
            <ul className="mr-stats">
              {STATS.map((s) => (
                <li key={s.label}><b><Counter to={s.to} decimals={s.dec} suffix={s.suffix} /></b><span>{s.label}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// Testimonials: varied card widths, equal heights per row.
function Testimonials() {
  const spans = ["mr-c7", "mr-c5", "mr-c5", "mr-c7"];
  return (
    <section className="mr-section mr-light" id="mr-reviews" aria-labelledby="mr-rev-title">
      <div className="mr-container">
        <SectionHeader id="mr-rev-title" num="07" eyebrow="Renter reviews" title={<>What renters<br />say after the ride.</>}
          intro="Tourists, commuters and weekend riders. Each review lists the bike and how long they kept it." />
        <div className="mr-grid mr-stretch">
          {REVIEWS.map((r, i) => (
            <div key={r.name} className={spans[i]}>
              <Reveal delay={i * 80} className="mr-fill">
                <figure className={`mr-quote ${r.big ? "mr-big" : ""}`}>
                  <div className="mr-stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
                    {[0, 1, 2, 3, 4].map((n) => (<Icon key={n} name="star" size={20} filled={n < r.stars} />))}
                  </div>
                  <blockquote>{r.text}</blockquote>
                  <figcaption className="mr-who">
                    <span className="mr-mono" aria-hidden="true">{r.name.charAt(0)}</span>
                    <span><b>{r.name}</b><span className="mr-small">{r.bike} · {r.length}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ: accessible accordion.
function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mr-section mr-dark" id="mr-faq" aria-labelledby="mr-faq-title">
      <div className="mr-container">
        <div className="mr-grid">
          <div className="mr-c5">
            <SectionHeader id="mr-faq-title" num="08" eyebrow="Questions" title={<>Before you<br />ask.</>}
              intro="The questions renters send us most. If yours is not here, call or use the inquiry form." />
            <a className="mr-link" href="#mr-contact" onClick={jump("mr-contact")}>Send an Inquiry <Icon name="arrow" size={20} /></a>
          </div>
          <div className="mr-c7">
            <ul className="mr-faq">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q}>
                    <h3>
                      <button type="button" className="mr-faq-q" id={`mr-faq-btn-${i}`} aria-expanded={isOpen} aria-controls={`mr-faq-panel-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                        <span>{f.q}</span><Icon name="plus" />
                      </button>
                    </h3>
                    <div id={`mr-faq-panel-${i}`} role="region" aria-labelledby={`mr-faq-btn-${i}`} className={`mr-faq-a ${isOpen ? "is-open" : ""}`}>
                      <div><p>{f.a}</p></div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// Minimal Leaflet typings so the CDN script can be used without `any`.
interface LMap { setView(c: [number, number], z: number): LMap; remove(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(html: string): LMarker; openPopup(): LMarker }
interface LTile { addTo(m: LMap): LTile }
interface LeafletLib {
  map(el: HTMLElement, opts: { scrollWheelZoom: boolean }): LMap;
  tileLayer(url: string, opts: { maxZoom: number; attribution: string }): LTile;
  marker(ll: [number, number], opts: { icon: unknown }): LMarker;
  divIcon(opts: { className: string; html: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
}
type LeafletWindow = Window & { L?: LeafletLib };

const PIN_SVG =
  '<svg width="40" height="52" viewBox="0 0 40 52"><path d="M20 50C20 50 4 32 4 19a16 16 0 0 1 32 0c0 13-16 31-16 31z" fill="#C9341A" stroke="#F4EAC9" stroke-width="3"/><circle cx="20" cy="19" r="6" fill="#F4EAC9"/></svg>';

// Leaflet map loaded from the CDN inside an effect (no SSR access to window/document).
function ShopMap() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cancelled = false;
    let map: LMap | null = null;
    const base = "https://unpkg.com/leaflet@1.9.4/dist/";
    const init = () => {
      const L = (window as LeafletWindow).L;
      const el = ref.current;
      if (cancelled || !L || !el || map) return;
      map = L.map(el, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
      const icon = L.divIcon({ className: "mr-pin", html: PIN_SVG, iconSize: [40, 52], iconAnchor: [20, 50], popupAnchor: [0, -46] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup(`<strong>${SHOP.name}</strong><br/>${SHOP.address}`);
    };
    if (!document.getElementById("mr-leaflet-css")) {
      const link = document.createElement("link");
      link.id = "mr-leaflet-css";
      link.rel = "stylesheet";
      link.href = base + "leaflet.css";
      document.head.appendChild(link);
    }
    let script = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if ((window as LeafletWindow).L) {
      init();
    } else {
      if (!script) {
        script = document.createElement("script");
        script.id = "mr-leaflet-js";
        script.src = base + "leaflet.js";
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", init);
    }
    return () => {
      cancelled = true;
      if (script) script.removeEventListener("load", init);
      if (map) {
        map.remove();
        map = null;
      }
    };
  }, []);
  return <div className="mr-map" ref={ref} role="region" aria-label={`Map showing ${SHOP.name} at ${SHOP.address}`} />;
}

// Contact: details and UI-only inquiry form, then pickup photo beside the map.
function Contact() {
  return (
    <section className="mr-section mr-light" id="mr-contact" aria-labelledby="mr-contact-title">
      <div className="mr-container">
        <div className="mr-grid">
          <div className="mr-c5">
            <SectionHeader id="mr-contact-title" num="09" eyebrow="Contact & pickup" title={<>Talk to<br />the shop.</>}
              intro="Tell us the bike and your dates. We reply with the final rate, deposit and pickup time." />
            <ul className="mr-info">
              <li><Icon name="pin" /><span><b>Pickup address</b>{SHOP.address}</span></li>
              <li><Icon name="phone" /><span><b>Phone</b><a href={`tel:${SHOP.tel}`}>{SHOP.phone}</a></span></li>
              <li><Icon name="mail" /><span><b>Email</b><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></span></li>
              <li><Icon name="clock" /><span><b>Opening hours</b>{SHOP.hours}</span></li>
            </ul>
            <div className="mr-social mr-social-row">
              <a href="#mr-contact" aria-label="Urban Cruze on Facebook"><Icon name="facebook" /></a>
              <a href="#mr-contact" aria-label="Urban Cruze on Instagram"><Icon name="instagram" /></a>
            </div>
          </div>
          <div className="mr-c7">
            <form className="mr-form" noValidate aria-label="Inquiry form">
              <div className="mr-two">
                <div className="mr-field"><label htmlFor="mr-name">Full name</label><input id="mr-name" name="name" type="text" autoComplete="name" placeholder="Juan Dela Cruz" /></div>
                <div className="mr-field"><label htmlFor="mr-email">Email</label><input id="mr-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" /></div>
              </div>
              <div className="mr-two">
                <div className="mr-field"><label htmlFor="mr-phone">Phone number</label><input id="mr-phone" name="phone" type="tel" autoComplete="tel" placeholder="+63 9XX XXX XXXX" /></div>
                <div className="mr-field">
                  <label htmlFor="mr-bike">Motorcycle of interest</label>
                  <select id="mr-bike" name="bike" defaultValue="">
                    <option value="" disabled>Choose a motorcycle</option>
                    {BIKES.map((b) => (<option key={b.id} value={b.id}>{b.name}</option>))}
                    <option value="unsure">Not sure yet</option>
                  </select>
                </div>
              </div>
              <div className="mr-field"><label htmlFor="mr-period">Rental period</label><input id="mr-period" name="period" type="text" placeholder="3 days, starting Dec 12" /></div>
              <div className="mr-field"><label htmlFor="mr-msg">Message or question</label><textarea id="mr-msg" name="message" placeholder="Pickup time, license type, add-ons, anything else we should know." /></div>
              <div><button type="button" className="mr-btn mr-btn-primary">Send Inquiry <Icon name="arrow" size={20} /></button></div>
            </form>
          </div>
        </div>
        <div className="mr-grid mr-media-row">
          <div className="mr-c5">
            <Photo img={SITE_IMAGES.contact} alt="Scooters parked on the street outside the pickup point" w={1200} h={675} />
          </div>
          <div className="mr-c7"><ShopMap /></div>
        </div>
      </div>
    </section>
  );
}

// Standard footer: logo, links, contact info, social icons, copyright.
function Footer() {
  return (
    <footer className="mr-footer">
      <div className="mr-container">
        <div className="mr-foot-grid">
          <div className="mr-foot-logo">
            <img src={LOGO.url} alt="Urban Cruze Motorcycle Rentals logo" width={72} height={72} loading="lazy" decoding="async" />
            <p className="mr-mute">Motorcycle rentals in Las Piñas, Metro Manila. Daily, weekly and monthly.</p>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {NAV.map((n) => (<li key={n.id}><a href={`#${n.id}`} onClick={jump(n.id)}>{n.label}</a></li>))}
            </ul>
          </nav>
          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={`tel:${SHOP.tel}`}>{SHOP.phone}</a></li>
              <li><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></li>
              <li>{SHOP.hours}</li>
              <li>{SHOP.address}</li>
            </ul>
          </div>
          <div>
            <h3>Follow</h3>
            <div className="mr-social">
              <a href="#mr-contact" aria-label="Urban Cruze on Facebook"><Icon name="facebook" /></a>
              <a href="#mr-contact" aria-label="Urban Cruze on Instagram"><Icon name="instagram" /></a>
            </div>
          </div>
        </div>
        <div className="mr-copy">
          <span>© 2026 Urban Cruze Motorcycle Rentals. All rights reserved.</span>
          <span>Helmet included. Ride safe.</span>
        </div>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  // Favicon from LOGO.url, injected because layout.tsx is not editable.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = LOGO.url;
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, []);
  return (
    <div className={`mr-root mr-dark ${displayFont.variable} ${bodyFont.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Bikes />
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