"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF - EJ Moto Rental
Mark: a plum speed-streak (three slanted stripes) shooting past a coral comet, a rider icon in a ring, over a round green-and-blue globe with soft clouds.
Colors (sampled from the logo):
  Plum   #5B2A59  surfaces / dark bands / headlines
  Coral  #C93B45  actions (buttons, rate tags). Logo coral is #EE5A5F, darkened one step for AA text contrast
  Sky    #8CCBEA  highlights, image tint, map tint
  Paper  #FBF7FA  page background (plum-tinted neutral)
  Ink    #2A1330  text. Muted #6B5870. Line #E3D6E2
Personality: speedy, friendly, local. Style: sporty-casual, slanted, rounded corners.
Fonts: Bricolage Grotesque (display, matches the logo's rounded-but-fast feel), DM Sans (body).
Avoid: purple/blue gradients, neon, glass, dealership/racing/stunt imagery, centered-everything layouts, emoji icons.
*/

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--mr-font-display", display: "swap", fallback: ["Arial Black", "Helvetica Neue", "sans-serif"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--mr-font-body", display: "swap", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO = {
  label: "Brand logo (loading screen, navbar, footer, favicon)",
  url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/475046990_651686940618624_5457035496914830586_n.jpg?stp=dst-jpg_tt6&cstp=mx1260x1260&ctp=s1260x1260&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHs-TkZQJdzXHehdqNB_voc7q4nlxQ-cvXurieXFD5y9dApad-QbfWwpJY00Zg-Nci2rah5lokhUkAQshpsS05D&_nc_ohc=qwEfgUAH8zMQ7kNvwGZ3LNc&_nc_oc=Adqs6GMbDgTgiE-qyM7UH1YU0V_4287Yck2dDeDaewIKYENsGA8lne7d9y2dtOw2tj0&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=cqYBFeHYuxOVx39gTX83iQ&_nc_ss=7b3a8&oh=00_AQXWlWbEiwxntXYP9ktPBwthl6vEMDxLJ0YEx1xPz8A74g&oe=6B16C860",
};

// ===== SITE IMAGES =====
// Motorcycle photos on white backgrounds are blended into the tinted frame by the shared image treatment.
const SITE_IMAGES = {
  hero: { label: "HERO - main image at top of the page (uses the brand logo)", url: LOGO.url },
  about: { label: "ABOUT US - fleet of scooters lined up on the street (swap for a real shop photo)", url: "https://images.pexels.com/photos/19128868/pexels-photo-19128868.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  whyUs: { label: "WHY CHOOSE US - mechanic servicing a scooter in the shop", url: "https://images.pexels.com/photos/12741656/pexels-photo-12741656.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  contact: { label: "CONTACT - scooter rental shop front with parked bikes (swap for a real shop photo)", url: "https://images.pexels.com/photos/32204323/pexels-photo-32204323.jpeg?auto=compress&cs=tinysrgb&w=1200" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  "beat-110": { label: "MOTORCYCLE - Honda Beat 110 (scooter)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "click-125": { label: "MOTORCYCLE - Honda Click 125 (scooter)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "sniper-155": { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "raider-150": { label: "MOTORCYCLE - Suzuki Raider 150 (underbone)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "cb650r": { label: "MOTORCYCLE - Honda CB650R (big bike)", url: "https://i.pinimg.com/736x/0c/e2/12/0ce2124a975352f52d3c4e5274d057be.jpg" },
  "versys-650": { label: "MOTORCYCLE - Kawasaki Versys 650 (big bike)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in the Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "EJ Moto Rental pickup shop",
};

// ===== CSS =====
const CSS = `
.mr-root{
  --mr-plum:#5B2A59;--mr-plum-deep:#35173A;--mr-coral:#C93B45;--mr-coral-bright:#EE5A5F;--mr-sky:#8CCBEA;--mr-sky-soft:#E4F3FA;
  --mr-paper:#FBF7FA;--mr-ink:#2A1330;--mr-muted:#6B5870;--mr-line:#E3D6E2;--mr-white:#fff;
  --mr-s1:4px;--mr-s2:8px;--mr-s3:16px;--mr-s4:24px;--mr-s5:32px;--mr-s6:48px;--mr-s7:64px;--mr-s8:96px;
  --mr-t12:.75rem;--mr-t14:.875rem;--mr-t16:1rem;--mr-t20:1.25rem;--mr-t28:1.75rem;--mr-t40:clamp(2rem,6vw,2.5rem);--mr-t64:clamp(2.5rem,9vw,4rem);--mr-t96:clamp(3rem,13vw,6rem);
  --mr-max:1200px;--mr-gutter:20px;--mr-section:var(--mr-s7);
  --mr-r-sm:6px;--mr-r-md:14px;--mr-r-lg:26px;
  --mr-shadow-1:0 2px 8px rgba(53,23,58,.10);--mr-shadow-2:0 18px 40px -12px rgba(53,23,58,.30);
  --mr-ease:cubic-bezier(.22,.8,.3,1);--mr-dur:260ms;
  --mr-stripes:repeating-linear-gradient(115deg,var(--mr-plum) 0 6px,transparent 6px 14px);
  --mr-slant:polygon(0 0,100% 0,100% calc(100% - 28px),0 100%);
  font-family:var(--mr-font-body),"Helvetica Neue",Arial,sans-serif;font-size:var(--mr-t16);line-height:1.6;color:var(--mr-ink);background:var(--mr-paper);
  overflow-x:clip;position:relative;
}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box;margin:0;padding:0}
.mr-root img{display:block;max-width:100%}
.mr-root a{color:inherit;text-decoration:none}
.mr-root ul,.mr-root ol{list-style:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-root :focus-visible{outline:3px solid var(--mr-coral);outline-offset:3px;border-radius:var(--mr-r-sm)}
.mr-root h1,.mr-root h2,.mr-root h3{font-family:var(--mr-font-display),"Arial Black",sans-serif;font-weight:800;letter-spacing:-.03em;line-height:1.02}
@media(min-width:900px){.mr-root{--mr-gutter:40px;--mr-section:var(--mr-s8)}}

/* layout */
.mr-wrap{max-width:var(--mr-max);margin-inline:auto;padding-inline:var(--mr-gutter)}
.mr-section{padding-block:var(--mr-section);position:relative}
.mr-grid{display:grid;gap:var(--mr-s5);grid-template-columns:1fr}
@media(min-width:900px){.mr-grid{grid-template-columns:repeat(12,1fr);gap:var(--mr-s4)}}
.mr-band{background:var(--mr-plum);color:var(--mr-white);clip-path:var(--mr-slant);padding-bottom:calc(var(--mr-section) + 28px)}
.mr-band-top{background:var(--mr-plum);color:var(--mr-white);clip-path:polygon(0 28px,100% 0,100% 100%,0 100%);padding-top:calc(var(--mr-section) + 28px)}
.mr-stripes{height:14px;background:var(--mr-stripes);opacity:.9;border-radius:2px}
.mr-band .mr-stripes,.mr-band-top .mr-stripes{--mr-stripes:repeating-linear-gradient(115deg,var(--mr-sky) 0 6px,transparent 6px 14px)}

/* section header */
.mr-head{max-width:640px;margin-bottom:var(--mr-s6)}
.mr-eyebrow{display:inline-flex;align-items:center;gap:var(--mr-s2);font-size:var(--mr-t14);font-weight:700;color:var(--mr-coral);margin-bottom:var(--mr-s3)}
.mr-eyebrow b{font-family:var(--mr-font-display);background:var(--mr-coral);color:var(--mr-white);padding:2px var(--mr-s2);border-radius:var(--mr-r-sm);transform:skewX(-12deg);display:inline-block}
.mr-band .mr-eyebrow,.mr-band-top .mr-eyebrow{color:var(--mr-sky)}
.mr-band .mr-eyebrow b,.mr-band-top .mr-eyebrow b{background:var(--mr-sky);color:var(--mr-plum-deep)}
.mr-h2{font-size:var(--mr-t40);color:var(--mr-plum);margin-bottom:var(--mr-s3)}
.mr-band .mr-h2,.mr-band-top .mr-h2{color:var(--mr-white)}
.mr-intro{font-size:var(--mr-t20);line-height:1.5;color:var(--mr-muted)}
.mr-band .mr-intro,.mr-band-top .mr-intro{color:#E9DCEA}

/* buttons */
.mr-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:var(--mr-s2);min-height:48px;padding:0 var(--mr-s5) 0 var(--mr-s4);border:2px solid transparent;border-radius:var(--mr-r-sm);font-weight:700;font-size:var(--mr-t16);cursor:pointer;overflow:hidden;transition:transform var(--mr-dur) var(--mr-ease),background var(--mr-dur) var(--mr-ease),color var(--mr-dur) var(--mr-ease)}
.mr-btn::after{content:"";position:absolute;right:10px;top:0;bottom:0;width:10px;background:repeating-linear-gradient(115deg,currentColor 0 3px,transparent 3px 7px);opacity:.45;transform:skewX(-20deg);transition:transform var(--mr-dur) var(--mr-ease),opacity var(--mr-dur) var(--mr-ease)}
.mr-btn:hover{transform:translateY(-2px)}
.mr-btn:hover::after{transform:skewX(-20deg) translateX(4px);opacity:.8}
.mr-btn.mr-btn-primary{background:var(--mr-coral);color:var(--mr-white)}
.mr-btn.mr-btn-primary:hover{background:#A92F39;color:var(--mr-white)}
.mr-btn-secondary{background:transparent;color:var(--mr-plum);border-color:var(--mr-plum)}
.mr-btn-secondary:hover{background:var(--mr-plum);color:var(--mr-white)}
.mr-band .mr-btn-secondary,.mr-band-top .mr-btn-secondary{color:var(--mr-white);border-color:var(--mr-white)}
.mr-band .mr-btn-secondary:hover{background:var(--mr-white);color:var(--mr-plum)}
.mr-link{display:inline-flex;align-items:center;min-height:44px;font-weight:700;color:var(--mr-plum);border-bottom:2px solid var(--mr-sky);transition:border-color var(--mr-dur) var(--mr-ease)}
.mr-link:hover{border-color:var(--mr-coral)}
.mr-btn-row{display:flex;flex-wrap:wrap;gap:var(--mr-s3)}
.mr-ico{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}

/* photo treatment: one tint, one corner, white backgrounds blend in */
.mr-photo{position:relative;background:var(--mr-sky-soft);border-radius:var(--mr-r-md) var(--mr-r-md) var(--mr-r-lg) var(--mr-r-md);overflow:hidden;isolation:isolate}
.mr-photo img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply;transition:transform 400ms var(--mr-ease)}
.mr-photo.is-cover img{object-fit:cover;mix-blend-mode:normal}
.mr-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(91,42,89,.10),transparent 60%);pointer-events:none}
.mr-photo::before{content:"";position:absolute;left:0;bottom:0;width:36%;height:8px;background:var(--mr-stripes);z-index:1;opacity:.8}
.mr-r-43{aspect-ratio:4/3}.mr-r-45{aspect-ratio:4/5}.mr-r-11{aspect-ratio:1/1}

/* loader */
.mr-loader{position:fixed;inset:0;z-index:9999;background:var(--mr-plum-deep);display:grid;place-items:center;transition:opacity 400ms var(--mr-ease),visibility 400ms}
.mr-loader.is-done{opacity:0;visibility:hidden;pointer-events:none}
.mr-loader-inner{display:grid;justify-items:center;gap:var(--mr-s4);width:min(280px,70vw);position:relative}
.mr-loader-logo{width:min(200px,50vw);aspect-ratio:1/1;border-radius:50%;object-fit:cover;border:4px solid var(--mr-sky);background:var(--mr-white);animation:mr-pop 600ms var(--mr-ease) both}
.mr-loader-road{position:relative;width:100%;height:10px;border-radius:5px;background:rgba(255,255,255,.14);overflow:hidden}
.mr-loader-road i{position:absolute;inset:0;width:40%;background:var(--mr-coral-bright);border-radius:5px;transform:skewX(-20deg);animation:mr-drive 1.1s var(--mr-ease) infinite}
.mr-loader-text{color:var(--mr-sky);font-size:var(--mr-t14);font-weight:700}
.mr-loader-streaks{position:absolute;inset:-40vmax;background:repeating-linear-gradient(115deg,transparent 0 60px,rgba(140,203,234,.07) 60px 64px);animation:mr-slide 6s linear infinite;pointer-events:none}
@keyframes mr-pop{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}
@keyframes mr-drive{from{left:-45%}to{left:110%}}
@keyframes mr-slide{to{transform:translateX(64px)}}

/* nav */
.mr-nav{position:fixed;top:0;left:0;right:0;z-index:100;background:var(--mr-paper);border-bottom:1px solid transparent;transition:box-shadow var(--mr-dur) var(--mr-ease),border-color var(--mr-dur) var(--mr-ease)}
.mr-nav.is-compact{box-shadow:var(--mr-shadow-1);border-color:var(--mr-line)}
.mr-nav-in{display:flex;align-items:center;justify-content:space-between;height:80px;transition:height var(--mr-dur) var(--mr-ease)}
.mr-nav.is-compact .mr-nav-in{height:60px}
.mr-logo{display:flex;align-items:center;gap:var(--mr-s2);font-family:var(--mr-font-display);font-weight:800;color:var(--mr-plum);letter-spacing:-.02em}
.mr-logo img{width:56px;height:56px;border-radius:50%;object-fit:cover;transition:width var(--mr-dur) var(--mr-ease),height var(--mr-dur) var(--mr-ease)}
.mr-nav.is-compact .mr-logo img{width:40px;height:40px}
.mr-menu{display:none;gap:var(--mr-s4);align-items:center}
.mr-menu a.mr-navlink{display:inline-flex;align-items:center;min-height:44px;font-weight:600;font-size:var(--mr-t14);position:relative}
.mr-menu a.mr-navlink::after{content:"";position:absolute;left:0;bottom:6px;height:3px;width:100%;background:var(--mr-coral);transform:scaleX(0) skewX(-20deg);transform-origin:left;transition:transform var(--mr-dur) var(--mr-ease)}
.mr-menu a.mr-navlink:hover::after{transform:scaleX(1) skewX(-20deg)}
.mr-burger{width:48px;height:48px;border:0;background:transparent;color:var(--mr-plum);cursor:pointer;display:grid;place-items:center}
.mr-drawer{position:fixed;inset:0 0 0 auto;width:min(86vw,340px);background:var(--mr-plum);color:var(--mr-white);z-index:200;padding:var(--mr-s4);display:flex;flex-direction:column;gap:var(--mr-s2);transform:translateX(105%);transition:transform 320ms var(--mr-ease);visibility:hidden}
.mr-drawer.is-open{transform:none;visibility:visible}
.mr-drawer a.mr-navlink{display:flex;align-items:center;min-height:52px;font-family:var(--mr-font-display);font-size:var(--mr-t28);font-weight:800;border-bottom:1px solid rgba(255,255,255,.18)}
.mr-drawer .mr-burger{align-self:flex-end;color:var(--mr-white)}
.mr-scrim{position:fixed;inset:0;background:rgba(42,19,48,.55);z-index:150;opacity:0;visibility:hidden;transition:opacity var(--mr-dur) var(--mr-ease)}
.mr-scrim.is-open{opacity:1;visibility:visible}
.mr-nav-cta{display:none}
@media(min-width:1024px){.mr-menu{display:flex}.mr-burger{display:none}.mr-nav-cta{display:inline-flex}}

/* hero */
.mr-hero{padding-top:calc(80px + var(--mr-s6));padding-bottom:var(--mr-s7);position:relative}
.mr-hero-copy{align-self:center;position:relative;z-index:2}
.mr-hero h1{font-size:var(--mr-t64);color:var(--mr-plum);margin-bottom:var(--mr-s4)}
.mr-hero h1 span{display:block;color:var(--mr-coral)}
.mr-hero p.mr-lead{font-size:var(--mr-t20);color:var(--mr-muted);max-width:460px;margin-bottom:var(--mr-s5)}
.mr-hero-art{position:relative;min-height:300px}
.mr-hero-art .mr-photo{border-radius:var(--mr-r-lg) var(--mr-r-md) var(--mr-r-md) var(--mr-r-lg);clip-path:polygon(12% 0,100% 0,100% 100%,0 100%);padding:clamp(20px,4vw,40px)}
.mr-hero-art .mr-photo img{will-change:transform}
.mr-tag-float{position:absolute;left:var(--mr-s3);bottom:var(--mr-s3);z-index:3;background:var(--mr-coral);color:var(--mr-white);padding:var(--mr-s2) var(--mr-s3);border-radius:var(--mr-r-sm);font-weight:700;font-size:var(--mr-t14);transform:skewX(-8deg);box-shadow:var(--mr-shadow-2)}
.mr-tag-float b{font-family:var(--mr-font-display);font-size:var(--mr-t28);display:block;line-height:1}
.mr-facts{display:grid;grid-template-columns:1fr 1fr;gap:var(--mr-s3);margin-top:var(--mr-s6);padding-top:var(--mr-s4);border-top:2px solid var(--mr-plum)}
.mr-fact{display:flex;gap:var(--mr-s2);align-items:flex-start;font-size:var(--mr-t14);font-weight:600;color:var(--mr-plum)}
.mr-fact .mr-ico{color:var(--mr-coral)}
@media(min-width:900px){.mr-hero-copy{grid-column:1/7}.mr-hero-art{grid-column:7/13;min-height:480px}.mr-facts{grid-template-columns:repeat(4,1fr)}.mr-hero-art .mr-photo{position:absolute;inset:0;left:-8%;aspect-ratio:auto}}

/* fleet */
.mr-filters{display:flex;gap:var(--mr-s2);flex-wrap:wrap;margin-bottom:var(--mr-s5)}
.mr-chip{min-height:44px;padding:0 var(--mr-s4);border:2px solid var(--mr-plum);background:transparent;color:var(--mr-plum);font-weight:700;border-radius:var(--mr-r-sm);cursor:pointer;transition:background var(--mr-dur) var(--mr-ease),color var(--mr-dur) var(--mr-ease)}
.mr-chip:hover{background:var(--mr-sky-soft)}
.mr-chip[aria-pressed="true"]{background:var(--mr-plum);color:var(--mr-white)}
.mr-strip{display:flex;gap:var(--mr-s4);overflow-x:auto;scroll-snap-type:x mandatory;padding:var(--mr-s2) var(--mr-gutter) var(--mr-s5);margin-inline:calc(var(--mr-gutter) * -1);scrollbar-width:thin;scrollbar-color:var(--mr-plum) var(--mr-line)}
.mr-bike{flex:0 0 min(84vw,340px);scroll-snap-align:start;background:var(--mr-white);border:1px solid var(--mr-line);border-radius:var(--mr-r-md);overflow:hidden;display:flex;flex-direction:column;transition:transform var(--mr-dur) var(--mr-ease),box-shadow var(--mr-dur) var(--mr-ease)}
.mr-bike:nth-child(even){margin-top:var(--mr-s5)}
.mr-bike:hover{transform:translateY(-6px);box-shadow:var(--mr-shadow-2)}
.mr-bike:hover .mr-photo img{transform:scale(1.06) translateX(6px)}
.mr-bike .mr-photo{border-radius:0;background:transparent}
.mr-bike .mr-photo img{mix-blend-mode:normal}
.mr-bike .mr-photo::after{display:none}
.mr-rate{position:absolute;top:var(--mr-s3);right:0;z-index:2;background:var(--mr-coral);color:var(--mr-white);padding:var(--mr-s1) var(--mr-s3) var(--mr-s1) var(--mr-s4);font-family:var(--mr-font-display);font-weight:800;clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}
.mr-rate small{font-family:var(--mr-font-body);font-weight:600;font-size:var(--mr-t12)}
.mr-bike-body{padding:var(--mr-s4);display:flex;flex-direction:column;gap:var(--mr-s3);flex:1}
.mr-bike h3{font-size:var(--mr-t28);color:var(--mr-plum)}
.mr-spec{display:flex;flex-wrap:wrap;gap:var(--mr-s2)}
.mr-spec li{display:flex;align-items:center;gap:var(--mr-s1);font-size:var(--mr-t12);font-weight:700;background:var(--mr-sky-soft);color:var(--mr-plum);padding:var(--mr-s1) var(--mr-s2);border-radius:var(--mr-r-sm)}
.mr-bike p{color:var(--mr-muted);font-size:var(--mr-t14)}
.mr-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-dur) var(--mr-ease)}
.mr-more.is-open{grid-template-rows:1fr}
.mr-more>div{overflow:hidden}
.mr-more ul{border-top:1px dashed var(--mr-line);padding-top:var(--mr-s3);display:grid;gap:var(--mr-s1);font-size:var(--mr-t14)}
.mr-more li{display:flex;justify-content:space-between;gap:var(--mr-s3)}
.mr-more li span:first-child{color:var(--mr-muted)}
.mr-bike-actions{display:flex;gap:var(--mr-s2);flex-wrap:nowrap}
.mr-bike-actions .mr-btn{flex:1 1 auto;min-width:0;min-height:44px;padding:0 clamp(8px,2.4vw,16px);font-size:clamp(11.5px,3.4vw,13px);white-space:nowrap}
.mr-bike-actions .mr-btn::after{display:none}
.mr-more-row{display:flex;justify-content:center;margin-top:var(--mr-s5)}
@media(min-width:700px){.mr-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mr-s4);overflow:visible;padding:0;margin-inline:0}.mr-bike{flex:none}.mr-bike:nth-child(even){margin-top:0}}
@media(min-width:1024px){.mr-strip{grid-template-columns:repeat(3,minmax(0,1fr))}}

/* rates */
.mr-receipt{background:var(--mr-white);color:var(--mr-ink);border-radius:var(--mr-r-md);padding:var(--mr-s5) var(--mr-s4);position:relative;box-shadow:var(--mr-shadow-2);clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),97% 100%,94% calc(100% - 10px),91% 100%,88% calc(100% - 10px),85% 100%,82% calc(100% - 10px),79% 100%,76% calc(100% - 10px),73% 100%,70% calc(100% - 10px),67% 100%,64% calc(100% - 10px),61% 100%,58% calc(100% - 10px),55% 100%,52% calc(100% - 10px),49% 100%,46% calc(100% - 10px),43% 100%,40% calc(100% - 10px),37% 100%,34% calc(100% - 10px),31% 100%,28% calc(100% - 10px),25% 100%,22% calc(100% - 10px),19% 100%,16% calc(100% - 10px),13% 100%,10% calc(100% - 10px),7% 100%,4% calc(100% - 10px),0 100%);padding-bottom:var(--mr-s6)}
.mr-receipt h3{font-size:var(--mr-t28);color:var(--mr-plum);margin-bottom:var(--mr-s1)}
.mr-receipt .mr-note{font-size:var(--mr-t14);color:var(--mr-muted);margin-bottom:var(--mr-s4)}
.mr-rate-table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.mr-rate-table th{text-align:left;font-size:var(--mr-t12);color:var(--mr-muted);font-weight:700;padding:var(--mr-s2) 0;border-bottom:2px solid var(--mr-plum)}
.mr-rate-table th:not(:first-child),.mr-rate-table td:not(:first-child){text-align:right}
.mr-rate-table td{padding:var(--mr-s3) 0;border-bottom:1px dashed var(--mr-line);font-weight:700}
.mr-rate-table td small{display:block;font-weight:400;color:var(--mr-muted);font-size:var(--mr-t12)}
.mr-save{color:var(--mr-coral);font-size:var(--mr-t12);font-weight:700;display:block}
.mr-side{display:grid;gap:var(--mr-s5)}
.mr-side h3{font-size:var(--mr-t20);margin-bottom:var(--mr-s3);color:var(--mr-sky)}
.mr-checks li{display:flex;gap:var(--mr-s2);padding:var(--mr-s2) 0;border-bottom:1px solid rgba(255,255,255,.16)}
.mr-checks .mr-ico{color:var(--mr-sky);width:20px;height:20px;margin-top:3px}
.mr-addons li{display:flex;justify-content:space-between;gap:var(--mr-s3);padding:var(--mr-s2) 0;border-bottom:1px dashed rgba(255,255,255,.3)}
.mr-addons li b{font-family:var(--mr-font-display)}
.mr-policy{font-size:var(--mr-t14);color:#E9DCEA;display:grid;gap:var(--mr-s2)}
@media(min-width:900px){.mr-receipt{grid-column:1/7}.mr-side{grid-column:8/13}}

/* requirements ticket */
.mr-ticket{display:grid;background:var(--mr-white);border:2px solid var(--mr-plum);border-radius:var(--mr-r-md);position:relative;overflow:hidden;box-shadow:var(--mr-shadow-1)}
.mr-ticket-side{background:var(--mr-plum);color:var(--mr-white);padding:var(--mr-s5) var(--mr-s4);display:grid;gap:var(--mr-s3);align-content:start}
.mr-ticket-side h3{font-size:var(--mr-t28)}
.mr-ticket-side p{color:#E9DCEA;font-size:var(--mr-t14)}
.mr-reqs{padding:var(--mr-s4);display:grid;gap:0;counter-reset:req}
.mr-reqs li{display:grid;grid-template-columns:40px 1fr;gap:var(--mr-s3);padding:var(--mr-s3) 0;border-bottom:1px dashed var(--mr-line);counter-increment:req}
.mr-reqs li:last-child{border-bottom:0}
.mr-reqs li::before{content:counter(req);width:36px;height:36px;display:grid;place-items:center;background:var(--mr-sky);color:var(--mr-plum-deep);font-family:var(--mr-font-display);font-weight:800;border-radius:var(--mr-r-sm);transform:skewX(-10deg)}
.mr-reqs h3{font-size:var(--mr-t20);color:var(--mr-plum);margin-bottom:var(--mr-s1);letter-spacing:-.01em}
.mr-reqs p{font-size:var(--mr-t14);color:var(--mr-muted)}
@media(min-width:900px){.mr-ticket{grid-template-columns:320px 1fr}.mr-reqs{grid-template-columns:1fr 1fr;column-gap:var(--mr-s6);padding:var(--mr-s5)}.mr-ticket-side{border-right:3px dashed var(--mr-paper)}}

/* why us */
.mr-why-left{display:grid;gap:var(--mr-s5);align-content:start}
.mr-why-stat{position:relative;overflow:hidden;background:var(--mr-plum);color:var(--mr-white);border-radius:var(--mr-r-md);padding:var(--mr-s5) var(--mr-s4) var(--mr-s4) calc(var(--mr-s4) + var(--mr-s2))}
.mr-why-stat::before{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--mr-s2);background:repeating-linear-gradient(115deg,var(--mr-coral) 0 6px,transparent 6px 14px)}
.mr-why-big{display:block;font-family:var(--mr-font-display);font-weight:800;font-size:var(--mr-t96);line-height:.88;letter-spacing:-.05em;color:var(--mr-white)}
.mr-why-stat p{color:#E9DCEA;font-size:var(--mr-t14);margin-top:var(--mr-s2);max-width:340px}
.mr-why-list{display:grid;gap:0;border-top:2px solid var(--mr-plum)}
.mr-why-row{display:grid;grid-template-columns:52px 1fr;gap:var(--mr-s3);align-items:start;padding:var(--mr-s4) var(--mr-s3) var(--mr-s4) 0;border-bottom:1px solid var(--mr-line);transition:background var(--mr-dur) var(--mr-ease)}
.mr-why-row:hover{background:var(--mr-sky-soft)}
.mr-why-ico{width:52px;height:52px;display:grid;place-items:center;background:var(--mr-sky-soft);color:var(--mr-plum);border-radius:var(--mr-r-sm);transition:background var(--mr-dur) var(--mr-ease),color var(--mr-dur) var(--mr-ease)}
.mr-why-row:hover .mr-why-ico{background:var(--mr-coral);color:var(--mr-white)}
.mr-why-row h3{font-size:var(--mr-t20);color:var(--mr-plum);letter-spacing:-.01em;margin-bottom:var(--mr-s1)}
.mr-why-row p{color:var(--mr-muted);font-size:var(--mr-t14);max-width:420px}
@media(min-width:900px){.mr-why-left{grid-column:1/6}.mr-why-list{grid-column:7/13}}

/* how it works */
.mr-steps{position:relative;display:grid;gap:var(--mr-s5);padding-left:var(--mr-s6)}
.mr-steps::before{content:"";position:absolute;left:19px;top:8px;bottom:8px;width:4px;background:rgba(255,255,255,.2);border-radius:2px}
.mr-steps::after{content:"";position:absolute;left:19px;top:8px;width:4px;height:calc(var(--mr-p,0) * (100% - 16px));background:var(--mr-sky);border-radius:2px}
.mr-step{position:relative}
.mr-step-n{position:absolute;left:calc(var(--mr-s6) * -1);top:0;z-index:2;width:40px;height:40px;display:grid;place-items:center;background:var(--mr-coral);color:var(--mr-white);font-family:var(--mr-font-display);font-weight:800;border-radius:var(--mr-r-sm);box-shadow:0 0 0 8px var(--mr-plum);transform:skewX(-10deg)}
.mr-step h3{font-size:var(--mr-t28);margin-bottom:var(--mr-s2)}
.mr-step p{color:#E9DCEA;max-width:440px}
@media(min-width:900px){.mr-steps{grid-template-columns:repeat(4,1fr);padding-left:0;padding-top:var(--mr-s7);gap:var(--mr-s4)}.mr-steps::before{left:0;right:0;top:19px;bottom:auto;width:auto;height:4px}.mr-steps::after{left:0;top:19px;width:calc(var(--mr-p,0) * 100%);height:4px}.mr-step-n{left:0;top:calc(var(--mr-s7) * -1)}.mr-step h3{font-size:var(--mr-t20)}}

/* about */
.mr-about-copy p{color:var(--mr-muted);margin-bottom:var(--mr-s3);max-width:560px}
.mr-about-copy p.mr-pull{font-family:var(--mr-font-display);font-weight:700;font-size:var(--mr-t28);line-height:1.15;color:var(--mr-plum);letter-spacing:-.02em;border-left:6px solid var(--mr-coral);padding-left:var(--mr-s3);margin-bottom:var(--mr-s4)}
.mr-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--mr-s4);margin-top:var(--mr-s5)}
.mr-stat b{display:block;font-family:var(--mr-font-display);font-weight:800;font-size:var(--mr-t64);line-height:1;color:var(--mr-plum);letter-spacing:-.04em}
.mr-stat span{font-size:var(--mr-t14);color:var(--mr-muted);font-weight:600}
@media(min-width:900px){.mr-about-art{grid-column:1/6}.mr-about-copy{grid-column:7/13}}

/* testimonials */
.mr-reviews{display:grid;gap:var(--mr-s4)}
.mr-review{background:var(--mr-white);border:1px solid var(--mr-line);border-radius:var(--mr-r-md);padding:var(--mr-s4);display:grid;gap:var(--mr-s3);align-content:start;transition:transform var(--mr-dur) var(--mr-ease)}
.mr-review:hover{transform:translateY(-4px)}
.mr-review.is-wide{background:var(--mr-plum);color:var(--mr-white);border-color:var(--mr-plum)}
.mr-review.is-wide blockquote{font-family:var(--mr-font-display);font-size:var(--mr-t28);line-height:1.15;letter-spacing:-.02em;font-weight:700}
.mr-review blockquote{font-size:var(--mr-t16)}
.mr-stars{display:flex;gap:2px;color:var(--mr-coral)}
.mr-review.is-wide .mr-stars{color:var(--mr-sky)}
.mr-stars .mr-ico{width:18px;height:18px;fill:currentColor;stroke-width:1}
.mr-who{display:flex;gap:var(--mr-s3);align-items:center}
.mr-avatar{width:44px;height:44px;border-radius:var(--mr-r-sm);background:var(--mr-sky);color:var(--mr-plum-deep);display:grid;place-items:center;font-family:var(--mr-font-display);font-weight:800;transform:skewX(-8deg)}
.mr-who b{display:block;font-size:var(--mr-t14)}
.mr-who span{font-size:var(--mr-t12);color:var(--mr-muted)}
.mr-review.is-wide .mr-who span{color:#E9DCEA}
@media(min-width:900px){.mr-reviews{grid-template-columns:repeat(6,1fr)}.mr-review{grid-column:span 2}.mr-review.is-wide{grid-column:span 4}}

/* faq */
.mr-faq{display:grid;gap:0;max-width:820px}
.mr-faq-item{border-top:2px solid var(--mr-plum)}
.mr-faq-item:last-child{border-bottom:2px solid var(--mr-plum)}
.mr-faq-q{width:100%;display:flex;justify-content:space-between;align-items:center;gap:var(--mr-s3);min-height:64px;padding:var(--mr-s3) 0;background:none;border:0;text-align:left;cursor:pointer;font-family:var(--mr-font-display);font-weight:700;font-size:var(--mr-t20);color:var(--mr-plum);letter-spacing:-.01em}
.mr-faq-q .mr-ico{transition:transform var(--mr-dur) var(--mr-ease);color:var(--mr-coral)}
.mr-faq-q[aria-expanded="true"] .mr-ico{transform:rotate(45deg)}
.mr-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-dur) var(--mr-ease)}
.mr-faq-a.is-open{grid-template-rows:1fr}
.mr-faq-a>div{overflow:hidden}
.mr-faq-a p{padding-bottom:var(--mr-s4);color:var(--mr-muted);max-width:680px}

/* contact */
.mr-contact-info{display:grid;gap:var(--mr-s3);align-content:start}
.mr-contact-info li{display:flex;gap:var(--mr-s3);align-items:flex-start}
.mr-contact-info .mr-ico{color:var(--mr-sky);margin-top:2px}
.mr-contact-info a{border-bottom:1px solid var(--mr-sky)}
.mr-contact-info small{display:block;color:#E9DCEA}
.mr-social{display:flex;gap:var(--mr-s2);margin-top:var(--mr-s2)}
.mr-social a{width:44px;height:44px;display:grid;place-items:center;border:2px solid currentColor;border-radius:var(--mr-r-sm);transition:background var(--mr-dur) var(--mr-ease),color var(--mr-dur) var(--mr-ease)}
.mr-social a:hover{background:var(--mr-sky);color:var(--mr-plum-deep);border-color:var(--mr-sky)}
.mr-form{background:var(--mr-white);color:var(--mr-ink);border-radius:var(--mr-r-md);padding:var(--mr-s4);display:grid;gap:var(--mr-s3);box-shadow:var(--mr-shadow-2)}
.mr-form h3{font-size:var(--mr-t28);color:var(--mr-plum)}
.mr-field{display:grid;gap:var(--mr-s1)}
.mr-field label{font-size:var(--mr-t14);font-weight:700;color:var(--mr-plum)}
.mr-field input,.mr-field select,.mr-field textarea{min-height:48px;padding:var(--mr-s2) var(--mr-s3);border:2px solid var(--mr-line);border-radius:var(--mr-r-sm);background:var(--mr-paper);width:100%;transition:border-color var(--mr-dur) var(--mr-ease)}
.mr-field textarea{min-height:120px;resize:vertical}
.mr-field input:hover,.mr-field select:hover,.mr-field textarea:hover{border-color:var(--mr-sky)}
.mr-field input:focus-visible,.mr-field select:focus-visible,.mr-field textarea:focus-visible{border-color:var(--mr-plum);outline-offset:1px}
.mr-form-row{display:grid;gap:var(--mr-s3)}
.mr-map{height:380px;margin-top:var(--mr-s5);border-radius:var(--mr-r-md);border:3px solid var(--mr-white);box-shadow:var(--mr-shadow-2);overflow:hidden;position:relative;z-index:0;background:var(--mr-sky-soft)}
.mr-map .leaflet-tile-pane{filter:sepia(.25) hue-rotate(170deg) saturate(.8) contrast(.95)}
.mr-map .leaflet-popup-content{font-family:var(--mr-font-body),sans-serif;color:var(--mr-ink)}
.mr-pin{background:none;border:0}
.mr-addr-photo{margin-top:var(--mr-s4)}
@media(min-width:640px){.mr-form-row{grid-template-columns:1fr 1fr}}
@media(min-width:900px){.mr-contact-info{grid-column:1/6}.mr-form{grid-column:7/13}.mr-map{height:440px}}

/* footer */
.mr-footer{background:var(--mr-plum-deep);color:#E9DCEA;padding-block:var(--mr-s7) var(--mr-s5)}
.mr-foot-grid{display:grid;gap:var(--mr-s5)}
.mr-footer h3{font-size:var(--mr-t16);color:var(--mr-sky);margin-bottom:var(--mr-s3);letter-spacing:0}
.mr-footer li a{display:inline-flex;align-items:center;min-height:44px;transition:color var(--mr-dur) var(--mr-ease)}
.mr-footer li a:hover{color:var(--mr-white)}
.mr-footer .mr-logo{color:var(--mr-white)}
.mr-footer .mr-logo img{width:56px;height:56px}
.mr-foot-note{display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--mr-s2);border-top:1px solid rgba(255,255,255,.16);margin-top:var(--mr-s6);padding-top:var(--mr-s4);font-size:var(--mr-t14)}
@media(min-width:900px){.mr-foot-grid{grid-template-columns:1.4fr 1fr 1fr 1.2fr}}

/* reveal */
.mr-reveal{opacity:0;transform:translateY(16px);transition:opacity 400ms var(--mr-ease),transform 400ms var(--mr-ease);transition-delay:var(--mr-delay,0ms)}
.mr-reveal.is-in{opacity:1;transform:none}

@media(prefers-reduced-motion:reduce){
  .mr-root *,.mr-root *::before,.mr-root *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  .mr-reveal{opacity:1;transform:none}
}
`;

// ===== TYPES & DATA =====
type Category = "scooter" | "underbone" | "big bike";
interface Bike { id: string; name: string; cat: Category; cc: number; trans: string; fuel: string; rate: number; blurb: string; extra: [string, string][] }
interface Review { name: string; bike: string; length: string; stars: number; text: string; wide?: boolean }
interface Faq { q: string; a: string }

const BIKES: Bike[] = [
  { id: "beat-110", name: "Honda Beat 110", cat: "scooter", cc: 110, trans: "Automatic", fuel: "Gasoline", rate: 500, blurb: "Light and easy to park. The one most first-time renters pick for city errands and short trips.", extra: [["Seat height", "740 mm"], ["Fuel tank", "4.0 L"], ["Storage", "Under-seat, fits 1 helmet"], ["Good for", "1 to 2 riders, city"]] },
  { id: "click-125", name: "Honda Click 125", cat: "scooter", cc: 125, trans: "Automatic", fuel: "Gasoline", rate: 650, blurb: "A bit more power for flyovers and longer rides, with a roomy seat for a passenger.", extra: [["Seat height", "769 mm"], ["Fuel tank", "5.5 L"], ["Storage", "Under-seat 18 L"], ["Good for", "2 riders, city and highway"]] },
  { id: "sniper-155", name: "Yamaha Sniper 155", cat: "underbone", cc: 155, trans: "6-speed manual", fuel: "Gasoline", rate: 800, blurb: "Quick off the line and steady at highway speed. For renters who already ride a manual.", extra: [["Seat height", "790 mm"], ["Fuel tank", "4.2 L"], ["ABS", "No"], ["Good for", "1 to 2 riders, highway"]] },
  { id: "raider-150", name: "Suzuki Raider 150", cat: "underbone", cc: 150, trans: "6-speed manual", fuel: "Gasoline", rate: 750, blurb: "A tough, light underbone that handles rough roads and weekend trips outside Metro Manila.", extra: [["Seat height", "765 mm"], ["Fuel tank", "4.0 L"], ["Chain", "Serviced before every rental"], ["Good for", "1 rider, road trips"]] },
  { id: "cb650r", name: "Honda CB650R", cat: "big bike", cc: 649, trans: "6-speed manual", fuel: "Premium gasoline", rate: 2200, blurb: "For licensed riders with big bike experience. Smooth inline-four, comfortable on long runs.", extra: [["Seat height", "810 mm"], ["Fuel tank", "15.4 L"], ["Deposit", "PHP 15,000"], ["Requires", "Restriction code 2, 2+ years"]] },
  { id: "versys-650", name: "Kawasaki Versys 650", cat: "big bike", cc: 649, trans: "6-speed manual", fuel: "Premium gasoline", rate: 2500, blurb: "Upright seating and a tall screen make it the pick for multi-day touring to Batangas or Tagaytay.", extra: [["Seat height", "840 mm"], ["Fuel tank", "21 L"], ["Deposit", "PHP 15,000"], ["Requires", "Restriction code 2, 2+ years"]] },
];

const REVIEWS: Review[] = [
  { name: "Marco D.", bike: "Honda Click 125", length: "5 days", stars: 5, text: "Key handover took ten minutes. Bike was clean, tank was full, and they texted me the night before to confirm the pickup time.", wide: true },
  { name: "Aiko T.", bike: "Honda Beat 110", length: "2 weeks", stars: 5, text: "Rented it for my commute while my car was in the shop. Weekly rate made it cheaper than daily Grab rides." },
  { name: "Daniel R.", bike: "Yamaha Sniper 155", length: "3 days", stars: 4, text: "Good bike, fair deposit, refunded the same afternoon. I would ask for the top box next time." },
  { name: "Leah S.", bike: "Honda CB650R", length: "Weekend", stars: 5, text: "Rode to Tagaytay and back. They checked my license carefully and walked me through the bike before I left." },
  { name: "Jun P.", bike: "Suzuki Raider 150", length: "1 month", stars: 5, text: "Monthly rate was the best I found in Las Piñas. Owner answered my messages even on Sundays.", wide: true },
];

const FAQS: Faq[] = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Bring your passport and a valid driver's license from your home country plus an International Driving Permit if your license is not in English. Foreign licenses are valid for 90 days after arrival." },
  { q: "What happens if the bike breaks down?", a: "Call or message the shop. For normal wear problems we send a replacement bike or a mechanic during pickup hours and do not charge you for the repair. Damage from a crash or misuse is covered by the deposit." },
  { q: "Can I take the motorcycle on a ferry?", a: "Short trips to nearby islands are allowed with advance notice, so we can note it on your rental sheet. Tell us your route first. Big bikes stay on Luzon." },
  { q: "What if I return late?", a: "There is a 1-hour grace period. After that, each extra hour is charged at one-fifth of the daily rate, and a full extra day after 5 hours. Message us if you are running late and we will tell you what applies." },
  { q: "Is there a mileage limit?", a: "Scooters and underbones include 150 km a day. Big bikes include 200 km a day. Extra kilometers are PHP 5 each, and monthly rentals have a 3,000 km cap." },
  { q: "How do I get my deposit back?", a: "We check the bike when you return it. If there are no new scratches, no missing items, and the fuel level matches, the deposit is returned on the spot in cash or by GCash within 24 hours." },
  { q: "What is the fuel policy?", a: "You get the bike with a full tank and return it with a full tank. If it is not full, we refill it and charge the fuel cost plus PHP 100." },
  { q: "Do you deliver the bike to my hotel?", a: "Delivery inside Las Piñas, Parañaque, and Muntinlupa is PHP 300 each way. Anywhere farther, ask us for a quote." },
];

const NAV: { id: string; label: string }[] = [
  { id: "home", label: "Home" }, { id: "motorcycles", label: "Our Motorcycles" }, { id: "rates", label: "Rates & Requirements" },
  { id: "how", label: "How It Works" }, { id: "about", label: "About Us" }, { id: "contact", label: "Contact" },
];

const peso = (n: number): string => "PHP " + n.toLocaleString("en-PH");

// ===== HOOKS =====
function usePrefersReducedMotion(): boolean {
  const [r, setR] = useState(false);
  useEffect(() => { setR(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  return r;
}

function useInView<T extends HTMLElement>(threshold = 0.2): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function useScrolled(offset = 24): boolean {
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > offset);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [offset]);
  return s;
}

// scroll progress (0..1) of an element passing through the viewport
function useScrollProgress<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const v = (vh * 0.75 - r.top) / (r.height || 1);
      setP(Math.min(1, Math.max(0, v)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return [ref, p];
}

function goTo(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

// ===== ICONS (24px grid, 1.75 stroke) =====
type IconProps = { className?: string };
const Svg = ({ children, className }: { children: ReactNode; className?: string }) => (
  <svg className={"mr-ico " + (className ?? "")} viewBox="0 0 24 24" aria-hidden="true" focusable="false">{children}</svg>
);
const IconHelmet = (p: IconProps) => (<Svg {...p}><path d="M3 14a9 9 0 0 1 18 0v4a1 1 0 0 1-1 1H9l-4-3a3 3 0 0 1-2-2z" /><path d="M10 11h11M3 14h6" /></Svg>);
const IconKey = (p: IconProps) => (<Svg {...p}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></Svg>);
const IconFuel = (p: IconProps) => (<Svg {...p}><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3" /></Svg>);
const IconLicense = (p: IconProps) => (<Svg {...p}><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="11" r="2" /><path d="M5 16c.6-1.5 1.7-2 3-2s2.4.5 3 2M14 10h5M14 14h4" /></Svg>);
const IconCalendar = (p: IconProps) => (<Svg {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Svg>);
const IconPin = (p: IconProps) => (<Svg {...p}><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></Svg>);
const IconWrench = (p: IconProps) => (<Svg {...p}><path d="M14.7 6.3a4 4 0 0 0 5 5L21 12.6 12.6 21a2.1 2.1 0 0 1-3-3L18 9.6z" transform="rotate(0)" /><path d="M14.7 6.3L17 4a4 4 0 0 0-5 5" /></Svg>);
const IconShield = (p: IconProps) => (<Svg {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5L16 9.5" /></Svg>);
const IconPhone = (p: IconProps) => (<Svg {...p}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></Svg>);
const IconMail = (p: IconProps) => (<Svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Svg>);
const IconClock = (p: IconProps) => (<Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>);
const IconCheck = (p: IconProps) => (<Svg {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>);
const IconPlus = (p: IconProps) => (<Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>);
const IconMenu = (p: IconProps) => (<Svg {...p}><path d="M4 7h16M4 12h16M4 17h10" /></Svg>);
const IconClose = (p: IconProps) => (<Svg {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>);
const IconStar = (p: IconProps) => (<Svg {...p}><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></Svg>);
const IconFacebook = (p: IconProps) => (<Svg {...p}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8z" /></Svg>);
const IconMessenger = (p: IconProps) => (<Svg {...p}><path d="M12 3a9 9 0 0 0-9 9c0 2.6 1.1 4.8 3 6.3V21l3-1.6c.9.2 1.9.3 3 .3a9 9 0 0 0 0-18z" /><path d="M7.5 13.5l3.3-3.5 2.4 2.2 3.3-2.7" /></Svg>);

// ===== SMALL HELPERS =====
// Reveal: fades and slides content in when it enters the viewport
function Reveal({ children, delay = 0, as: Tag = "div", className = "" }: { children: ReactNode; delay?: number; as?: "div" | "li" | "article"; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  const style = { "--mr-delay": delay + "ms" } as CSSProperties;
  return (
    <Tag ref={ref as React.RefObject<never>} className={"mr-reveal " + (seen ? "is-in " : "") + className} style={style}>
      {children}
    </Tag>
  );
}

// Counter: animates a number up once visible
function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const [ref, seen] = useInView<HTMLElement>(0.4);
  const reduce = usePrefersReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduce) { setV(to); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1200);
      setV(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, reduce]);
  return <b ref={ref as React.RefObject<HTMLElement>}>{v.toFixed(decimals)}{suffix}</b>;
}

// SectionHeader: the one header pattern used by every section
function SectionHeader({ n, eyebrow, title, intro }: { n: number; eyebrow: string; title: string; intro: string }) {
  return (
    <Reveal className="mr-head">
      <span className="mr-eyebrow"><b>{String(n).padStart(2, "0")}</b>{eyebrow}</span>
      <h2 className="mr-h2">{title}</h2>
      <p className="mr-intro">{intro}</p>
    </Reveal>
  );
}

// Photo: the one image treatment
function Photo({ img, alt, ratio, eager = false, cover = false, w = 1200, h = 900 }: { img: { label: string; url: string }; alt: string; ratio: "mr-r-43" | "mr-r-45" | "mr-r-11"; eager?: boolean; cover?: boolean; w?: number; h?: number }) {
  return (
    <div className={"mr-photo " + ratio + (cover ? " is-cover" : "")}>
      <img src={img.url} alt={alt} width={w} height={h} decoding="async" loading={eager ? "eager" : "lazy"} {...(eager ? { fetchPriority: "high" as const } : {})} />
    </div>
  );
}

// ===== SECTION COMPONENTS =====

// Loader: first-load screen showing the business logo
function Loader({ done }: { done: boolean }) {
  return (
    <div className={"mr-loader" + (done ? " is-done" : "")} role="status" aria-live="polite" aria-hidden={done}>
      <div className="mr-loader-streaks" aria-hidden="true" />
      <div className="mr-loader-inner">
        <img className="mr-loader-logo" src={LOGO.url} alt="EJ Moto Rental logo" width={200} height={200} decoding="async" loading="eager" />
        <div className="mr-loader-road" aria-hidden="true"><i /></div>
        <span className="mr-loader-text">Getting your ride ready</span>
      </div>
    </div>
  );
}

// Navbar: sticky, compacts on scroll, slide-out menu on mobile
function Navbar() {
  const compact = useScrolled();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [open]);
  const click = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); goTo(id); };
  return (
    <header className={"mr-nav" + (compact ? " is-compact" : "")}>
      <div className="mr-wrap mr-nav-in">
        <a href="#home" className="mr-logo" onClick={click("home")} aria-label="EJ Moto Rental, home">
          <img src={LOGO.url} alt="EJ Moto Rental logo" width={56} height={56} decoding="async" />
        </a>
        <nav className="mr-menu" aria-label="Main">
          {NAV.map((n) => (<a key={n.id} className="mr-navlink" href={"#" + n.id} onClick={click(n.id)}>{n.label}</a>))}
        </nav>
        <a href="#contact" className="mr-btn mr-btn-primary mr-nav-cta" onClick={click("contact")}>Contact Us</a>
        <button className="mr-burger" aria-label="Open menu" aria-expanded={open} aria-controls="mr-drawer" onClick={() => setOpen(true)}><IconMenu /></button>
      </div>
      <div className={"mr-scrim" + (open ? " is-open" : "")} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="mr-drawer" className={"mr-drawer" + (open ? " is-open" : "")} role="dialog" aria-label="Menu">
        <button className="mr-burger" aria-label="Close menu" onClick={() => setOpen(false)}><IconClose /></button>
        <nav aria-label="Mobile">
          {NAV.map((n) => (<a key={n.id} className="mr-navlink" href={"#" + n.id} onClick={click(n.id)}>{n.label}</a>))}
        </nav>
        <a href="#contact" className="mr-btn mr-btn-primary" onClick={click("contact")} style={{ marginTop: "var(--mr-s4)" }}>Contact Us</a>
      </div>
    </header>
  );
}

// Hero: oversized headline, slanted photo with parallax, trust facts
function Hero() {
  return (
    <section id="home" className="mr-hero" aria-labelledby="mr-h1">
      <div className="mr-wrap">
        <div className="mr-grid">
          <div className="mr-hero-copy">
            <h1 id="mr-h1">Motorcycle rental in Las Piñas, <span>by the day, week or month.</span></h1>
            <p className="mr-lead">Pick up a clean, serviced bike with a helmet and a full tank. Scooters from PHP 500 a day, no hidden fees.</p>
            <div className="mr-btn-row">
              <a href="#motorcycles" className="mr-btn mr-btn-primary" onClick={(e) => { e.preventDefault(); goTo("motorcycles"); }}>View Our Motorcycles</a>
              <a href="#rates" className="mr-btn mr-btn-secondary" onClick={(e) => { e.preventDefault(); goTo("rates"); }}>Rates &amp; Requirements</a>
            </div>
          </div>
          <div className="mr-hero-art">
            <div className="mr-photo mr-r-43">
              <img src={SITE_IMAGES.hero.url} alt="EJ Moto Rental logo" width={1200} height={900} decoding="async" loading="eager" fetchPriority="high" />
            </div>
            <div className="mr-tag-float">Scooters from<b>PHP 500<small> /day</small></b></div>
          </div>
        </div>
        <ul className="mr-facts">
          <li className="mr-fact"><IconHelmet />Helmet included with every rental</li>
          <li className="mr-fact"><IconShield />No hidden fees, rates are all-in</li>
          <li className="mr-fact"><IconClock />Pickup from 8 AM, every day</li>
          <li className="mr-fact"><IconKey />Daily rates from PHP 500</li>
        </ul>
      </div>
    </section>
  );
}

// Fleet: filterable horizontal strip of bikes
function Fleet() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [open, setOpen] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const matches = BIKES.filter((b) => filter === "all" || b.cat === filter);
  const list = showAll ? matches : matches.slice(0, 3);
  const filters: { v: "all" | Category; l: string }[] = [{ v: "all", l: "All" }, { v: "scooter", l: "Scooter" }, { v: "underbone", l: "Underbone" }, { v: "big bike", l: "Big bike" }];
  return (
    <section id="motorcycles" className="mr-section" aria-label="Our motorcycles">
      <div className="mr-wrap">
        <SectionHeader n={1} eyebrow="Our Motorcycles" title="Choose a bike for your rental period." intro="Every bike is serviced, cleaned and fuelled before pickup. Rates shown are per day." />
        <div className="mr-filters" role="group" aria-label="Filter by category">
          {filters.map((f) => (<button key={f.v} className="mr-chip" aria-pressed={filter === f.v} onClick={() => { setFilter(f.v); setShowAll(false); }}>{f.l}</button>))}
        </div>
      </div>
      <div className="mr-wrap">
        <ul className="mr-strip" id="mr-fleet-list" aria-label="Motorcycles for rent" tabIndex={0}>
          {list.map((b) => {
            const img = MOTORCYCLE_IMAGES[b.id];
            const isOpen = open === b.id;
            return (
              <li key={b.id} className="mr-bike">
                <div style={{ position: "relative" }}>
                  <Photo img={img} alt={b.name + ", " + b.cat + " available for rent"} ratio="mr-r-43" w={800} h={600} />
                  <div className="mr-rate">{peso(b.rate)}<small> /day</small></div>
                </div>
                <div className="mr-bike-body">
                  <h3>{b.name}</h3>
                  <ul className="mr-spec">
                    <li>{b.cc} cc</li><li>{b.trans}</li><li><IconFuel className="" />{b.fuel}</li>
                  </ul>
                  <p>{b.blurb}</p>
                  <div className="mr-bike-actions">
                    <button className="mr-btn mr-btn-secondary" aria-expanded={isOpen} aria-controls={"mr-more-" + b.id} onClick={() => setOpen(isOpen ? null : b.id)}>{isOpen ? "Hide Details" : "View Details"}</button>
                    <a href="#contact" className="mr-btn mr-btn-primary" onClick={(e) => { e.preventDefault(); goTo("contact"); }}>Ask About This Bike</a>
                  </div>
                  <div className={"mr-more" + (isOpen ? " is-open" : "")} id={"mr-more-" + b.id}>
                    <div><ul>{b.extra.map(([k, v]) => (<li key={k}><span>{k}</span><span>{v}</span></li>))}</ul></div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {matches.length > 3 ? (
          <div className="mr-more-row">
            <button className="mr-btn mr-btn-secondary" aria-expanded={showAll} aria-controls="mr-fleet-list" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show Fewer Motorcycles" : "View More Motorcycles (" + (matches.length - 3) + ")"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// Rates: receipt-style rate card with inclusions, add-ons and policy
function Rates() {
  const rows: { cat: string; note: string; d: number; w: number; m: number }[] = [
    { cat: "Scooter", note: "110 to 125 cc, automatic", d: 500, w: 3000, m: 10500 },
    { cat: "Underbone", note: "150 to 155 cc, manual", d: 750, w: 4500, m: 15500 },
    { cat: "Big bike", note: "650 cc, license code 2", d: 2200, w: 13500, m: 48000 },
  ];
  const save = (d: number, x: number, days: number) => Math.round((1 - x / (d * days)) * 100);
  return (
    <section id="rates" className="mr-section mr-band" aria-label="Rates and what is included">
      <div className="mr-wrap">
        <SectionHeader n={2} eyebrow="Rates & What's Included" title="One rate card. No surprise charges." intro="Weekly and monthly rentals cost less per day. Prices are in Philippine pesos." />
        <div className="mr-grid">
          <Reveal className="mr-receipt">
            <h3>EJ Moto Rental</h3>
            <p className="mr-note">Rate card, valid for all rentals starting 2026</p>
            <table className="mr-rate-table">
              <caption style={{ position: "absolute", left: -9999 }}>Rental rates by category</caption>
              <thead><tr><th scope="col">Category</th><th scope="col">Daily</th><th scope="col">Weekly</th><th scope="col">Monthly</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.cat}>
                    <td>{r.cat}<small>{r.note}</small></td>
                    <td>{r.d.toLocaleString("en-PH")}</td>
                    <td>{r.w.toLocaleString("en-PH")}<span className="mr-save">save {save(r.d, r.w, 7)}%</span></td>
                    <td>{r.m.toLocaleString("en-PH")}<span className="mr-save">save {save(r.d, r.m, 30)}%</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mr-note" style={{ marginTop: "var(--mr-s3)" }}>All amounts in PHP. Security deposit is separate, see requirements below.</p>
          </Reveal>
          <div className="mr-side">
            <Reveal delay={80}>
              <h3>Included in every rental</h3>
              <ul className="mr-checks">
                {["1 helmet (size to fit)", "Basic roadside assistance during pickup hours", "150 km a day (200 km on big bikes)", "Phone holder", "Rain gear, on request", "Full tank at pickup"].map((t) => (<li key={t}><IconCheck />{t}</li>))}
              </ul>
            </Reveal>
            <Reveal delay={140}>
              <h3>Optional add-ons</h3>
              <ul className="mr-addons">
                <li><span>Extra helmet</span><b>PHP 50 /day</b></li>
                <li><span>Top box</span><b>PHP 100 /day</b></li>
                <li><span>Delivery or pickup (nearby cities)</span><b>PHP 300</b></li>
              </ul>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mr-policy">
                <li><b>Fuel:</b> full tank out, full tank back. Otherwise we refill and charge cost plus PHP 100.</li>
                <li><b>Late return:</b> 1-hour grace period, then one-fifth of the daily rate per extra hour.</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// Requirements: ticket layout with numbered checklist
function Requirements() {
  const items: [string, string][] = [
    ["Valid driver's license", "Minimum age 18 for scooters and underbones, 21 for big bikes. Big bikes need a restriction code 2 license held for 2+ years."],
    ["Government ID", "Any valid Philippine government ID, such as UMID, passport, or postal ID. We keep a photo copy."],
    ["Passport for foreign guests", "Bring your passport and an International Driving Permit if your license is not in English."],
    ["Security deposit", "PHP 3,000 for scooters, PHP 5,000 for underbones, PHP 15,000 for big bikes. Refunded when you return the bike in the same condition."],
    ["Payment methods", "Cash, GCash, Maya, and bank transfer. Rental fee is paid at pickup."],
    ["Return condition", "Return with a full tank, on time, with helmet and keys. Wash is not needed. Report any new damage when you return."],
  ];
  return (
    <section className="mr-section" aria-label="Requirements and terms">
      <div className="mr-wrap">
        <SectionHeader n={3} eyebrow="Requirements & Terms" title="Bring these six things." intro="Have them ready when you come to pick up. It takes about ten minutes." />
        <Reveal className="mr-ticket">
          <div className="mr-ticket-side">
            <IconLicense className="" />
            <h3>Pickup checklist</h3>
            <p>Print this page or screenshot it. Our staff will go through the list with you at the counter.</p>
            <div className="mr-stripes" />
          </div>
          <ol className="mr-reqs">
            {items.map(([h, p]) => (<li key={h}><div><h3>{h}</h3><p>{p}</p></div></li>))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

// Why us: asymmetric split with a big statement and a staggered list
function WhyUs() {
  const rows: { icon: ReactNode; h: string; p: string }[] = [
    { icon: <IconKey />, h: "Affordable rates", p: "Weekly and monthly discounts, and no extra fees at the counter." },
    { icon: <IconWrench />, h: "Well-maintained motorcycles", p: "Oil, brakes, tires and chain checked before every rental." },
    { icon: <IconCheck />, h: "Easy process", p: "Message us, confirm details, show your documents, ride out." },
    { icon: <IconCalendar />, h: "Flexible rental options", p: "From one day to several months, with delivery if you need it." },
    { icon: <IconPhone />, h: "Customer support", p: "Call or message during pickup hours. We answer on weekends too." },
  ];
  return (
    <section className="mr-section" aria-label="Why choose us">
      <div className="mr-wrap">
        <div className="mr-grid">
          <div className="mr-why-left">
            <SectionHeader n={4} eyebrow="Why Choose Us" title="A local shop that answers its phone." intro="We are a small team in Las Piñas. We keep the fleet small so each bike gets proper attention." />
            <Reveal>
              <div className="mr-why-stat">
                <b className="mr-why-big">100%</b>
                <p>of our bikes get a full service check, fresh oil and a test ride before every rental.</p>
              </div>
            </Reveal>
            <Photo img={SITE_IMAGES.whyUs} alt="Honda scooter from our fleet, ready for pickup" ratio="mr-r-43" cover w={800} h={600} />
          </div>
          <ul className="mr-why-list">
            {rows.map((r, i) => (
              <Reveal key={r.h} as="li" delay={i * 60} className="mr-why-row"><span className="mr-why-ico" aria-hidden="true">{r.icon}</span><div><h3>{r.h}</h3><p>{r.p}</p></div></Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// How it works: four steps joined by a line that draws on scroll
function How() {
  const [ref, p] = useScrollProgress<HTMLOListElement>();
  const steps: [string, string][] = [
    ["Choose your motorcycle", "Browse the fleet and pick the bike that fits your route and license."],
    ["Send us an inquiry", "Tell us the bike and your rental dates through the form or a call."],
    ["Confirm details with the shop", "We confirm the bike, rate, deposit and pickup time with you."],
    ["Pick up your motorcycle", "Show your documents, get the key and helmet, and ride out."],
  ];
  return (
    <section id="how" className="mr-section mr-band-top" aria-label="How it works">
      <div className="mr-wrap">
        <SectionHeader n={5} eyebrow="How It Works" title="From inquiry to key handover in four steps." intro="You pay at pickup. Return the bike at the same shop when your rental period ends." />
        <ol className="mr-steps" ref={ref} style={{ "--mr-p": p } as CSSProperties}>
          {steps.map(([h, t], i) => (
            <li key={h} className="mr-step"><span className="mr-step-n" aria-hidden="true">{i + 1}</span><h3>{h}</h3><p>{t}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// About: story, mission and animated stats
function About() {
  return (
    <section id="about" className="mr-section" aria-label="About us">
      <div className="mr-wrap">
        <div className="mr-grid">
                      <div className="mr-about-art"><Photo img={SITE_IMAGES.about} alt="EJ Moto Rental fleet lined up at the pickup shop" ratio="mr-r-45" cover w={900} h={1100} /></div>
          <div className="mr-about-copy">
            <SectionHeader n={6} eyebrow="About Us" title="Started with two scooters and a borrowed garage." intro="EJ Moto Rental began when friends and visitors kept asking to borrow a bike." />
            <p className="mr-pull">We rent the way we would want to be rented to.</p>
            <p>Today the fleet is six models, from city scooters to touring bikes. We keep the paperwork short, the pricing printed, and the deposit refunded on the spot.</p>
            <p>Our commitment: a safe bike, a clear price, and someone to call if something goes wrong on the road.</p>
            <div className="mr-stats">
              <div className="mr-stat"><Counter to={24} /><br /><span>bikes in the fleet</span></div>
              <div className="mr-stat"><Counter to={1800} suffix="+" /><br /><span>happy renters</span></div>
              <div className="mr-stat"><Counter to={6} /><br /><span>years operating</span></div>
              <div className="mr-stat"><Counter to={4.9} decimals={1} /><br /><span>average rating</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Testimonials: mixed-width review cards
function Testimonials() {
  return (
    <section className="mr-section" aria-label="Renter reviews">
      <div className="mr-wrap">
        <SectionHeader n={7} eyebrow="Renter Reviews" title="What renters say after they return the key." intro="Commuters, tourists and weekend riders." />
        <div className="mr-reviews">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} as="article" delay={i * 60} className={"mr-review" + (r.wide ? " is-wide" : "")}>
              <div className="mr-stars" role="img" aria-label={r.stars + " out of 5 stars"}>{Array.from({ length: r.stars }, (_, k) => (<IconStar key={k} />))}</div>
              <blockquote>{r.text}</blockquote>
              <div className="mr-who"><span className="mr-avatar" aria-hidden="true">{r.name.charAt(0)}</span><div><b>{r.name}</b><span>{r.bike}, {r.length}</span></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ: accessible accordion
function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mr-section" aria-label="Frequently asked questions">
      <div className="mr-wrap">
        <SectionHeader n={8} eyebrow="FAQ" title="Questions renters ask first." intro="Not here? Send us a message and we will reply the same day." />
        <div className="mr-faq">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className="mr-faq-item" key={f.q}>
                <h3 style={{ letterSpacing: 0 }}>
                  <button className="mr-faq-q" aria-expanded={isOpen} aria-controls={"mr-faq-a-" + i} id={"mr-faq-q-" + i} onClick={() => setOpen(isOpen ? null : i)}>
                    {f.q}<IconPlus />
                  </button>
                </h3>
                <div className={"mr-faq-a" + (isOpen ? " is-open" : "")} id={"mr-faq-a-" + i} role="region" aria-labelledby={"mr-faq-q-" + i}>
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

// LeafletMap: loads Leaflet from the CDN inside useEffect, one marker, cleaned up on unmount
interface LMap { setView(c: [number, number], z: number): LMap; remove(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LNS {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap;
  tileLayer(u: string, o: { attribution: string; maxZoom: number }): { addTo(m: LMap): unknown };
  marker(c: [number, number], o: { icon: unknown }): LMarker;
  divIcon(o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
}

const LEAFLET_CSS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
const LEAFLET_JS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
const PIN_SVG = '<svg width="40" height="48" viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg"><path d="M20 47s16-13 16-27A16 16 0 0 0 4 20c0 14 16 27 16 27z" fill="#C93B45" stroke="#5B2A59" stroke-width="3"/><circle cx="20" cy="20" r="7" fill="#fff"/></svg>';

function LeafletMap() {
  const el = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let cancelled = false;
    const getL = (): LNS | undefined => (window as unknown as { L?: LNS }).L;
    const build = () => {
      const L = getL();
      if (cancelled || !L || !el.current || map) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
      const icon = L.divIcon({ html: PIN_SVG, className: "mr-pin", iconSize: [40, 48], iconAnchor: [20, 47], popupAnchor: [0, -44] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup("<strong>" + MAP_CONFIG.markerLabel + "</strong><br/>Alabang-Zapote Road, Las Piñas City").openPopup();
    };
    if (!document.querySelector('link[href="' + LEAFLET_CSS + '"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = LEAFLET_CSS;
      document.head.appendChild(link);
    }
    if (getL()) {
      build();
    } else {
      let script = document.querySelector('script[src="' + LEAFLET_JS + '"]') as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.src = LEAFLET_JS;
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", build);
    }
    return () => {
      cancelled = true;
      if (map) { map.remove(); map = null; }
    };
  }, []);
  return <div className="mr-map" ref={el} role="region" aria-label="Map showing the EJ Moto Rental pickup shop in Las Piñas" />;
}

// Contact: info, UI-only inquiry form and map
function Contact() {
  return (
    <section id="contact" className="mr-section mr-band-top" aria-label="Contact and pickup">
      <div className="mr-wrap">
        <SectionHeader n={9} eyebrow="Contact & Pickup" title="Send an inquiry or drop by the shop." intro="Tell us which bike and when. We reply the same day with availability and the total." />
        <div className="mr-grid">
          <div className="mr-contact-info">
            <ul style={{ display: "grid", gap: "var(--mr-s4)" }}>
              <li><IconPin /><div><b>Pickup &amp; return</b><small>Alabang-Zapote Road, Las Piñas City, Metro Manila</small></div></li>
              <li><IconPhone /><div><b>Phone</b><small><a href="tel:+639171234567">+63 917 123 4567</a></small></div></li>
              <li><IconMail /><div><b>Email</b><small><a href="mailto:hello@ejmotorental.ph">hello@ejmotorental.ph</a></small></div></li>
              <li><IconClock /><div><b>Opening hours</b><small>Daily, 8:00 AM to 7:00 PM</small></div></li>
            </ul>
            <div className="mr-social">
              <a href="https://www.facebook.com" aria-label="EJ Moto Rental on Facebook"><IconFacebook /></a>
              <a href="https://www.messenger.com" aria-label="Message EJ Moto Rental on Messenger"><IconMessenger /></a>
            </div>
            <div className="mr-addr-photo"><Photo img={SITE_IMAGES.contact} alt="Bikes parked outside the pickup shop" ratio="mr-r-43" cover w={800} h={600} /></div>
          </div>
          <form className="mr-form" onSubmit={(e) => e.preventDefault()} aria-label="Inquiry form">
            <h3>Inquiry form</h3>
            <div className="mr-form-row">
              <div className="mr-field"><label htmlFor="mr-name">Full name</label><input id="mr-name" name="name" type="text" autoComplete="name" placeholder="Juan Dela Cruz" /></div>
              <div className="mr-field"><label htmlFor="mr-phone">Phone number</label><input id="mr-phone" name="phone" type="tel" autoComplete="tel" placeholder="+63 9XX XXX XXXX" /></div>
            </div>
            <div className="mr-field"><label htmlFor="mr-email">Email</label><input id="mr-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" /></div>
            <div className="mr-form-row">
              <div className="mr-field">
                <label htmlFor="mr-bike">Motorcycle of interest</label>
                <select id="mr-bike" name="bike" defaultValue="">
                  <option value="" disabled>Choose a bike</option>
                  {BIKES.map((b) => (<option key={b.id} value={b.id}>{b.name} ({b.cat})</option>))}
                </select>
              </div>
              <div className="mr-field"><label htmlFor="mr-period">Rental period</label><input id="mr-period" name="period" type="text" placeholder="3 days, starting Dec 12" /></div>
            </div>
            <div className="mr-field"><label htmlFor="mr-msg">Message or question</label><textarea id="mr-msg" name="message" placeholder="Anything we should know, like a passenger, luggage, or a delivery address." /></div>
            <button type="submit" className="mr-btn mr-btn-primary">Send Inquiry</button>
          </form>
        </div>
        <LeafletMap />
      </div>
    </section>
  );
}

// Footer: standard footer
function Footer() {
  const click = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); goTo(id); };
  return (
    <footer className="mr-footer">
      <div className="mr-wrap">
        <div className="mr-foot-grid">
          <div>
            <a href="#home" className="mr-logo" onClick={click("home")} aria-label="EJ Moto Rental, back to top">
              <img src={LOGO.url} alt="EJ Moto Rental logo" width={56} height={56} decoding="async" loading="lazy" />
            </a>
            <p style={{ marginTop: "var(--mr-s3)", maxWidth: 280, fontSize: "var(--mr-t14)" }}>Motorcycle rentals by the day, week or month in Las Piñas.</p>
          </div>
          <nav aria-label="Footer"><h3>Explore</h3><ul>{NAV.map((n) => (<li key={n.id}><a href={"#" + n.id} onClick={click(n.id)}>{n.label}</a></li>))}</ul></nav>
          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href="tel:+639171234567">+63 917 123 4567</a></li>
              <li><a href="mailto:hello@ejmotorental.ph">hello@ejmotorental.ph</a></li>
              <li>Daily, 8 AM to 7 PM</li>
            </ul>
          </div>
          <div>
            <h3>Follow us</h3>
            <div className="mr-social">
              <a href="https://www.facebook.com" aria-label="EJ Moto Rental on Facebook"><IconFacebook /></a>
              <a href="https://www.messenger.com" aria-label="Message EJ Moto Rental on Messenger"><IconMessenger /></a>
            </div>
          </div>
        </div>
        <div className="mr-foot-note"><span>&copy; 2026 EJ Moto Rental. All rights reserved.</span><span>Las Piñas City, Philippines</span></div>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const [ready, setReady] = useState(false);

  // favicon from LOGO.url
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    link.href = LOGO.url;
  }, []);

  // loading screen: a short, quiet transition that never holds the page hostage
  useEffect(() => {
    const min = new Promise<void>((res) => window.setTimeout(res, 550));
    const loaded = new Promise<void>((res) => {
      if (document.readyState === "complete") res();
      else window.addEventListener("load", () => res(), { once: true });
    });
    const cap = new Promise<void>((res) => window.setTimeout(res, 2400));
    Promise.race([Promise.all([min, loaded]), cap]).then(() => setReady(true));
  }, []);

  // lock page scroll while the loader is visible
  useEffect(() => {
    if (ready) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [ready]);

  return (
    <div className={"mr-root " + display.variable + " " + body.variable}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader done={ready} />
      <Navbar />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <Requirements />
        <WhyUs />
        <How />
        <About />
        <Testimonials />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}