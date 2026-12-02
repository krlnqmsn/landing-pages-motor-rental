"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF: DG Moto Tours
Mark: heavy, squared "DG" monogram. The D and G are notched by diagonal cuts at opposite corners (top-right / bottom-left). "MOTO TOURS" sits below in light, wide-tracked caps. The logo is white on black.
Colors (all from the logo, plus neutrals tinted toward its warm-neutral black/white):
  Ink #0B0B0C  = surfaces (nav, hero, dark bands), text on light
  White #FFFFFF = actions on dark (buttons), highlights, text on dark
  Paper #F3F2EE / Paper-2 #E7E5DF = light surfaces. Action on light = Ink button.
Personality: rugged, precise, dependable. Visual style: monochrome, editorial, hard-cut.
Motif: the diagonal corner cut (.mr-cut) on buttons, photos, tags, tickets.
Fonts: Archivo (display, heavy and squared like the monogram), Manrope (body).
Avoid: color accents, gradients, glass, rounded pills, emoji, stunt/racing imagery, dealer-style studio shots, booking UI.
*/
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from "react";
import { Archivo, Manrope } from "next/font/google";

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO = {
  label: "Brand logo (loader, navbar, footer, favicon)",
  url: "https://scontent.fmnl17-7.fna.fbcdn.net/v/t39.30808-6/347919201_1924133297979431_4168721303550381130_n.jpg?stp=dst-jpg_tt6&cstp=mx541x541&ctp=s541x541&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=RoBvd19voNYQ7kNvwHjn4v4&_nc_oc=AdoHpGph-Gr2krHoj8tOHWFEupqVNvWMnEUKAOlaMBsVoNmwwoNz7Vnl0uqQjiI3YGE&_nc_zt=23&_nc_ht=scontent.fmnl17-7.fna&_nc_gid=GRh17P6dKyDwKhyYXu5ARw&_nc_ss=7b3a8&oh=00_AQX0BoL_Am46AhzudSCLpTyhPutK61t0S1Kd2UY8dvGeew&oe=6B1565EF",
};

// ===== SITE IMAGES =====
const SITE_IMAGES = {
  hero: { label: "HERO - main motorcycle image at top of the page", url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1600&q=80" },
  about: { label: "ABOUT US - shop/garage photo", url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80" },
  whyUs: { label: "WHY CHOOSE US - side image", url: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1200&q=80" },
  contact: { label: "CONTACT - pickup location/shop front photo", url: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=80" },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Marco Villanueva", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Hannah Becker", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Joel Santos", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
  testimonial4: { label: "TESTIMONIAL 4 - customer: Ana Reyes", url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80" },
};

// ===== MOTORCYCLE IMAGES (white-background cutouts) =====
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  "honda-click": { label: "MOTORCYCLE - Honda Click 160 (scooter)", url: "https://i.pinimg.com/736x/61/05/42/610542fad36a1e80c809ce74c0574860.jpg" },
  "yamaha-nmax": { label: "MOTORCYCLE - Yamaha NMAX 155 (scooter)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "yamaha-sniper": { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "suzuki-raider": { label: "MOTORCYCLE - Suzuki Raider R150 Fi (underbone)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "re-himalayan": { label: "MOTORCYCLE - Royal Enfield Himalayan 411 (big bike)", url: "https://i.pinimg.com/736x/0c/e2/12/0ce2124a975352f52d3c4e5274d057be.jpg" },
  "kawasaki-versys": { label: "MOTORCYCLE - Kawasaki Versys 650 (big bike)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in the Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "DG Moto Tours pickup shop",
};

// ===== SOCIAL LINKS =====
const SOCIALS = { facebook: "https://www.facebook.com/", instagram: "https://www.instagram.com/" };

// ===== FONTS =====
const fontDisplay = Archivo({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--mr-fd", display: "swap", fallback: ["Arial Narrow", "Arial", "sans-serif"] });
const fontBody = Manrope({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--mr-fb", display: "swap", fallback: ["system-ui", "Segoe UI", "sans-serif"] });

// ===== CSS (all tokens scoped to .mr-root) =====
const CSS = `
.mr-root{--ink:#0B0B0C;--ink-2:#19191B;--paper:#F3F2EE;--paper-2:#E7E5DF;--white:#FFFFFF;--mute-l:#5A5954;--mute-d:#A9A7A1;--line-l:#CFCCC4;--line-d:#2D2D30;
--s1:4px;--s2:8px;--s3:16px;--s4:24px;--s5:32px;--s6:48px;--s7:64px;--s8:96px;--s9:128px;
--fs-12:.75rem;--fs-14:.875rem;--fs-16:1rem;--fs-20:1.25rem;--fs-28:1.75rem;--fs-40:2.5rem;--fs-64:4rem;--fs-96:6rem;
--cut:16px;--r:4px;--shadow-1:0 1px 2px rgba(11,11,12,.14);--shadow-2:0 18px 40px -18px rgba(11,11,12,.45);
--ease:cubic-bezier(.22,.61,.36,1);--dur:240ms;--max:1200px;--gut:var(--s4);--pad-y:var(--s7);
--f-display:var(--mr-fd),"Arial Narrow",Arial,sans-serif;--f-body:var(--mr-fb),system-ui,sans-serif;
font-family:var(--f-body);font-size:var(--fs-16);line-height:1.6;color:var(--ink);background:var(--paper);overflow-x:clip;-webkit-font-smoothing:antialiased}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box;margin:0;padding:0}
.mr-root img{display:block;max-width:100%}
.mr-root ul,.mr-root ol{list-style:none}
.mr-root a{color:inherit;text-decoration:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-root :focus-visible{outline:3px solid currentColor;outline-offset:3px}
.mr-light{--bg:var(--paper);--fg:var(--ink);--mute:var(--mute-l);--bd:var(--line-l);--tint:var(--paper-2)}
.mr-alt{--bg:var(--paper-2);--fg:var(--ink);--mute:var(--mute-l);--bd:var(--line-l);--tint:var(--paper)}
.mr-dark{--bg:var(--ink);--fg:var(--white);--mute:var(--mute-d);--bd:var(--line-d);--tint:var(--ink-2)}
.mr-sec{background:var(--bg);color:var(--fg);padding:var(--pad-y) 0;scroll-margin-top:72px;position:relative}
.mr-wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gut)}
.mr-cut{clip-path:polygon(0 0,calc(100% - var(--cut)) 0,100% var(--cut),100% 100%,var(--cut) 100%,0 calc(100% - var(--cut)))}
.mr-h{font-family:var(--f-display);font-weight:800;text-transform:uppercase;letter-spacing:-.03em;line-height:.95}
.mr-eyebrow{font-family:var(--f-display);font-weight:700;font-size:var(--fs-12);letter-spacing:.2em;text-transform:uppercase;display:flex;align-items:center;gap:var(--s2);color:var(--mute)}
.mr-eyebrow::before{content:"";width:var(--s4);height:2px;background:currentColor;transform:skewX(-45deg)}
.mr-sh{display:grid;gap:var(--s3);margin-bottom:var(--s6);max-width:720px}
.mr-sh h2{font-size:var(--fs-40)}
.mr-sh p{color:var(--mute);font-size:var(--fs-16)}
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s2);min-height:48px;padding:0 var(--s4);font-family:var(--f-display);font-weight:700;font-size:var(--fs-14);letter-spacing:.06em;text-transform:uppercase;border:0;cursor:pointer;transition:transform var(--dur) var(--ease),background var(--dur) var(--ease),opacity var(--dur) var(--ease)}
.mr-btn svg{transition:transform var(--dur) var(--ease)}
.mr-btn:hover{transform:translateY(-2px)}.mr-btn:hover svg{transform:translateX(3px)}
.mr-btn.mr-btn-primary{background:var(--fg);color:var(--bg)}.mr-btn-primary:hover{opacity:.88}
.mr-btn.mr-btn-secondary{background:var(--tint);color:var(--fg)}.mr-btn-secondary:hover{background:var(--bd)}
.mr-btn.mr-btn-link{background:none;padding:0;min-height:44px;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:2px;color:var(--fg)}
.mr-btn-link:hover{transform:none}
.mr-ico{flex:none}
.mr-reveal{opacity:0;transform:translateY(var(--s3));transition:opacity 400ms var(--ease) var(--d,0ms),transform 400ms var(--ease) var(--d,0ms)}
.mr-reveal.mr-in{opacity:1;transform:none}
.mr-photo{position:relative;overflow:hidden;background:var(--ink);aspect-ratio:4/3}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.08);transition:transform 400ms var(--ease),filter 400ms var(--ease)}
.mr-photo::after{content:"";position:absolute;inset:0;background:var(--ink);opacity:.22;pointer-events:none}
.mr-photo:hover img{transform:scale(1.04)}
/* loader */
.mr-loader{position:fixed;inset:0;z-index:100;background:var(--ink);color:var(--white);display:grid;place-content:center;justify-items:center;gap:var(--s5);transition:opacity 400ms var(--ease),visibility 400ms}
.mr-loader-out{opacity:0;visibility:hidden;pointer-events:none}
.mr-loader img{width:144px;height:144px;animation:mr-pulse 1.6s var(--ease) infinite}
.mr-loadbar{width:160px;height:4px;background:var(--line-d);overflow:hidden;transform:skewX(-45deg)}
.mr-loadbar i{display:block;height:100%;background:var(--white);animation:mr-fill 1.7s var(--ease) forwards}
.mr-loader p{font-family:var(--f-display);font-size:var(--fs-12);letter-spacing:.3em;text-transform:uppercase;color:var(--mute-d)}
@keyframes mr-fill{from{width:0}to{width:100%}}
@keyframes mr-pulse{0%,100%{opacity:.85}50%{opacity:1}}
/* nav */
.mr-nav{position:sticky;top:0;z-index:50;background:var(--ink);color:var(--white);border-bottom:1px solid var(--line-d)}
.mr-nav-in{display:flex;align-items:center;justify-content:space-between;height:72px;transition:height var(--dur) var(--ease)}
.mr-nav-c .mr-nav-in{height:56px}
.mr-logo{--ls:48px;width:var(--ls);height:var(--ls);transition:width var(--dur) var(--ease),height var(--dur) var(--ease)}
.mr-nav-c .mr-logo{--ls:36px}
.mr-links{display:none;gap:var(--s4)}
.mr-links a{font-size:var(--fs-14);font-weight:500;padding:var(--s2) 0;position:relative;color:var(--mute-d);transition:color var(--dur) var(--ease)}
.mr-links a:hover{color:var(--white)}
.mr-navcta{display:none}
.mr-burger{background:none;border:0;width:44px;height:44px;display:grid;place-items:center;cursor:pointer;color:var(--white)}
.mr-drawer{position:fixed;top:0;right:0;bottom:0;width:min(320px,86vw);background:var(--ink);z-index:60;padding:var(--s4);display:flex;flex-direction:column;gap:var(--s2);transform:translateX(100%);visibility:hidden;transition:transform 300ms var(--ease),visibility 300ms;border-left:1px solid var(--line-d);color:var(--white)}
.mr-drawer.mr-open{transform:none;visibility:visible}
.mr-drawer a.mr-dl{font-family:var(--f-display);font-weight:800;text-transform:uppercase;font-size:var(--fs-20);padding:var(--s3) 0;border-bottom:1px solid var(--line-d)}
.mr-scrim{position:fixed;inset:0;background:rgba(11,11,12,.6);z-index:55;opacity:0;visibility:hidden;transition:opacity 300ms var(--ease),visibility 300ms}
.mr-scrim.mr-open{opacity:1;visibility:visible}
/* hero */
.mr-hero{padding:0;overflow:hidden;position:relative}.mr-hero-bg{position:absolute;inset:0;z-index:0;pointer-events:none}.mr-hero-bg img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05);transform:translateY(var(--py,0px)) scale(1.15);will-change:transform}.mr-hero-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,12,.88) 0%,rgba(11,11,12,.6) 45%,rgba(11,11,12,.92) 100%)}.mr-hero>.mr-wrap{display:grid;justify-items:center;align-content:center;text-align:center;min-height:calc(100svh - 72px);padding:var(--s7) var(--gut);position:relative;z-index:1;gap:var(--s3)}
.mr-hero h1{font-size:var(--fs-64)}
.mr-hero h1 span{display:block;color:transparent;-webkit-text-stroke:2px var(--white)}
.mr-hero-sub{display:grid;justify-items:center;gap:var(--s4);margin:var(--s4) auto 0;max-width:560px;color:var(--mute)}
.mr-cta{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--s3);align-items:center}
.mr-hero .mr-trust{width:100%;max-width:640px;margin-top:var(--s6)}
.mr-hero .mr-trust li{justify-content:center;text-align:center}
.mr-hero .mr-eyebrow{justify-content:center}
.mr-tag{display:inline-block;background:var(--white);color:var(--ink);font-family:var(--f-display);font-weight:800;font-size:var(--fs-14);padding:var(--s2) var(--s3);letter-spacing:.04em;text-transform:uppercase}
.mr-trust{display:grid;grid-template-columns:1fr 1fr;gap:var(--s4) var(--s3);margin-top:var(--s6);padding-top:var(--s4);border-top:1px solid var(--bd)}
.mr-trust li{display:flex;gap:var(--s2);align-items:center;font-size:var(--fs-14);font-weight:500}
/* fleet */
.mr-chips{display:flex;flex-wrap:wrap;gap:var(--s2);margin-bottom:var(--s5)}
.mr-chip{min-height:44px;padding:0 var(--s4);border:0;background:var(--tint);color:var(--fg);font-family:var(--f-display);font-weight:700;font-size:var(--fs-14);letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:background var(--dur) var(--ease),color var(--dur) var(--ease)}
.mr-chip[aria-pressed="true"]{background:var(--fg);color:var(--bg)}
.mr-strip{display:flex;gap:var(--s4);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:var(--s4);align-items:flex-start;margin:0 calc(var(--gut) * -1);padding-left:var(--gut);padding-right:var(--gut)}
.mr-card{flex:0 0 82%;max-width:340px;scroll-snap-align:start;background:var(--tint);transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
.mr-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-2)}
.mr-card-img{aspect-ratio:4/3;background:var(--tint);position:relative;overflow:hidden}
.mr-card-img img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply;filter:grayscale(.9) contrast(1.05);transition:transform 400ms var(--ease),filter 400ms var(--ease)}
.mr-card:hover .mr-card-img img{transform:scale(1.06) translateX(var(--s2));filter:grayscale(0)}
.mr-card-img .mr-tag{position:absolute;top:var(--s3);left:0;background:var(--ink);color:var(--white)}
.mr-card-b{padding:var(--s4);display:grid;gap:var(--s3)}
.mr-card h3{font-size:var(--fs-20)}
.mr-cat{font-size:var(--fs-12);letter-spacing:.18em;text-transform:uppercase;color:var(--mute);font-weight:700}
.mr-specs{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--s2);font-size:var(--fs-12);border-block:1px solid var(--bd);padding:var(--s3) 0}
.mr-specs b{display:block;font-family:var(--f-display);font-size:var(--fs-14)}
.mr-specs span{color:var(--mute)}
.mr-card p{font-size:var(--fs-14);color:var(--mute)}
.mr-card-act{display:flex;flex-wrap:wrap;gap:var(--s2) var(--s3);align-items:center}
.mr-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease)}
.mr-more>div{overflow:hidden}
.mr-more.mr-open{grid-template-rows:1fr}
.mr-more p{padding-top:var(--s2);color:var(--fg)}
/* rates */
.mr-split{display:grid;gap:var(--s6)}
.mr-receipt{position:relative;background:var(--white);color:var(--ink);padding:var(--s5) var(--s4) var(--s6);box-shadow:var(--shadow-1);margin-bottom:var(--s3)}
.mr-receipt::after{content:"";position:absolute;left:0;right:0;bottom:-8px;height:8px;background:linear-gradient(135deg,var(--white) 25%,transparent 25%) -8px 0/16px 16px,linear-gradient(225deg,var(--white) 25%,transparent 25%) -8px 0/16px 16px}
.mr-rc-h{display:flex;justify-content:space-between;font-family:var(--f-display);font-weight:800;text-transform:uppercase;letter-spacing:.08em;font-size:var(--fs-14);padding-bottom:var(--s3);border-bottom:2px dashed var(--ink)}
.mr-rc-row{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:var(--s2);padding:var(--s3) 0;border-bottom:1px dashed var(--line-l);font-variant-numeric:tabular-nums;font-size:var(--fs-14);align-items:baseline}
.mr-rc-row.mr-th{font-size:var(--fs-12);letter-spacing:.12em;text-transform:uppercase;color:var(--mute-l);font-weight:700}
.mr-rc-row b{font-family:var(--f-display);font-size:var(--fs-16)}
.mr-rc-row small{display:block;color:var(--mute-l);font-size:var(--fs-12)}
.mr-rc-note{margin-top:var(--s4);font-size:var(--fs-14);color:var(--mute-l);display:grid;gap:var(--s2)}
.mr-h3{font-size:var(--fs-28);margin-bottom:var(--s3)}
.mr-check li{display:flex;gap:var(--s3);padding:var(--s2) 0;align-items:flex-start;font-size:var(--fs-14)}
.mr-addons{margin-top:var(--s5)}
.mr-addons li{display:flex;justify-content:space-between;gap:var(--s3);padding:var(--s2) 0;border-bottom:1px dashed var(--bd);font-size:var(--fs-14)}
.mr-addons b{font-family:var(--f-display)}
/* ticket */
.mr-ticket{position:relative;border:2px solid var(--fg);background:var(--tint);display:grid}
.mr-ticket::before,.mr-ticket::after{content:"";position:absolute;top:var(--s9);width:var(--s4);height:var(--s4);border-radius:50%;background:var(--bg);border:2px solid var(--fg);display:none}
.mr-stub{background:var(--ink);color:var(--white);padding:var(--s5) var(--s4);display:grid;gap:var(--s3);align-content:start}
.mr-stub .mr-h{font-size:var(--fs-28)}
.mr-stub p{color:var(--mute-d);font-size:var(--fs-14)}
.mr-reqs{padding:var(--s4);counter-reset:req}
.mr-reqs li{counter-increment:req;display:grid;grid-template-columns:var(--s6) 1fr;gap:var(--s3);padding:var(--s3) 0;border-bottom:2px dashed var(--bd);align-items:start}
.mr-reqs li:last-child{border:0}
.mr-reqs li::before{content:counter(req,decimal-leading-zero);font-family:var(--f-display);font-weight:800;font-size:var(--fs-28);line-height:1}
.mr-reqs b{display:block;font-family:var(--f-display);text-transform:uppercase;letter-spacing:.04em}
.mr-reqs span{color:var(--mute);font-size:var(--fs-14)}
/* why */
.mr-why-list li{display:grid;grid-template-columns:var(--s7) 1fr;gap:var(--s3);padding:var(--s4) 0;border-top:1px solid var(--bd)}
.mr-why-list li:last-child{border-bottom:1px solid var(--bd)}
.mr-num{font-family:var(--f-display);font-weight:800;font-size:var(--fs-40);line-height:1;color:var(--mute)}
.mr-why-list h3{font-size:var(--fs-20);margin-bottom:var(--s2)}
.mr-why-list p{color:var(--mute);font-size:var(--fs-14)}
/* how */
.mr-steps{position:relative;display:grid;gap:var(--s5);padding-left:var(--s6)}
.mr-line{position:absolute;left:15px;top:0;bottom:0;width:2px;background:var(--bd)}
.mr-line i{display:block;width:100%;height:100%;background:var(--fg);transform-origin:top;transform:scaleY(var(--p,0))}
.mr-step{position:relative}
.mr-step::before{content:attr(data-n);position:absolute;left:calc(var(--s6) * -1);top:0;width:32px;height:32px;display:grid;place-items:center;background:var(--fg);color:var(--bg);font-family:var(--f-display);font-weight:800;font-size:var(--fs-14);clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))}
.mr-step h3{font-size:var(--fs-20);margin-bottom:var(--s2)}
.mr-step p{color:var(--mute);font-size:var(--fs-14);max-width:360px}
/* about */
.mr-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--s4);margin-top:var(--s5)}
.mr-stats b{display:block;font-family:var(--f-display);font-weight:800;font-size:var(--fs-40);line-height:1}
.mr-stats span{font-size:var(--fs-12);letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.mr-copy{display:grid;gap:var(--s3);color:var(--mute)}
.mr-copy strong{color:var(--fg)}
/* testimonials */
.mr-tgrid{display:grid;gap:var(--s4)}
.mr-quote{background:var(--tint);padding:var(--s4);display:grid;gap:var(--s3);align-content:space-between}
.mr-quote.mr-big{background:var(--ink);color:var(--white)}
.mr-quote.mr-big .mr-qmeta span{color:var(--mute-d)}
.mr-quote.mr-big blockquote{font-size:var(--fs-20)}
.mr-stars{display:flex;gap:2px}
.mr-quote blockquote{font-size:var(--fs-16)}
.mr-qwho{display:flex;gap:var(--s3);align-items:center}
.mr-qwho img{width:48px;height:48px;object-fit:cover;filter:grayscale(1)}
.mr-qmeta b{display:block;font-family:var(--f-display)}
.mr-qmeta span{font-size:var(--fs-12);color:var(--mute)}
/* faq */
.mr-faq{border-top:2px solid var(--fg)}
.mr-q{border-bottom:1px solid var(--bd)}
.mr-q button{width:100%;min-height:64px;background:none;border:0;display:flex;justify-content:space-between;align-items:center;gap:var(--s3);text-align:left;cursor:pointer;font-family:var(--f-display);font-weight:700;font-size:var(--fs-16)}
.mr-q button svg{transition:transform var(--dur) var(--ease)}
.mr-q button[aria-expanded="true"] svg{transform:rotate(45deg)}
.mr-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease)}
.mr-a>div{overflow:hidden}
.mr-a.mr-open{grid-template-rows:1fr}
.mr-a p{padding-bottom:var(--s4);color:var(--mute);max-width:640px}
/* contact */
.mr-info{display:grid;gap:var(--s3)}
.mr-info li{display:flex;gap:var(--s3);align-items:flex-start;font-size:var(--fs-14)}
.mr-info b{display:block;font-family:var(--f-display);text-transform:uppercase;font-size:var(--fs-12);letter-spacing:.14em;color:var(--mute)}
.mr-social{display:flex;gap:var(--s2)}
.mr-social a{width:44px;height:44px;display:grid;place-items:center;background:var(--tint);transition:background var(--dur) var(--ease)}
.mr-social a:hover{background:var(--bd)}
.mr-map{height:320px;margin-top:var(--s5);border:2px solid var(--fg);box-shadow:var(--shadow-2);background:var(--tint);position:relative;z-index:0}
.mr-map .leaflet-tile-pane{filter:grayscale(1) contrast(1.05)}
.mr-pin{background:none;border:0}
.mr-form{display:grid;gap:var(--s3);background:var(--white);color:var(--ink);padding:var(--s5);box-shadow:var(--shadow-2)}
.mr-form h3{font-size:var(--fs-28)}
.mr-field{display:grid;gap:var(--s2)}
.mr-field label{font-size:var(--fs-12);font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--ink)}
.mr-field input,.mr-field select,.mr-field textarea{min-height:48px;padding:var(--s2) var(--s3);background:var(--ink);color:var(--white);border:2px solid var(--ink);border-radius:var(--r);width:100%}
.mr-field textarea{min-height:120px;resize:vertical}.mr-field option{background:var(--white);color:var(--ink)}
.mr-field input::placeholder,.mr-field textarea::placeholder{color:var(--mute-d)}
.mr-field input:focus-visible,.mr-field select:focus-visible,.mr-field textarea:focus-visible{outline:3px solid var(--white);outline-offset:2px;border-color:var(--white)}
.mr-contact-img{aspect-ratio:16/9;margin-bottom:var(--s5)}
/* footer */
.mr-foot{padding:var(--s7) 0 var(--s5)}
.mr-foot-g{display:grid;gap:var(--s5)}
.mr-foot h4{font-family:var(--f-display);font-size:var(--fs-12);letter-spacing:.2em;text-transform:uppercase;color:var(--mute);margin-bottom:var(--s3)}
.mr-foot li{margin-bottom:var(--s2);font-size:var(--fs-14)}
.mr-foot li a{display:inline-block;padding:var(--s1) 0;color:var(--mute-d);transition:color var(--dur) var(--ease)}
.mr-foot li a:hover{color:var(--white)}
.mr-copy-r{margin-top:var(--s6);padding-top:var(--s4);border-top:1px solid var(--bd);font-size:var(--fs-12);color:var(--mute)}
@media(min-width:768px){
 .mr-root{--gut:var(--s5)}
 .mr-card{flex-basis:320px}
 .mr-card:nth-child(even){margin-top:var(--s5)}
 .mr-trust{grid-template-columns:repeat(4,1fr)}
 .mr-sh h2{font-size:var(--fs-64)}
 .mr-steps{grid-template-columns:repeat(4,1fr);padding:var(--s6) 0 0;gap:var(--s4)}
 .mr-line{left:0;right:0;top:15px;bottom:auto;width:auto;height:2px}
 .mr-line i{transform-origin:left;transform:scaleX(var(--p,0))}
 .mr-step::before{left:0;top:calc(var(--s6) * -1)}
 .mr-tgrid{grid-template-columns:repeat(6,1fr)}
 .mr-quote{grid-column:span 3}.mr-quote.mr-big{grid-column:span 6}
 .mr-foot-g{grid-template-columns:2fr 1fr 1fr}
 .mr-ticket{grid-template-columns:260px 1fr}
 .mr-ticket::before,.mr-ticket::after{display:block;top:-13px;left:248px}
 .mr-ticket::after{top:auto;bottom:-13px}
 .mr-stub{border-right:2px dashed var(--white)}
}
@media(min-width:1024px){
 .mr-root{--pad-y:var(--s8)}
 .mr-links,.mr-navcta{display:flex}.mr-burger{display:none}
 .mr-hero h1{font-size:var(--fs-96)}
 .mr-hero>.mr-wrap{min-height:calc(100svh - 56px);padding:var(--s8) var(--gut)}
 .mr-split{grid-template-columns:repeat(12,1fr);gap:var(--s6)}
 .mr-c5{grid-column:span 5}.mr-c6{grid-column:span 6}.mr-c7{grid-column:span 7}.mr-c4{grid-column:span 4}.mr-c8{grid-column:span 8}
 .mr-quote{grid-column:span 2}.mr-quote.mr-big{grid-column:span 4}
 .mr-map{height:360px}
}
@media(prefers-reduced-motion:reduce){
 .mr-root *,.mr-root *::before,.mr-root *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
 .mr-reveal{opacity:1;transform:none}
}
`;

// ===== TYPES + DATA =====
type Cat = "scooter" | "underbone" | "big bike";
interface Bike { id: string; name: string; cat: Cat; cc: number; trans: string; fuel: string; rate: number; desc: string; more: string }
interface Quote { id: keyof typeof SITE_IMAGES; name: string; bike: string; length: string; text: string }

const BIKES: Bike[] = [
  { id: "honda-click", name: "Honda Click 160", cat: "scooter", cc: 157, trans: "Automatic", fuel: "Gasoline", rate: 700, desc: "Easy city runner with under-seat storage. Good for first-time renters and daily commutes.", more: "Fuel tank 5.5 L. Deposit PHP 3,000. 150 km per day included. One helmet and phone holder included." },
  { id: "yamaha-nmax", name: "Yamaha NMAX 155", cat: "scooter", cc: 155, trans: "Automatic", fuel: "Gasoline", rate: 900, desc: "Comfortable for two on longer rides. Wide seat, big storage, and a windscreen.", more: "Fuel tank 7.1 L. Deposit PHP 3,000. 150 km per day included. Top box available as an add-on." },
  { id: "yamaha-sniper", name: "Yamaha Sniper 155", cat: "underbone", cc: 155, trans: "6-speed manual", fuel: "Gasoline", rate: 800, desc: "Light and quick through traffic. For riders who are comfortable with a clutch.", more: "Fuel tank 4.2 L. Deposit PHP 3,000. 150 km per day included. Manual license experience required." },
  { id: "suzuki-raider", name: "Suzuki Raider R150 Fi", cat: "underbone", cc: 147, trans: "6-speed manual", fuel: "Gasoline", rate: 800, desc: "Reliable fuel-injected underbone that sips fuel. Our pick for day trips to Tagaytay and Batangas.", more: "Fuel tank 4.0 L. Deposit PHP 3,000. 150 km per day included. Rain gear included." },
  { id: "re-himalayan", name: "Royal Enfield Himalayan 411", cat: "big bike", cc: 411, trans: "5-speed manual", fuel: "Gasoline", rate: 2200, desc: "Upright and stable on rough or broken roads. Built for multi-day trips outside the city.", more: "Fuel tank 15 L. Deposit PHP 10,000. 200 km per day included. Riders must hold a valid license for over 400cc." },
  { id: "kawasaki-versys", name: "Kawasaki Versys 650", cat: "big bike", cc: 649, trans: "6-speed manual", fuel: "Gasoline", rate: 3500, desc: "Touring bike with wind protection and plenty of power for highway stretches.", more: "Fuel tank 21 L. Deposit PHP 10,000. 200 km per day included. Riding experience on 600cc+ required." },
];

const QUOTES: Quote[] = [
  { id: "testimonial1", name: "Marco Villanueva", bike: "Honda Click 160", length: "5 days", text: "Picked up at 8:30, was on the road by 8:45. Helmet fit properly, bike was clean, and the deposit came back the same afternoon I returned it." },
  { id: "testimonial2", name: "Hannah Becker", bike: "Yamaha NMAX 155", length: "2 weeks", text: "Visiting from Germany. They checked my passport and license, explained the fuel policy, and answered messages quickly." },
  { id: "testimonial3", name: "Joel Santos", bike: "Royal Enfield Himalayan", length: "4 days", text: "Rode to Batangas and back. The bike handled the rough stretches well and the shop sent a number to call if anything came up." },
  { id: "testimonial4", name: "Ana Reyes", bike: "Suzuki Raider R150", length: "1 month", text: "I rent monthly for work. The rate is fair, they service the bike between rentals, and there are no surprise charges." },
];

const FAQS = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Bring your passport, a valid driver's license from your home country (an International Driving Permit helps), and the security deposit." },
  { q: "What happens if the bike breaks down?", a: "Call the shop number on your rental sheet. We give roadside guidance and, within Metro Manila and nearby provinces, send a replacement or pick-up. Breakdowns from normal wear are not charged to you." },
  { q: "Can I take the motorcycle on a ferry?", a: "Yes, for routes we have cleared, such as Batangas to Mindoro. Tell us before you leave so we can note it on your rental sheet and give you the right tips." },
  { q: "What if I return late?", a: "There is a one-hour grace period. After that, each extra hour is charged at 15% of the daily rate, up to a full extra day." },
  { q: "Is there a mileage limit?", a: "150 km per day for scooters and underbones, 200 km per day for big bikes. Extra kilometers are PHP 5 each. Weekly and monthly rentals use the same daily limit averaged over the period." },
  { q: "How do I get my deposit back?", a: "We inspect the bike with you at return. If there is no new damage and the fuel level matches pickup, the deposit is refunded on the spot by cash or e-wallet." },
  { q: "What is the fuel policy?", a: "Same level as pickup. We photograph the fuel gauge with you at handover. If it comes back lower, we refill it and charge the pump price plus PHP 100." },
];

const NAV = [
  { id: "top", label: "Home" }, { id: "motorcycles", label: "Our Motorcycles" }, { id: "rates", label: "Rates & Requirements" },
  { id: "how", label: "How It Works" }, { id: "about", label: "About Us" }, { id: "contact", label: "Contact" },
];

// ===== LEAFLET MINIMAL TYPES =====
interface LMap { setView(c: [number, number], z: number): LMap; remove(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LLib {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap;
  tileLayer(u: string, o: { attribution: string; maxZoom: number }): { addTo(m: LMap): unknown };
  marker(c: [number, number], o: { icon: unknown }): LMarker;
  divIcon(o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
}

// ===== HOOKS =====
// Fires once when the element enters the viewport.
function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

// Scroll progress (0..1) of an element through the viewport.
function useProgress(ref: RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (window.innerHeight * 0.8 - r.top) / r.height)));
    };
    const id = requestAnimationFrame(f);
    window.addEventListener("scroll", f, { passive: true });
    return () => { cancelAnimationFrame(id); window.removeEventListener("scroll", f); };
  }, [ref]);
  return p;
}

// ===== ICONS (one stroke weight, 24px grid) =====
type IconName = "helmet" | "key" | "fuel" | "license" | "calendar" | "pin" | "wrench" | "shield" | "phone" | "mail" | "clock" | "check" | "star" | "arrow" | "menu" | "close" | "plus" | "facebook" | "instagram";
const PATHS: Record<IconName, string> = {
  helmet: "M3 15a9 9 0 0 1 18 0v3H10l-2-3H3zM10 11h11",
  key: "M7 15a4 4 0 1 1 3.5-6H21v3h-2v2h-3v-2h-5.5A4 4 0 0 1 7 15z",
  fuel: "M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M4 20h11M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3M7 8h5",
  license: "M3 6h18v12H3zM7 11h5M7 14h3M15 10h3v4h-3z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  wrench: "M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9a4 4 0 0 1-2-2z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  check: "M5 12l5 5 9-10",
  star: "M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  facebook: "M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z",
  instagram: "M4 4h16v16H4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01",
};
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg className="mr-ico" width={size} height={size} viewBox="0 0 24 24" fill={name === "star" ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.75} strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

// ===== SMALL HELPERS =====
function go(e: MouseEvent, id: string) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function Btn({ to, variant = "primary", children, arrow = true, onGo }: { to: string; variant?: "primary" | "secondary" | "link"; children: ReactNode; arrow?: boolean; onGo?: () => void }) {
  return (
    <a href={`#${to}`} className={`mr-btn mr-btn-${variant}${variant === "link" ? "" : " mr-cut"}`} onClick={(e) => { go(e, to); if (onGo) onGo(); }}>
      {children}{arrow && <Icon name="arrow" size={18} />}
    </a>
  );
}

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={`mr-reveal${seen ? " mr-in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</div>;
}

function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 1400;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}

function SectionHeader({ n, eyebrow, title, intro }: { n: string; eyebrow: string; title: string; intro: string }) {
  return (
    <Reveal>
      <div className="mr-sh">
        <span className="mr-eyebrow">{n} / {eyebrow}</span>
        <h2 className="mr-h">{title}</h2>
        <p>{intro}</p>
      </div>
    </Reveal>
  );
}

const peso = (n: number) => `PHP ${n.toLocaleString("en-US")}`;

// ===== LOADER (first load) =====
function Loader({ done }: { done: boolean }) {
  return (
    <div className={`mr-loader${done ? " mr-loader-out" : ""}`} role="status" aria-label="Loading DG Moto Tours" aria-hidden={done}>
      <img src={LOGO.url} width={144} height={144} alt="DG Moto Tours logo" decoding="async" />
      <div className="mr-loadbar"><i /></div>
      <p>Getting the keys ready</p>
    </div>
  );
}

// ===== NAVBAR =====
function Nav() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setCompact(window.scrollY > 24);
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("keydown", k); };
  }, []);
  return (
    <header className={`mr-nav mr-dark${compact ? " mr-nav-c" : ""}`}>
      <div className="mr-wrap mr-nav-in">
        <a href="#top" onClick={(e) => go(e, "top")} aria-label="DG Moto Tours, back to top">
          <img className="mr-logo" src={LOGO.url} width={48} height={48} alt="DG Moto Tours logo" decoding="async" />
        </a>
        <nav aria-label="Main" className="mr-links">
          {NAV.map((l) => <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)}>{l.label}</a>)}
        </nav>
        <div className="mr-navcta"><Btn to="contact">Contact Us</Btn></div>
        <button className="mr-burger" aria-label="Open menu" aria-expanded={open} aria-controls="mr-drawer" onClick={() => setOpen(true)}><Icon name="menu" size={24} /></button>
      </div>
      <div className={`mr-scrim${open ? " mr-open" : ""}`} onClick={() => setOpen(false)} />
      <div id="mr-drawer" className={`mr-drawer${open ? " mr-open" : ""}`}>
        <button className="mr-burger" style={{ alignSelf: "flex-end" }} aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="close" size={24} /></button>
        {NAV.map((l) => <a key={l.id} className="mr-dl" href={`#${l.id}`} onClick={(e) => { go(e, l.id); setOpen(false); }}>{l.label}</a>)}
        <div style={{ marginTop: "var(--s4)" }}><Btn to="contact" onGo={() => setOpen(false)}>Contact Us</Btn></div>
      </div>
    </header>
  );
}

// ===== HERO =====
function Hero() {
  const imgRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = () => { if (imgRef.current) imgRef.current.style.setProperty("--py", `${Math.min(window.scrollY, 600) * 0.06}px`); };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const facts: { i: IconName; t: string }[] = [
    { i: "helmet", t: "Helmet included" }, { i: "shield", t: "No hidden fees" },
    { i: "clock", t: "Pickup from 8 AM" }, { i: "key", t: "Daily rates from PHP 700" },
  ];
  return (
    <section id="top" className="mr-sec mr-hero mr-dark" aria-labelledby="mr-h1">
      <div className="mr-hero-bg" ref={imgRef} aria-hidden="true"><img src={SITE_IMAGES.hero.url} alt="" width={1600} height={900} loading="eager" fetchPriority="high" decoding="async" /></div>
      <div className="mr-wrap">
        <span className="mr-eyebrow">Motorcycle rental / Las Piñas, Metro Manila</span>
        <h1 id="mr-h1" className="mr-h" style={{ marginTop: "var(--s3)" }}>Rent a bike.<span>Ride the south.</span></h1>
        <div className="mr-hero-sub">
          <p>Scooters, underbones and big bikes rented by the day, week or month. Helmet included, deposit refunded at return, and a real person at the key desk.</p>
          <div className="mr-cta"><Btn to="motorcycles">View Our Motorcycles</Btn><Btn to="rates" variant="secondary">Rates &amp; Requirements</Btn></div>
        </div>
        <ul className="mr-trust">{facts.map((f) => <li key={f.t}><Icon name={f.i} />{f.t}</li>)}</ul>
      </div>
    </section>
  );
}

// ===== FEATURED MOTORCYCLES =====
function Fleet() {
  const [cat, setCat] = useState<"all" | Cat>("all");
  const [open, setOpen] = useState<string | null>(null);
  const list = BIKES.filter((b) => cat === "all" || b.cat === cat);
  const cats: ("all" | Cat)[] = ["all", "scooter", "underbone", "big bike"];
  return (
    <section id="motorcycles" className="mr-sec mr-light" aria-labelledby="mr-fleet">
      <div className="mr-wrap">
        <SectionHeader n="01" eyebrow="The fleet" title="Our Motorcycles" intro="Every bike is serviced between rentals and handed over with a full checklist. Daily rates shown; weekly and monthly rates are lower." />
        <h3 id="mr-fleet" className="mr-eyebrow" style={{ display: "none" }}>Filter</h3>
        <div className="mr-chips" role="group" aria-label="Filter motorcycles by category">
          {cats.map((c) => <button key={c} className="mr-chip mr-cut" aria-pressed={cat === c} onClick={() => setCat(c)}>{c === "all" ? "All bikes" : c}</button>)}
        </div>
        <div className="mr-strip" tabIndex={0} aria-label="Motorcycle list, scroll sideways">
          {list.map((b) => (
            <article key={b.id} className="mr-card mr-cut">
              <div className="mr-card-img">
                <img src={MOTORCYCLE_IMAGES[b.id].url} alt={`${b.name} ${b.cat} available for rental`} width={640} height={480} loading="lazy" decoding="async" />
                <span className="mr-tag mr-cut">{peso(b.rate)} / day</span>
              </div>
              <div className="mr-card-b">
                <div><span className="mr-cat">{b.cat}</span><h3 className="mr-h">{b.name}</h3></div>
                <div className="mr-specs"><div><b>{b.cc} cc</b><span>Engine</span></div><div><b>{b.trans}</b><span>Gearbox</span></div><div><b>{b.fuel}</b><span>Fuel</span></div></div>
                <p>{b.desc}</p>
                <div className={`mr-more${open === b.id ? " mr-open" : ""}`}><div><p id={`mr-more-${b.id}`}>{b.more}</p></div></div>
                <div className="mr-card-act">
                  <button className="mr-btn mr-btn-link" aria-expanded={open === b.id} aria-controls={`mr-more-${b.id}`} onClick={() => setOpen(open === b.id ? null : b.id)}>{open === b.id ? "Hide Details" : "View Details"}</button>
                  <Btn to="contact" variant="secondary">Ask About This Bike</Btn>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== RATES (receipt) =====
function Rates() {
  const rows = [
    { c: "Scooter", d: 700, w: 4400, m: 16000, s: "Click, NMAX" }, { c: "Underbone", d: 800, w: 5000, m: 18500, s: "Sniper, Raider" }, { c: "Big bike", d: 2200, w: 14000, m: 52000, s: "Himalayan, Versys" },
  ];
  const incl = ["Full-face or open-face helmet", "Basic roadside assistance call line", "150 km/day (200 km/day on big bikes)", "Phone holder", "Rain gear (jacket or poncho)", "Pre-ride walkthrough and fuel photo"];
  const addons = [["Extra helmet", "PHP 100/day"], ["Top box", "PHP 150/day"], ["Delivery within Las Piñas", "PHP 300"], ["Delivery outside Las Piñas", "From PHP 500"]];
  return (
    <section id="rates" className="mr-sec mr-alt" aria-labelledby="mr-rates">
      <div className="mr-wrap">
        <SectionHeader n="02" eyebrow="Rates" title="Rates & What's Included" intro="Straight pricing, listed like a receipt. Longer rentals get a lower daily average." />
        <div className="mr-split">
          <div className="mr-c7">
            <Reveal>
              <div className="mr-receipt" role="table" aria-label="Rental rates by category">
                <div className="mr-rc-h" id="mr-rates"><span>DG Moto Tours</span><span>Rate card</span></div>
                <div className="mr-rc-row mr-th" role="row"><span>Category</span><span>Day</span><span>Week</span><span>Month</span></div>
                {rows.map((r) => (
                  <div className="mr-rc-row" role="row" key={r.c}>
                    <span><b>{r.c}</b><small>{r.s}</small></span><span>{peso(r.d)}</span>
                    <span>{peso(r.w)}<small>save {Math.round((1 - r.w / (r.d * 7)) * 100)}%</small></span>
                    <span>{peso(r.m)}<small>save {Math.round((1 - r.m / (r.d * 30)) * 100)}%</small></span>
                  </div>
                ))}
                <div className="mr-rc-note">
                  <span><b>Fuel:</b> return at the pickup level. Short returns are refilled at pump price plus PHP 100.</span>
                  <span><b>Late return:</b> 1-hour grace, then 15% of the daily rate per extra hour.</span>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="mr-c5">
            <Reveal delay={100}>
              <h3 className="mr-h mr-h3">Included</h3>
              <ul className="mr-check">{incl.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
              <div className="mr-addons"><h3 className="mr-h mr-h3">Add-ons</h3><ul>{addons.map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul></div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS (ticket) =====
function Requirements() {
  const items = [
    ["Valid driver's license", "Must be at least 18 years old with a license valid for the bike class. Big bikes need a license for over 400cc."],
    ["Government-issued ID", "Any valid Philippine ID. We take a photo for the rental sheet."],
    ["Passport (foreign guests)", "Bring your passport and your home license. An International Driving Permit is recommended."],
    ["Security deposit", "PHP 3,000 for scooters and underbones, PHP 10,000 for big bikes. Refunded at return after inspection."],
    ["Payment methods", "Cash, GCash, Maya, or bank transfer. Rental is paid at pickup."],
    ["Return condition", "Same fuel level, no new damage, helmet and keys returned. Traffic fines during the rental are the renter's."],
  ];
  return (
    <section id="requirements" className="mr-sec mr-light" aria-labelledby="mr-req">
      <div className="mr-wrap">
        <SectionHeader n="03" eyebrow="Requirements" title="Rental Terms" intro="Bring these on pickup day and you're set. Photos of your documents are fine for the inquiry; originals are checked at the shop." />
        <Reveal>
          <div className="mr-ticket">
            <div className="mr-stub"><Icon name="license" size={32} /><h3 className="mr-h" id="mr-req">Pickup checklist</h3><p>Print or screenshot this list. Ticket valid for every DG Moto Tours rental.</p></div>
            <ol className="mr-reqs">{items.map(([t, d]) => <li key={t}><div><b>{t}</b><span>{d}</span></div></li>)}</ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ===== WHY CHOOSE US =====
function WhyUs() {
  const pts = [
    ["Affordable rates", "Daily rates from PHP 700, with weekly and monthly discounts of up to 25%."],
    ["Well-maintained motorcycles", "Oil, brakes, tires and chain are checked between every rental."],
    ["Easy process", "Send an inquiry, confirm with the shop, and pick up. Fifteen minutes at the desk."],
    ["Flexible rental options", "One day, one month, or somewhere in between. Delivery is available."],
    ["Customer support", "A phone number that gets answered, from first pickup to return."],
  ];
  return (
    <section className="mr-sec mr-dark" aria-labelledby="mr-why">
      <div className="mr-wrap mr-split" style={{ alignItems: "start" }}>
        <div className="mr-c5">
          <Reveal>
            <div className="mr-photo mr-cut" style={{ aspectRatio: "4/5" }}><img src={SITE_IMAGES.whyUs.url} alt="Rider with a helmet on a rented motorcycle on an open road" width={800} height={1000} loading="lazy" decoding="async" /></div>
          </Reveal>
        </div>
        <div className="mr-c7">
          <SectionHeader n="04" eyebrow="Why DG" title="Why Renters Come Back" intro="No upsell, no fine print surprises. Just working bikes and clear terms." />
          <h3 id="mr-why" style={{ display: "none" }}>Reasons</h3>
          <ul className="mr-why-list">{pts.map(([t, d], i) => <li key={t}><span className="mr-num">0{i + 1}</span><Reveal delay={i * 60}><h3 className="mr-h">{t}</h3><p>{d}</p></Reveal></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
function How() {
  const ref = useRef<HTMLDivElement | null>(null);
  const p = useProgress(ref);
  const steps = [["Choose your motorcycle", "Browse the fleet and pick a bike that fits your route and license."], ["Send us an inquiry", "Tell us the bike and your dates through the form or by phone."], ["Confirm details with the shop", "We confirm rates, deposit and documents with you directly."], ["Pick up your motorcycle", "Bring your documents, do the walkthrough, take the key, and ride."]];
  return (
    <section id="how" className="mr-sec mr-light" aria-labelledby="mr-how">
      <div className="mr-wrap">
        <SectionHeader n="05" eyebrow="The process" title="How It Works" intro="Four steps from browsing to riding. Everything is confirmed with the shop, not an automated system." />
        <h3 id="mr-how" style={{ display: "none" }}>Steps</h3>
        <div className="mr-steps" ref={ref}>
          <div className="mr-line" aria-hidden="true"><i style={{ "--p": p } as CSSProperties} /></div>
          {steps.map(([t, d], i) => <div key={t} className="mr-step" data-n={i + 1}><Reveal delay={i * 80}><h3 className="mr-h">{t}</h3><p>{d}</p></Reveal></div>)}
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section id="about" className="mr-sec mr-dark" aria-labelledby="mr-about">
      <div className="mr-wrap">
        <SectionHeader n="06" eyebrow="About us" title="About DG Moto Tours" intro="A small rental shop in Las Piñas run by riders." />
        <h3 id="mr-about" style={{ display: "none" }}>Our story</h3>
        <div className="mr-split">
          <div className="mr-c6"><Reveal><div className="mr-photo mr-cut"><img src={SITE_IMAGES.about.url} alt="Rental motorcycles lined up in the DG Moto Tours garage" width={1200} height={900} loading="lazy" decoding="async" /></div></Reveal></div>
          <div className="mr-c6">
            <Reveal delay={100}>
              <div className="mr-copy">
                <p><strong>We started with two scooters and a borrowed garage.</strong> Friends kept asking to borrow ours for weekend rides, so we made it a proper rental with proper paperwork.</p>
                <p>Today we rent to tourists, commuters, and weekend riders. We keep the bikes maintained, the terms short, and the key handover personal.</p>
                <p><strong>Our commitment:</strong> a clean, safe bike, honest pricing, and someone to call when you need us.</p>
              </div>
              <div className="mr-stats">
                <div><b><Counter to={24} /></b><span>Bikes in fleet</span></div>
                <div><b><Counter to={3800} suffix="+" /></b><span>Happy renters</span></div>
                <div><b><Counter to={8} /></b><span>Years operating</span></div>
                <div><b><Counter to={4.9} decimals={1} /></b><span>Average rating</span></div>
              </div>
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
    <section className="mr-sec mr-light" aria-labelledby="mr-test">
      <div className="mr-wrap">
        <SectionHeader n="07" eyebrow="Reviews" title="From Our Renters" intro="Tourists, commuters and weekend riders, in their words." />
        <h3 id="mr-test" style={{ display: "none" }}>Reviews</h3>
        <div className="mr-tgrid">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} delay={i * 80} className={`mr-quote mr-cut${i === 0 ? " mr-big" : ""}`}>
              <div className="mr-stars" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" size={16} />)}</div>
              <blockquote>{q.text}</blockquote>
              <div className="mr-qwho">
                <img src={SITE_IMAGES[q.id].url} alt={`Portrait of ${q.name}`} width={48} height={48} loading="lazy" decoding="async" />
                <div className="mr-qmeta"><b>{q.name}</b><span>{q.bike} / {q.length}</span></div>
              </div>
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
    <section className="mr-sec mr-alt" aria-labelledby="mr-faq">
      <div className="mr-wrap mr-split">
        <div className="mr-c4"><SectionHeader n="08" eyebrow="FAQ" title="Before You Ask" intro="The questions renters ask us most." /></div>
        <div className="mr-c8">
          <h3 id="mr-faq" style={{ display: "none" }}>Questions</h3>
          <div className="mr-faq">
            {FAQS.map((f, i) => (
              <div className="mr-q" key={f.q}>
                <h4><button aria-expanded={open === i} aria-controls={`mr-a-${i}`} id={`mr-qb-${i}`} onClick={() => setOpen(open === i ? null : i)}>{f.q}<Icon name="plus" /></button></h4>
                <div className={`mr-a${open === i ? " mr-open" : ""}`} id={`mr-a-${i}`} role="region" aria-labelledby={`mr-qb-${i}`}><div><p>{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== CONTACT + LEAFLET MAP =====
function MapBox() {
  const holder = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let cancelled = false;
    const getL = () => (window as unknown as { L?: LLib }).L;
    const init = () => {
      const L = getL();
      const el = holder.current;
      if (!L || !el || cancelled || map) return;
      map = L.map(el, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
      const icon = L.divIcon({
        html: '<svg width="36" height="44" viewBox="0 0 24 30" aria-hidden="true"><path d="M12 29s9-8 9-16A9 9 0 0 0 3 13c0 8 9 16 9 16z" style="fill:var(--ink)"/><circle cx="12" cy="13" r="3.5" style="fill:var(--white)"/></svg>',
        className: "mr-pin", iconSize: [36, 44], iconAnchor: [18, 44], popupAnchor: [0, -40],
      });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup(`<strong>${MAP_CONFIG.markerLabel}</strong><br/>Alabang-Zapote Rd, Pamplona Tres, Las Piñas City`).openPopup();
    };
    if (!document.getElementById("mr-leaflet-css")) {
      const link = document.createElement("link");
      link.id = "mr-leaflet-css"; link.rel = "stylesheet"; link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }
    const existing = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if (getL()) init();
    else if (existing) existing.addEventListener("load", init);
    else {
      const s = document.createElement("script");
      s.id = "mr-leaflet-js"; s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; s.onload = init;
      document.body.appendChild(s);
    }
    return () => { cancelled = true; if (map) { map.remove(); map = null; } };
  }, []);
  return <div ref={holder} className="mr-map mr-cut" role="region" aria-label="Map showing the DG Moto Tours pickup shop in Las Piñas" />;
}

function Contact() {
  return (
    <section id="contact" className="mr-sec mr-dark" aria-labelledby="mr-contact">
      <div className="mr-wrap">
        <SectionHeader n="09" eyebrow="Contact" title="Contact & Pickup" intro="Send an inquiry with the bike and dates you have in mind. We reply the same day, usually within a few hours." />
        <h3 id="mr-contact" style={{ display: "none" }}>Details</h3>
        <div className="mr-split">
          <div className="mr-c6">
            <div className="mr-photo mr-cut mr-contact-img"><img src={SITE_IMAGES.contact.url} alt="DG Moto Tours pickup point with rental motorcycles parked out front" width={1200} height={675} loading="lazy" decoding="async" /></div>
            <ul className="mr-info">
              <li><Icon name="pin" /><span><b>Address</b>Alabang-Zapote Road, Pamplona Tres, Las Piñas City, Metro Manila</span></li>
              <li><Icon name="phone" /><span><b>Phone</b>+63 917 000 0000</span></li>
              <li><Icon name="mail" /><span><b>Email</b>hello@dgmototours.ph</span></li>
              <li><Icon name="clock" /><span><b>Pickup and return hours</b>Daily, 8:00 AM to 7:00 PM</span></li>
              <li className="mr-social"><a href={SOCIALS.facebook} aria-label="DG Moto Tours on Facebook"><Icon name="facebook" /></a><a href={SOCIALS.instagram} aria-label="DG Moto Tours on Instagram"><Icon name="instagram" /></a></li>
            </ul>
            <MapBox />
          </div>
          <div className="mr-c6">
            <form className="mr-form mr-cut" aria-label="Rental inquiry form" style={{ color: "var(--ink)" }}>
              <h3 className="mr-h">Send an inquiry</h3>
              <div className="mr-field"><label htmlFor="mr-name">Full name</label><input id="mr-name" name="name" type="text" placeholder="Juan Dela Cruz" autoComplete="name" /></div>
              <div className="mr-field"><label htmlFor="mr-email">Email</label><input id="mr-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" /></div>
              <div className="mr-field"><label htmlFor="mr-phone">Phone number</label><input id="mr-phone" name="phone" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></div>
              <div className="mr-field"><label htmlFor="mr-bike">Motorcycle of interest</label>
                <select id="mr-bike" name="bike" defaultValue="">
                  <option value="" disabled>Choose a motorcycle</option>
                  {BIKES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div className="mr-field"><label htmlFor="mr-period">Rental period</label><input id="mr-period" name="period" type="text" placeholder="3 days, starting Dec 12" /></div>
              <div className="mr-field"><label htmlFor="mr-msg">Message or question</label><textarea id="mr-msg" name="message" placeholder="Pickup time, license type, add-ons, or any questions" /></div>
              <button type="button" className="mr-btn mr-btn-primary mr-cut" style={{ background: "var(--ink)", color: "var(--white)" }}>Send Inquiry<Icon name="arrow" size={18} /></button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="mr-sec mr-foot mr-dark">
      <div className="mr-wrap">
        <div className="mr-foot-g">
          <div>
            <img src={LOGO.url} width={64} height={64} alt="DG Moto Tours logo" loading="lazy" decoding="async" />
            <p style={{ color: "var(--mute)", fontSize: "var(--fs-14)", marginTop: "var(--s3)", maxWidth: 320 }}>Motorcycle rentals in Las Piñas. Daily, weekly and monthly.</p>
          </div>
          <div><h4>Navigate</h4><ul>{NAV.map((l) => <li key={l.id}><a href={`#${l.id}`} onClick={(e) => go(e, l.id)}>{l.label}</a></li>)}</ul></div>
          <div><h4>Contact</h4><ul><li><a href="#contact" onClick={(e) => go(e, "contact")}>+63 917 000 0000</a></li><li><a href="#contact" onClick={(e) => go(e, "contact")}>hello@dgmototours.ph</a></li><li><a href={SOCIALS.facebook}>Facebook</a></li><li><a href={SOCIALS.instagram}>Instagram</a></li></ul></div>
        </div>
        <p className="mr-copy-r">© 2026 DG Moto Tours. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let l = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!l) { l = document.createElement("link"); l.rel = "icon"; document.head.appendChild(l); }
    l.href = LOGO.url;
    const t = window.setTimeout(() => setReady(true), 1800);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className={`mr-root ${fontDisplay.variable} ${fontBody.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader done={ready} />
      <Nav />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <Requirements />
        <WhyUs />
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