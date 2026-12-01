"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF - Motocity Rental Services ("Ride Explore Repeat")
Mark: slanted dry-brush wordmark, thin rule + spaced-caps subline, paint-swipe patches.
Colors (estimated from the logo):
  #1F4A2A forest green = actions (buttons), highlights
  #12301A deep green   = dark surfaces, text on cream
  #F1E9D6 cream        = main surface   |  #E6DCC4 plaster = alt surface
  #D8CCB4 sand         = borders, secondary buttons
Personality: rugged, relaxed, local. Style: hand-painted, earthy.
Fonts: Barlow Condensed bold italic (display, slanted like the brush) + Inter (body).
Signature motif: the paint-swipe parallelogram (clip-path) on buttons, photos, plates.
Avoid: blue/purple, neon, chrome, glass effects, racing imagery.
*/
import { useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { Barlow_Condensed, Inter } from "next/font/google";

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["700", "800"], style: ["italic"], variable: "--mr-f-display", fallback: ["Impact", "Arial Narrow", "sans-serif"] });
const body = Inter({ subsets: ["latin"], variable: "--mr-f-body", fallback: ["system-ui", "Segoe UI", "sans-serif"] });

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO = { label: "Brand logo (loading screen, navbar, footer, favicon)", url: "/motocity/logo.png" };

// ===== SITE IMAGES =====
// NOTE: only two verified Unsplash photos were available, so several slots reuse them. Swap each freely.
const SITE_IMAGES = {
  hero:    { label: "HERO - main motorcycle image at top of the page", url: "https://scontent.fmnl17-5.fna.fbcdn.net/v/t39.30808-6/858165093_122220022172792482_4824380916329042748_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1024x1025&ctp=s1024x1025&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGX2Xu0qcliftjVx2EVe93azVzIG52t6VvNXMgbna3pWwyF4RA3FAYnk1y65uFdKI32HIBsgoBcY__wDJgJuS0D&_nc_ohc=zm6UWJOREmEQ7kNvwG-WVwB&_nc_oc=Adpafa7eQ_1iRoqhcrS2F7NpuPp2JsYY6oW0dDxWeUGgZK8QPVt4kPXy5ydijBTKPC8&_nc_zt=23&_nc_ht=scontent.fmnl17-5.fna&_nc_gid=Khnpn1CLQl_nHHHjctCEng&_nc_ss=7b3a8&oh=00_AQUNl-YMtV9d-VNi_SFPLw1SqQWTCl_NEqvjCk12NG-lMQ&oe=6B13745B" },
  about:   { label: "ABOUT US - shop/garage photo", url: "https://images.unsplash.com/photo-1721983570413-66d1721aa041?auto=format&fit=crop&w=1200&q=80" },
  whyUs:   { label: "WHY CHOOSE US - side image", url: "https://images.unsplash.com/photo-1743961142759-34750c9d4308?auto=format&fit=crop&w=1200&q=80" },
  contact: { label: "CONTACT - pickup location/shop front photo", url: "https://images.unsplash.com/photo-1721983570413-66d1721aa041?auto=format&fit=crop&w=1200&q=80" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  fazzio: { label: "MOTORCYCLE - Yamaha Fazzio 125 (scooter)", url: "https://i.pinimg.com/736x/61/05/42/610542fad36a1e80c809ce74c0574860.jpg" },
  click:  { label: "MOTORCYCLE - Honda Click 125 (scooter)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  sniper: { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  adv:    { label: "MOTORCYCLE - Honda ADV 160 (big bike)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  rebel:  { label: "MOTORCYCLE - Honda Rebel 500 (big bike)", url: "https://i.pinimg.com/736x/0c/e2/12/0ce2124a975352f52d3c4e5274d057be.jpg" },
  mio:    { label: "MOTORCYCLE - Yamaha Mio i125 (scooter)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = { label: "Pickup location on the map (mock coordinates in the Philippines)", lat: 14.4445, lng: 120.9939, zoom: 15, markerLabel: "Pickup shop" };

// ===== TOKENS / CSS =====
const CSS = `
.mr-root{--mr-green:#1F4A2A;--mr-deep:#12301A;--mr-cream:#F1E9D6;--mr-plaster:#E6DCC4;--mr-sand:#D8CCB4;--mr-muted:#4A5A4C;
--mr-s1:4px;--mr-s2:8px;--mr-s3:16px;--mr-s4:24px;--mr-s5:32px;--mr-s6:48px;--mr-s7:64px;--mr-s8:96px;
--mr-t1:12px;--mr-t2:14px;--mr-t3:16px;--mr-t4:20px;--mr-t5:28px;--mr-t6:40px;--mr-t7:64px;--mr-t8:96px;
--mr-r1:4px;--mr-r2:8px;--mr-shadow:0 8px 0 -4px var(--mr-sand);--mr-ease:cubic-bezier(.2,.7,.2,1);--mr-dur:250ms;
--mr-swipe:polygon(3% 0,100% 0,97% 100%,0 100%);--mr-wrap:1200px;--mr-gut:clamp(16px,5vw,48px);
font-family:var(--mr-f-body),system-ui,sans-serif;background:var(--mr-cream);color:var(--mr-deep);line-height:1.55;font-size:var(--mr-t3);overflow-x:clip}
.mr-root *{box-sizing:border-box;margin:0}.mr-root img{display:block;max-width:100%}.mr-root ul,.mr-root ol{list-style:none;padding:0}
.mr-root a{color:inherit}.mr-root :focus-visible{outline:3px solid var(--mr-green);outline-offset:3px}
.mr-dark :focus-visible,.mr-foot :focus-visible{outline-color:var(--mr-cream)}
.mr-wrap{max-width:var(--mr-wrap);margin:0 auto;padding:0 var(--mr-gut)}.mr-sec{padding:var(--mr-s8) 0;scroll-margin-top:72px}
.mr-alt{background:var(--mr-plaster)}.mr-dark{background:var(--mr-green);color:var(--mr-cream)}.mr-sr{position:absolute;left:-9999px}
.mr-h1,.mr-h2,.mr-h3,.mr-btn,.mr-price,.mr-num{font-family:var(--mr-f-display),Impact,sans-serif;font-style:italic;font-weight:800;line-height:1;letter-spacing:-.01em}
.mr-h1{font-size:clamp(var(--mr-t7),12vw,var(--mr-t8));text-transform:uppercase}.mr-h2{font-size:clamp(var(--mr-t6),6vw,var(--mr-t7));text-transform:uppercase}.mr-h3{font-size:var(--mr-t5)}
.mr-sh{margin-bottom:var(--mr-s6);max-width:640px}.mr-eyebrow{font-size:var(--mr-t1);font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-bottom:var(--mr-s3)}.mr-sh p:last-child{margin-top:var(--mr-s3);font-size:var(--mr-t4)}
.mr-root .mr-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 var(--mr-s5);background:var(--mr-green);color:var(--mr-cream);border:0;clip-path:var(--mr-swipe);font-size:var(--mr-t4);text-transform:uppercase;text-decoration:none;cursor:pointer;transition:transform var(--mr-dur) var(--mr-ease),background var(--mr-dur)}
.mr-btn:hover{transform:translateY(-2px);background:var(--mr-deep)}.mr-root .mr-btn--2{background:var(--mr-sand);color:var(--mr-deep)}.mr-btn--2:hover{background:var(--mr-plaster)}
.mr-link{font-weight:700;text-decoration:underline;text-underline-offset:4px;background:none;border:0;min-height:44px;cursor:pointer;font-size:var(--mr-t3);color:inherit}
.mr-row{display:flex;gap:var(--mr-s3);flex-wrap:wrap;align-items:center}
.mr-loader{position:fixed;inset:0;z-index:100;display:grid;place-content:center;justify-items:center;gap:var(--mr-s4);background:var(--mr-deep);transition:opacity 400ms var(--mr-ease),visibility 400ms}
.mr-loader--done{opacity:0;visibility:hidden}.mr-loader .mr-plate{padding:var(--mr-s3) var(--mr-s5)}.mr-bar{width:200px;height:4px;background:var(--mr-green);overflow:hidden}.mr-bar::after{content:"";display:block;height:100%;width:40%;background:var(--mr-cream);animation:mr-load 1s var(--mr-ease) infinite}
@keyframes mr-load{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
.mr-plate{background:var(--mr-cream);padding:var(--mr-s2) var(--mr-s3);clip-path:var(--mr-swipe);width:fit-content}.mr-logo{height:auto;object-fit:contain;min-width:60px}
.mr-nav{position:sticky;top:0;z-index:50;background:var(--mr-cream);border-bottom:1px solid var(--mr-sand);transition:padding var(--mr-dur) var(--mr-ease)}
.mr-nav .mr-wrap{display:flex;justify-content:space-between;align-items:center;padding-top:var(--mr-s3);padding-bottom:var(--mr-s3);transition:padding var(--mr-dur) var(--mr-ease)}.mr-nav--s .mr-wrap{padding-top:var(--mr-s1);padding-bottom:var(--mr-s1)}
.mr-menu{display:flex;gap:var(--mr-s3);align-items:center}.mr-menu a:not(.mr-btn){text-decoration:none;font-size:var(--mr-t2);font-weight:500;padding:var(--mr-s3) var(--mr-s1)}.mr-menu a:not(.mr-btn):hover{text-decoration:underline}
.mr-root .mr-burger{display:none;position:relative;z-index:60;width:44px;height:44px;min-height:44px;padding:0;background:var(--mr-green)}.mr-root .mr-burger:hover{background:var(--mr-deep)}
.mr-burger-lines{position:absolute;top:50%;left:11px;width:22px;height:2px;background:var(--mr-cream);transform:translateY(-50%);transition:transform var(--mr-dur) var(--mr-ease),background var(--mr-dur) var(--mr-ease)}
.mr-burger-lines::before,.mr-burger-lines::after{content:"";position:absolute;left:0;width:22px;height:2px;background:var(--mr-cream);transition:transform var(--mr-dur) var(--mr-ease),background var(--mr-dur) var(--mr-ease)}
.mr-burger-lines::before{top:-7px}.mr-burger-lines::after{top:7px}
.mr-burger[aria-expanded=true] .mr-burger-lines{background:transparent}.mr-burger[aria-expanded=true] .mr-burger-lines::before{transform:translateY(7px) rotate(45deg)}.mr-burger[aria-expanded=true] .mr-burger-lines::after{transform:translateY(-7px) rotate(-45deg)}
.mr-root .mr-menu-close{display:none;position:absolute;top:var(--mr-s4);right:var(--mr-s4);width:44px;height:44px;background:var(--mr-green);color:var(--mr-cream);clip-path:var(--mr-swipe)}
.mr-menu-close::before,.mr-menu-close::after{content:"";position:absolute;top:50%;left:50%;width:20px;height:2px;background:currentColor;transform-origin:center}.mr-menu-close::before{transform:translate(-50%,-50%) rotate(45deg)}.mr-menu-close::after{transform:translate(-50%,-50%) rotate(-45deg)}
.mr-hero{padding:var(--mr-s7) 0 var(--mr-s6);overflow:hidden}.mr-hero .mr-wrap{display:grid;grid-template-columns:1.1fr 1fr;gap:var(--mr-s5);align-items:center}
.mr-lede{margin:var(--mr-s4) 0;max-width:34ch;font-size:var(--mr-t4)}.mr-heroimg{aspect-ratio:4/3;clip-path:polygon(12% 0,100% 0,100% 100%,0 100%);will-change:transform}
.mr-highlights{padding:var(--mr-s6) 0}
.mr-trust{display:flex;justify-content:center;gap:var(--mr-s6);flex-wrap:wrap;font-weight:600;font-size:var(--mr-t4)}.mr-trust li{display:flex;gap:var(--mr-s2);align-items:center}.mr-trust svg{color:var(--mr-sand);flex:none}
.mr-photo{position:relative;overflow:hidden;background:var(--mr-sand)}.mr-photo img{width:100%;height:100%;object-fit:cover;transition:transform 400ms var(--mr-ease)}.mr-photo::after{content:"";position:absolute;inset:0;background:var(--mr-green);mix-blend-mode:multiply;opacity:.28;pointer-events:none}
.mr-bike .mr-photo::after{background:var(--mr-deep);opacity:.34}
.mr-chips{display:flex;gap:var(--mr-s2);flex-wrap:wrap;margin-bottom:var(--mr-s5)}.mr-chip{min-height:44px;padding:0 var(--mr-s4);border:2px solid var(--mr-green);background:none;color:var(--mr-deep);font:600 var(--mr-t2) var(--mr-f-body),sans-serif;text-transform:capitalize;cursor:pointer;clip-path:var(--mr-swipe)}.mr-chip[aria-pressed=true]{background:var(--mr-green);color:var(--mr-cream)}
.mr-strip{display:flex;gap:var(--mr-s5);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:var(--mr-s3);scrollbar-width:thin;scrollbar-color:var(--mr-green) var(--mr-sand)}
.mr-strip::-webkit-scrollbar{height:10px}.mr-strip::-webkit-scrollbar-track{background:var(--mr-sand);border-radius:99px}.mr-strip::-webkit-scrollbar-thumb{background:var(--mr-green);border-radius:99px}.mr-strip::-webkit-scrollbar-thumb:hover{background:var(--mr-deep)}
.mr-bike{flex:0 0 min(320px,80vw);scroll-snap-align:start;display:grid;gap:var(--mr-s2);align-content:start;transition:transform var(--mr-dur) var(--mr-ease)}.mr-bike:nth-child(even){margin-top:var(--mr-s5)}.mr-bike:hover{transform:translateY(-6px)}.mr-bike:hover img{transform:scale(1.05)}
.mr-bike .mr-photo{aspect-ratio:4/3;clip-path:var(--mr-swipe)}.mr-tag{position:absolute;top:var(--mr-s2);left:var(--mr-s3);z-index:1;background:var(--mr-cream);color:var(--mr-deep);padding:var(--mr-s1) var(--mr-s3);font-size:var(--mr-t2);font-weight:700}
.mr-spec{display:flex;gap:var(--mr-s3);flex-wrap:wrap;font-size:var(--mr-t2);font-weight:600}.mr-spec span{display:flex;gap:var(--mr-s1);align-items:center}.mr-price{font-size:var(--mr-t6)}.mr-price small{font-size:var(--mr-t3)}
.mr-more{background:var(--mr-plaster);padding:var(--mr-s3);font-size:var(--mr-t2)}
.mr-receipt{max-width:1100px;background:var(--mr-cream);padding:var(--mr-s5);box-shadow:var(--mr-shadow);border-top:6px dashed var(--mr-green);display:grid;grid-template-columns:1.1fr .9fr .8fr;gap:var(--mr-s5);align-items:start}.mr-receipt-included,.mr-receipt-side{border-left:2px dashed var(--mr-sand);padding-left:var(--mr-s5)}.mr-receipt table{width:100%;border-collapse:collapse;margin-bottom:var(--mr-s3)}.mr-receipt th,.mr-receipt td{padding:var(--mr-s2) var(--mr-s1);text-align:left;border-bottom:1px dashed var(--mr-sand)}.mr-receipt thead th{font-size:var(--mr-t1);text-transform:uppercase}
.mr-receipt .mr-h3{margin:var(--mr-s5) 0 var(--mr-s2)}.mr-receipt-included .mr-h3,.mr-receipt-side .mr-h3{margin-top:0}.mr-ticks{display:grid;gap:var(--mr-s2)}.mr-ticks li{display:flex;gap:var(--mr-s2);align-items:center}.mr-dl div{display:flex;justify-content:space-between;gap:var(--mr-s3);padding:var(--mr-s2) 0;border-bottom:1px dashed var(--mr-sand)}.mr-note{font-size:var(--mr-t2);margin-top:var(--mr-s2);color:var(--mr-muted)}
.mr-ticket{max-width:1000px;display:grid;grid-template-columns:repeat(2,1fr);gap:var(--mr-s4)}
.mr-ticket li{position:relative;display:grid;grid-template-columns:auto 1fr;gap:var(--mr-s4);align-items:start;padding:var(--mr-s5);background:var(--mr-cream);border:2px solid var(--mr-sand);border-left:6px solid var(--mr-green);clip-path:var(--mr-swipe);box-shadow:var(--mr-shadow);transition:transform var(--mr-dur) var(--mr-ease),box-shadow var(--mr-dur) var(--mr-ease)}
.mr-ticket li:hover{transform:translateY(-4px);box-shadow:0 12px 0 -6px var(--mr-sand)}
.mr-ticket-check{position:absolute;top:var(--mr-s3);right:var(--mr-s3);display:grid;place-items:center;width:28px;height:28px;background:var(--mr-plaster);color:var(--mr-green);clip-path:var(--mr-swipe)}
.mr-num{display:grid;place-items:center;min-width:56px;height:56px;background:var(--mr-green);color:var(--mr-cream);font-size:var(--mr-t5);clip-path:var(--mr-swipe)}
.mr-ticket h3{padding-right:var(--mr-s6);font-size:var(--mr-t4);margin-bottom:var(--mr-s2)}.mr-ticket p{font-size:var(--mr-t2);color:var(--mr-muted)}
.mr-why{display:grid;grid-template-columns:1.05fr 1fr;gap:var(--mr-s5);align-items:start}
.mr-why-lead-col{display:grid;gap:var(--mr-s4)}
.mr-why-photo{aspect-ratio:4/3;border:2px solid var(--mr-sand);clip-path:var(--mr-swipe)}
.mr-why-lead{padding:var(--mr-s5);background:var(--mr-green);border:2px solid var(--mr-sand);border-left:6px solid var(--mr-cream);clip-path:var(--mr-swipe)}
.mr-why-lead .mr-eyebrow{color:var(--mr-sand);margin-bottom:var(--mr-s3)}
.mr-why-lead .mr-h3{font-size:var(--mr-t6)}
.mr-why-lead p{margin-top:var(--mr-s2);color:var(--mr-cream)}
.mr-why-points{display:grid;grid-template-columns:1fr 1fr;gap:var(--mr-s4)}
.mr-why-point{display:grid;gap:var(--mr-s2);align-content:start;padding:var(--mr-s4);background:var(--mr-deep);border:2px solid var(--mr-green);border-top:4px solid var(--mr-sand);clip-path:var(--mr-swipe);transition:transform var(--mr-dur) var(--mr-ease),border-color var(--mr-dur) var(--mr-ease)}
.mr-why-point:hover{transform:translateY(-4px);border-color:var(--mr-sand)}
.mr-why-ico{display:grid;place-items:center;width:40px;height:40px;background:var(--mr-sand);color:var(--mr-deep);clip-path:var(--mr-swipe)}
.mr-why-point .mr-h3{font-size:var(--mr-t4)}
.mr-why-point p{font-size:var(--mr-t2);color:var(--mr-sand)}
.mr-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--mr-s5);position:relative}.mr-steps::before{content:"";position:absolute;top:24px;left:0;height:3px;width:100%;background:var(--mr-green);transform:scaleX(var(--mr-p,0));transform-origin:left}
.mr-steps li{position:relative}.mr-steps span{display:grid;place-items:center;width:48px;height:48px;background:var(--mr-green);color:var(--mr-cream);font-family:var(--mr-f-display);font-style:italic;font-weight:800;font-size:var(--mr-t5);margin-bottom:var(--mr-s2)}
.mr-split{display:grid;grid-template-columns:1fr 1fr;gap:var(--mr-s7);align-items:start}.mr-tall{aspect-ratio:4/5;clip-path:polygon(0 0,100% 4%,100% 100%,0 96%)}.mr-split p{margin-bottom:var(--mr-s3);max-width:52ch}
.mr-stats{display:grid;grid-template-columns:repeat(4,auto);gap:var(--mr-s3)}.mr-stats dt{font-family:var(--mr-f-display);font-style:italic;font-weight:800;font-size:var(--mr-t6);color:var(--mr-green)}.mr-stats dd{font-size:var(--mr-t1)}
.mr-quotes{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:var(--mr-s5);align-items:start}.mr-q{background:var(--mr-sand);padding:var(--mr-s5)}.mr-q0{grid-row:span 2;background:var(--mr-green);color:var(--mr-cream);font-size:var(--mr-t4)}.mr-q1{margin-top:var(--mr-s5)}.mr-stars{letter-spacing:3px}.mr-q footer{margin-top:var(--mr-s3);font-size:var(--mr-t2)}
.mr-faq{max-width:760px}.mr-faq h3{font-size:inherit}.mr-faq button{width:100%;min-height:56px;display:flex;justify-content:space-between;align-items:center;background:none;border:0;border-bottom:1px solid var(--mr-green);font:600 var(--mr-t3) var(--mr-f-body),sans-serif;text-align:left;cursor:pointer;color:inherit}.mr-faq [role=region]{padding:var(--mr-s3) 0}
.mr-contact-info{display:grid;gap:var(--mr-s4)}
.mr-address{font-style:normal;display:grid;gap:var(--mr-s3);background:var(--mr-plaster);border:2px solid var(--mr-green);padding:var(--mr-s5);clip-path:var(--mr-swipe)}
.mr-address p{display:flex;gap:var(--mr-s3);align-items:flex-start;margin:0;font-size:var(--mr-t3)}
.mr-address p>span:last-child{display:grid;gap:2px}
.mr-addr-ico{display:grid;place-items:center;width:36px;height:36px;flex:none;background:var(--mr-green);color:var(--mr-cream);clip-path:var(--mr-swipe)}
.mr-address a{font-weight:700;text-decoration:underline;text-underline-offset:3px}
.mr-address p:last-child{padding-top:var(--mr-s3);border-top:1px dashed var(--mr-sand)}
.mr-socials{align-items:center;font-weight:700}
.mr-map{height:360px;margin-top:var(--mr-s6);border:2px solid var(--mr-green);border-radius:var(--mr-r2);box-shadow:var(--mr-shadow);overflow:hidden;z-index:0}.mr-map .leaflet-tile-pane{filter:sepia(.25) saturate(.8) hue-rotate(40deg)}
.mr-contact-info .mr-map{margin-top:0;height:300px;border-color:var(--mr-sand);border-top-width:4px}
.mr-contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--mr-s6);align-items:start;margin-top:var(--mr-s5)}
.mr-form{display:grid;gap:var(--mr-s4);background:var(--mr-cream);padding:var(--mr-s6);border:4px solid var(--mr-green);box-shadow:var(--mr-shadow),inset 0 0 0 2px var(--mr-plaster);clip-path:var(--mr-swipe)}
.mr-form-head .mr-h3{font-size:var(--mr-t5);margin-top:var(--mr-s2)}
.mr-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--mr-s4)}
.mr-form label{display:grid;gap:var(--mr-s1);font-size:var(--mr-t1);font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--mr-deep)}
.mr-field--wide{grid-column:1/-1}
.mr-form input,.mr-form select,.mr-form textarea{min-height:48px;padding:var(--mr-s2) var(--mr-s3);border:2px solid var(--mr-sand);border-radius:var(--mr-r2);font:var(--mr-t3) var(--mr-f-body),sans-serif;background:#fff;color:var(--mr-deep);text-transform:none;letter-spacing:0;transition:border-color var(--mr-dur) var(--mr-ease),box-shadow var(--mr-dur) var(--mr-ease)}
.mr-form input:focus-visible,.mr-form select:focus-visible,.mr-form textarea:focus-visible{outline:none;border-color:var(--mr-green);box-shadow:0 0 0 3px rgba(31,74,42,.18)}
.mr-form-btn{justify-self:start;min-width:190px}
.mr-foot{background:var(--mr-deep);color:var(--mr-cream);padding:var(--mr-s7) 0 var(--mr-s5)}.mr-foot .mr-wrap{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:var(--mr-s5)}.mr-foot ul{display:grid;gap:var(--mr-s2)}.mr-foot a{display:inline-flex;align-items:center;gap:var(--mr-s2);min-height:44px}.mr-copy{grid-column:1/-1;font-size:var(--mr-t2);border-top:1px solid var(--mr-green);padding-top:var(--mr-s3)}
.mr-rv{opacity:0;transform:translateY(20px);transition:opacity 400ms var(--mr-ease),transform 400ms var(--mr-ease)}.mr-rv--in{opacity:1;transform:none}
@media(max-width:900px){.mr-hero .mr-wrap,.mr-split,.mr-why,.mr-quotes,.mr-foot .mr-wrap{grid-template-columns:1fr}.mr-why-photo{aspect-ratio:16/9}.mr-why-points{grid-template-columns:1fr 1fr}.mr-steps{grid-template-columns:1fr;gap:0;padding-left:0}.mr-steps::before{display:none}.mr-steps li{display:grid;grid-template-columns:48px minmax(0,1fr);column-gap:var(--mr-s4);align-items:start;padding-bottom:var(--mr-s5)}.mr-steps li:last-child{padding-bottom:0}.mr-steps li:not(:last-child)::after{content:"";position:absolute;left:23px;top:56px;bottom:0;width:2px;background:var(--mr-sand)}.mr-steps span{position:static;left:auto;grid-column:1;grid-row:1;margin:0}.mr-steps h3{grid-column:2;grid-row:1;padding-top:10px}.mr-steps p{grid-column:2;grid-row:2;margin:0}
.mr-stats{grid-template-columns:1fr 1fr}.mr-contact-grid,.mr-form-grid{grid-template-columns:1fr}.mr-field--wide{grid-column:auto}.mr-map{height:280px}.mr-contact-info .mr-map{height:240px}.mr-receipt{grid-template-columns:1fr}.mr-receipt-included,.mr-receipt-side{border-left:0;border-top:2px dashed var(--mr-sand);padding-left:0;padding-top:var(--mr-s5)}.mr-ticket{grid-template-columns:1fr}.mr-ticket li:last-child{grid-column:auto}.mr-bike:nth-child(even),.mr-q1{margin-top:0}.mr-root .mr-burger{display:inline-flex}.mr-menu{display:none;position:fixed;inset:0 0 0 30%;flex-direction:column;justify-content:center;background:var(--mr-cream);box-shadow:-8px 0 0 var(--mr-green)}.mr-menu--open{display:flex}.mr-menu--open .mr-menu-close{display:block}}
@media(max-width:600px){.mr-why-points{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.mr-root *,.mr-loader{transition:none!important;animation:none!important}.mr-rv{opacity:1;transform:none}}
`;

// ===== DATA =====
type Cat = "scooter" | "underbone" | "big bike";
interface Bike { id: string; name: string; cat: Cat; cc: number; tx: string; fuel: string; rate: number; desc: string; more: string }
interface Faq { q: string; a: string }
interface Review { name: string; bike: string; text: string }
const BIKES: Bike[] = [
  { id: "fazzio", name: "Yamaha Fazzio 125", cat: "scooter", cc: 125, tx: "Automatic", fuel: "Gasoline", rate: 600, desc: "Light, retro and easy on a first ride. Roomy under-seat storage for a daypack.", more: "Deposit PHP 3,000. Weekly PHP 3,600. Any valid license, 18+." },
  { id: "click", name: "Honda Click 125", cat: "scooter", cc: 125, tx: "Automatic", fuel: "Gasoline", rate: 550, desc: "The city default. Frugal on fuel and simple in traffic.", more: "Deposit PHP 3,000. Weekly PHP 3,200. Any valid license, 18+." },
  { id: "sniper", name: "Yamaha Sniper 155", cat: "underbone", cc: 155, tx: "Manual", fuel: "Gasoline", rate: 750, desc: "Four-speed manual with good pull. For riders who like to shift.", more: "Deposit PHP 5,000. Weekly PHP 4,400. Manual-capable license." },
  { id: "adv", name: "Honda ADV 160", cat: "big bike", cc: 160, tx: "Automatic", fuel: "Gasoline", rate: 900, desc: "Tall screen and knobby tires for longer rides and rough roads.", more: "Deposit PHP 5,000. Weekly PHP 5,400. Good for two-day trips." },
  { id: "rebel", name: "Honda Rebel 500", cat: "big bike", cc: 500, tx: "Manual", fuel: "Gasoline", rate: 2500, desc: "Low seat, relaxed cruiser. Class A license and 25+ only.", more: "Deposit PHP 10,000. Weekly PHP 15,000. Class A license, 25+." },
  { id: "mio", name: "Yamaha Mio i125", cat: "scooter", cc: 125, tx: "Automatic", fuel: "Gasoline", rate: 500, desc: "Compact and easy to park. A simple choice for quick city errands.", more: "Deposit PHP 3,000. Weekly PHP 3,000. Any valid license, 18+." },
];
const RATES: [string, number, number, number][] = [["Scooter (125cc)", 550, 3200, 11500], ["Underbone (155cc)", 750, 4400, 16000], ["Adventure scooter (160cc)", 900, 5400, 19500], ["Big bike (500cc+)", 2500, 15000, 54000]];
const INCLUDED = ["Helmet", "Basic roadside assistance", "Phone holder", "Rain poncho", "300 km/day, then PHP 3/km"];
const ADDONS: [string, string][] = [["Extra helmet", "PHP 100/day"], ["Top box", "PHP 150/day"], ["Hotel delivery (Las Piñas to Makati)", "PHP 300"], ["Rider's gloves", "PHP 50/day"]];
const REQS: [string, string][] = [
  ["Valid driver's license", "At least 6 months old. 18+ for scooters, 25+ for big bikes. International permit accepted."],
  ["Government ID", "One more valid ID. Foreign guests: passport and entry stamp."],
  ["Security deposit", "PHP 3,000 scooter, PHP 5,000 underbone or ADV, PHP 10,000 big bike. Refunded after inspection on return."],
  ["Payment", "Cash, GCash, Maya or bank transfer."],
  ["Return condition", "Same fuel level as pickup. Late: PHP 100 per hour, a full day after 4 hours."],
];
const WHY: [string, string][] = [["Rates posted, not negotiated", "The price you see is the price. No cleaning fee, no surprises."], ["Checked every return", "Brakes, tires, chain and oil are done before each pickup."], ["Easy process", "Send an inquiry and we reply the same day."], ["Flexible periods", "Day, week or month. Swap bikes mid-rental."], ["A real person on the line", "Call or message 7 AM to 9 PM."]];
const STEPS: [string, string][] = [["Choose your motorcycle", "Browse the fleet and filter by type."], ["Send us an inquiry", "Use the form or call the shop."], ["Confirm details with the shop", "We confirm dates, bike and deposit."], ["Pick up your motorcycle", "Bring license and ID, sign, and ride."]];
const STATS: [number, string, string, number][] = [[12, "bikes in the fleet", "", 0], [3400, "happy renters", "+", 0], [6, "years operating", "", 0], [4.9, "average rating", "", 1]];
const REVIEWS: Review[] = [{ name: "Hannah R.", bike: "Honda ADV 160, 5 days", text: "Took it to Tagaytay and back. The bike was spotless and the handover took ten minutes." }, { name: "Marco D.", bike: "Fazzio 125, 1 month", text: "Cheaper than commuting by Grab, and they swapped my tire for free." }, { name: "Ji-won K.", bike: "Click 125, 3 days", text: "Easy for a first-timer. They explained the fuel policy and gave me a poncho." }];
const FAQS: Faq[] = [
  { q: "Can tourists rent?", a: "Yes. Bring your passport and a valid license or international driving permit." },
  { q: "What if the bike breaks down?", a: "Call us. We send a mechanic or swap the bike, and mechanical faults are never charged to you." },
  { q: "Can I take it on a ferry?", a: "Yes for Luzon island hops. Tell us your route first." },
  { q: "What if I return late?", a: "PHP 100 per hour for up to 4 hours, then a full extra day. Message us to extend instead." },
  { q: "Is there a mileage limit?", a: "300 km per day. Extra kilometres are PHP 3 each." },
  { q: "How do I get my deposit back?", a: "We inspect the bike on return. With no damage and matching fuel, we refund on the spot or by GCash within 24 hours." },
];
const NAV: [string, string][] = [["Home", "top"], ["Our Motorcycles", "fleet"], ["Rates & Requirements", "rates"], ["How It Works", "how"], ["About Us", "about"], ["Contact", "contact"]];
const ADDRESS = "Alabang-Zapote Road, Las Piñas City, Metro Manila";

// ===== HOOKS =====
function go(id: string) { document.getElementById("mr-" + id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null); const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el); return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}
function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); const h = window.innerHeight; setP(Math.min(1, Math.max(0, (h * 0.8 - r.top) / (r.height + h * 0.2)))); };
    f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, [ref]);
  return p;
}

// ===== ICONS =====
type IconName = "helmet" | "key" | "fuel" | "card" | "cal" | "pin" | "wrench" | "shield" | "phone" | "mail" | "clock" | "check";
const PATHS: Record<IconName, string> = { helmet: "M4 15a8 8 0 0 1 16 0v3H4zM4 15h16M12 7v4", key: "M14 10a4 4 0 1 0-3 3.8L15 18h3v-3h3v-3h-3.5", fuel: "M5 20V5h8v15M3 20h12M13 9h3l2 2v7a1.5 1.5 0 0 0 3 0V8", card: "M3 6h18v12H3zM3 10h18M7 15h4", cal: "M4 6h16v14H4zM4 11h16M8 3v4M16 3v4", pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z", wrench: "M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 0-2-2z", shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z", phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z", mail: "M3 6h18v12H3zM3 7l9 7 9-7", clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2", check: "M5 12l4 4 10-10" };
function Icon({ n, size = 20 }: { n: IconName; size?: number }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[n]} /></svg>);
}

// ===== SMALL HELPERS =====
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (<div ref={ref} className={`mr-rv ${seen ? "mr-rv--in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>);
}
function Counter({ to, suffix, decimals }: { to: number; suffix: string; decimals: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(); const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1200); setV(to * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref}>{v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}
function Photo({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return (<div className={`mr-photo ${className}`}><img src={src} alt={alt} width={1200} height={800} decoding="async" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} /></div>);
}
function Logo({ width, className = "" }: { width: number; className?: string }) {
  return <img className={`mr-logo ${className}`} src={LOGO.url} alt="Motocity Rental Services logo" width={width} height={Math.round(width * 0.27)} decoding="async" />;
}
function SectionHeader({ n, eyebrow, title, intro }: { n: string; eyebrow: string; title: string; intro: string }) {
  return (<Reveal><header className="mr-sh"><p className="mr-eyebrow">{n} / {eyebrow}</p><h2 className="mr-h2">{title}</h2><p>{intro}</p></header></Reveal>);
}
const peso = (n: number) => "PHP " + n.toLocaleString("en-PH");

// ===== SECTIONS =====
// Navigation: sticky, compacts on scroll, mobile slide-out menu
function Navbar() {
  const [small, setSmall] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSmall(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  const to = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); go(id); };
  return (
    <header className={`mr-nav ${small ? "mr-nav--s" : ""}`}><div className="mr-wrap">
      <a href="#mr-top" onClick={to("top")} aria-label="Motocity home"><Logo width={small ? 120 : 170} /></a>
      <button className="mr-btn mr-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mr-menu" onClick={() => setOpen(!open)}><span className="mr-burger-lines" aria-hidden="true" /></button>
      <nav id="mr-menu" className={`mr-menu ${open ? "mr-menu--open" : ""}`} aria-label="Main">
        <button type="button" className="mr-menu-close" aria-label="Close menu" onClick={() => setOpen(false)} />
        {NAV.map(([t, id]) => <a key={id} href={"#mr-" + id} onClick={to(id)}>{t}</a>)}
        <a className="mr-btn" href="#mr-contact" onClick={to("contact")}>Contact Us</a>
      </nav></div></header>
  );
}
// Hero: oversized headline, angled photo with light parallax, trust facts
function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = () => setY(window.scrollY * 0.1); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section id="mr-top" className="mr-hero"><div className="mr-wrap">
      <div><p className="mr-eyebrow">Las Piñas · Pickup from 8 AM</p>
        <h1 className="mr-h1">Rent a bike.<br />Ride the city.</h1>
        <p className="mr-lede">Scooters and big bikes by the day, week or month. Helmet included, deposit refunded on return.</p>
        <div className="mr-row"><a className="mr-btn" href="#mr-fleet" onClick={(e) => { e.preventDefault(); go("fleet"); }}>View Our Motorcycles</a><a className="mr-btn mr-btn--2" href="#mr-rates" onClick={(e) => { e.preventDefault(); go("rates"); }}>Rates &amp; Requirements</a></div></div>
      <div className="mr-heroimg mr-photo" style={{ transform: `translateY(${y}px)` }}><img src={SITE_IMAGES.hero.url} alt="Rental scooter parked on an empty road, ready for pickup" width={1600} height={1200} loading="eager" fetchPriority="high" decoding="async" /></div>
    </div></section>
  );
}
// Highlights: separate dark band under the hero
function Highlights() {
  return (
    <section className="mr-sec mr-dark mr-highlights" aria-label="Rental highlights"><div className="mr-wrap">
      <ul className="mr-trust"><li><Icon n="helmet" /> Helmet included</li><li><Icon n="shield" /> No hidden fees</li><li><Icon n="key" /> Pickup from 8 AM</li><li><Icon n="card" /> Daily rates from PHP 500</li></ul>
    </div></section>
  );
}
// Fleet: filterable horizontal strip with expandable details
function Fleet() {
  const [cat, setCat] = useState<"all" | Cat>("all"); const [open, setOpen] = useState<string | null>(null);
  const list = BIKES.filter((b) => cat === "all" || b.cat === cat);
  return (
    <section id="mr-fleet" className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="01" eyebrow="The fleet" title="Pick your ride" intro="Every bike comes with a helmet. Rates are per day." />
      <div className="mr-chips" role="group" aria-label="Filter by type">{(["all", "scooter", "underbone", "big bike"] as const).map((c) => <button key={c} className="mr-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="mr-strip">{list.map((b) => (
        <article key={b.id} className="mr-bike">
          <div className="mr-photo"><span className="mr-tag">{peso(b.rate)} / day</span><img src={MOTORCYCLE_IMAGES[b.id].url} alt={`${b.name} motorcycle on a white background`} width={900} height={675} loading="lazy" decoding="async" /></div>
          <h3 className="mr-h3">{b.name}</h3>
          <p className="mr-spec"><span>{b.cc}cc</span><span>{b.tx}</span><span><Icon n="fuel" size={16} />{b.fuel}</span></p>
          <p>{b.desc}</p>
          {open === b.id && <p className="mr-more">{b.more}</p>}
          <div className="mr-row"><button className="mr-btn mr-btn--2" aria-expanded={open === b.id} onClick={() => setOpen(open === b.id ? null : b.id)}>View Details</button><a className="mr-btn" href="#mr-contact" onClick={(e) => { e.preventDefault(); go("contact"); }}>Ask About This Bike</a></div>
        </article>))}</div>
    </div></section>
  );
}
// Rates: receipt-style rate card
function Rates() {
  return (
    <section id="mr-rates" className="mr-sec mr-alt"><div className="mr-wrap">
      <SectionHeader n="02" eyebrow="Rate card" title="What it costs" intro="Weekly saves about 15%, monthly about 30%. All prices in Philippine pesos." />
      <Reveal><div className="mr-receipt">
        <div className="mr-receipt-main">
          <table><caption className="mr-sr">Rental rates</caption><thead><tr><th>Category</th><th>Day</th><th>Week</th><th>Month</th></tr></thead>
            <tbody>{RATES.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{peso(r[1])}</td><td>{peso(r[2])}</td><td>{peso(r[3])}</td></tr>)}</tbody></table>
        </div>
        <div className="mr-receipt-included">
          <h3 className="mr-h3">Included</h3><ul className="mr-ticks">{INCLUDED.map((i) => <li key={i}><Icon n="check" size={18} />{i}</li>)}</ul>
          <p className="mr-note">Fuel: return with the level you picked up. Late return: PHP 100/hour, a full day after 4 hours.</p>
        </div>
        <div className="mr-receipt-side">
          <h3 className="mr-h3">Add-ons</h3><dl className="mr-dl">{ADDONS.map(([a, p]) => <div key={a}><dt>{a}</dt><dd>{p}</dd></div>)}</dl>
        </div>
      </div></Reveal></div></section>
  );
}
// Requirements: ticket-style numbered checklist
function Requirements() {
  return (
    <section className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="03" eyebrow="Requirements" title="What to bring" intro="Have these ready at pickup." />
      <Reveal><ol className="mr-ticket">{REQS.map(([t, d], i) => <li key={t}><b className="mr-num">{String(i + 1).padStart(2, "0")}</b><span className="mr-ticket-check"><Icon n="check" size={16} /></span><div><h3 className="mr-h3">{t}</h3><p>{d}</p></div></li>)}</ol></Reveal></div></section>
  );
}
// Why us: lead promise with photo beside a 2x2 grid of supporting points
function WhyUs() {
  const icons = ["shield", "wrench", "key", "phone"] as const;
  return (
    <section className="mr-sec mr-dark"><div className="mr-wrap">
      <SectionHeader n="04" eyebrow="Why Motocity" title="Plain and dependable" intro="We rent the way we would want to be rented to." />
      <div className="mr-why">
        <div className="mr-why-lead-col">
          <Photo className="mr-why-photo" src={SITE_IMAGES.whyUs.url} alt="Scooter parked on a quiet road, one of our rental bikes" />
          <Reveal className="mr-why-lead">
            <span className="mr-eyebrow">Our promise</span>
            <h3 className="mr-h3">{WHY[0][0]}</h3>
            <p>{WHY[0][1]}</p>
          </Reveal>
        </div>
        <div className="mr-why-points">
          {WHY.slice(1).map(([t, d], i) => <Reveal key={t} delay={i * 70} className="mr-why-point"><span className="mr-why-ico"><Icon n={icons[i]} size={20} /></span><h3 className="mr-h3">{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </div>
    </div></section>
  );
}
// How it works: four steps joined by a scroll-driven line
function How() {
  const ref = useRef<HTMLOListElement>(null); const p = useScrollProgress(ref);
  return (
    <section id="mr-how" className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="05" eyebrow="How it works" title="Four steps" intro="From first message to the key in your hand." />
      <ol ref={ref} className="mr-steps" style={{ ["--mr-p" as string]: p }}>{STEPS.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3 className="mr-h3">{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>
  );
}
// About: story, mission and animated stats
function About() {
  return (
    <section id="mr-about" className="mr-sec mr-alt"><div className="mr-wrap mr-split">
      <Photo className="mr-tall" src={SITE_IMAGES.about.url} alt="Motocity shop front with rental scooters parked outside" />
      <div><SectionHeader n="06" eyebrow="About us" title="Two scooters and a garage" intro="Motocity started in Las Piñas and still runs the same way." />
        <p>We keep the fleet small, clean and checked after every return. If something goes wrong on the road, you call us and a person answers.</p>
        <p>Our commitment: clear prices, honest condition reports, and a fair deposit return.</p>
        <dl className="mr-stats">{STATS.map(([n, l, s, d]) => <div key={l}><dt><Counter to={n} suffix={s} decimals={d} /></dt><dd>{l}</dd></div>)}</dl></div>
    </div></section>
  );
}
// Testimonials: varied card sizes
function Testimonials() {
  return (
    <section className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="07" eyebrow="Renters say" title="Straight from the road" intro="Recent renters, tourists and commuters." />
      <div className="mr-quotes">{REVIEWS.map((r, i) => <Reveal key={r.name} delay={i * 80} className={`mr-q mr-q${i}`}><p className="mr-stars" aria-label="5 out of 5 stars">★★★★★</p><blockquote>{r.text}</blockquote><footer><b>{r.name}</b> · {r.bike}</footer></Reveal>)}</div>
    </div></section>
  );
}
// FAQ: accessible accordion
function FaqSection() {
  const [o, setO] = useState<number>(0);
  return (
    <section className="mr-sec mr-alt"><div className="mr-wrap">
      <SectionHeader n="08" eyebrow="FAQ" title="Questions" intro="The things renters ask most." />
      <div className="mr-faq">{FAQS.map((f, i) => (<div key={f.q}><h3><button aria-expanded={o === i} aria-controls={`mr-f${i}`} id={`mr-fb${i}`} onClick={() => setO(o === i ? -1 : i)}>{f.q}<span aria-hidden="true">{o === i ? "−" : "+"}</span></button></h3>
        <div id={`mr-f${i}`} role="region" aria-labelledby={`mr-fb${i}`} hidden={o !== i}><p>{f.a}</p></div></div>))}</div>
    </div></section>
  );
}
// Leaflet map (CDN, loaded in useEffect only)
interface LMap { setView(c: [number, number], z: number): LMap; remove(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LNS {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap;
  tileLayer(u: string, o: { attribution: string; maxZoom: number }): { addTo(m: LMap): unknown };
  divIcon(o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number] }): unknown;
  marker(c: [number, number], o: { icon: unknown }): LMarker;
}
function MapView() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: LMap | null = null; let dead = false;
    const draw = () => {
      const L = (window as unknown as { L?: LNS }).L; if (!L || !el.current || dead) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxOnZoom: 19 } as unknown as { attribution: string; maxZoom: number }).addTo(map);
      const icon = L.divIcon({ className: "", iconSize: [32, 40], iconAnchor: [16, 40], html: '<svg width="32" height="40" viewBox="0 0 24 30" fill="#1F4A2A" stroke="#F1E9D6" stroke-width="1.5"><path d="M12 29s9-8 9-16a9 9 0 0 0-18 0c0 8 9 16 9 16z"/><circle cx="12" cy="13" r="3.5" fill="#F1E9D6" stroke="none"/></svg>' });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup(`<b>${MAP_CONFIG.markerLabel}</b><br>${ADDRESS}`);
    };
    if (!document.getElementById("mr-leaflet-css")) { const l = document.createElement("link"); l.id = "mr-leaflet-css"; l.rel = "stylesheet"; l.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"; document.head.appendChild(l); }
    const existing = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if ((window as unknown as { L?: LNS }).L) draw();
    else if (existing) existing.addEventListener("load", draw);
    else { const s = document.createElement("script"); s.id = "mr-leaflet-js"; s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; s.onload = draw; document.body.appendChild(s); }
    return () => { dead = true; if (map) map.remove(); };
  }, []);
  return <div ref={el} className="mr-map" role="region" aria-label={`Map showing ${MAP_CONFIG.markerLabel}, ${ADDRESS}`} />;
}
// Contact: details, map and a UI-only inquiry form
function Contact() {
  return (
    <section id="mr-contact" className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="09" eyebrow="Contact" title="Send an inquiry" intro="Tell us the bike and your dates. We reply the same day." />
      <div className="mr-contact-grid">
        <div className="mr-contact-info">
          <span className="mr-eyebrow">Pickup details</span>
          <address className="mr-address">
            <p><span className="mr-addr-ico"><Icon n="pin" /></span><span>{ADDRESS}</span></p>
            <p><span className="mr-addr-ico"><Icon n="phone" /></span><span><a href="tel:+639171234567">+63 917 123 4567</a></span></p>
            <p><span className="mr-addr-ico"><Icon n="mail" /></span><span><a href="mailto:hello@motocity.ph">hello@motocity.ph</a></span></p>
            <p><span className="mr-addr-ico"><Icon n="clock" /></span><span>Open daily, 8 AM to 8 PM</span></p>
            <p className="mr-socials"><a href="https://facebook.com">Facebook</a><span aria-hidden="true">·</span><a href="https://instagram.com">Instagram</a></p>
          </address>
          <MapView />
        </div>
        <form className="mr-form" aria-label="Inquiry form" onSubmit={(e) => e.preventDefault()}>
          <div className="mr-form-head"><span className="mr-eyebrow">Inquiry form</span><h3 className="mr-h3">Tell us your plan</h3></div>
          <div className="mr-form-grid">
            <label>Full name<input name="name" placeholder="Juan Dela Cruz" autoComplete="name" /></label>
            <label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" /></label>
            <label>Phone number<input name="phone" type="tel" placeholder="0917 123 4567" autoComplete="tel" /></label>
            <label>Motorcycle of interest<select name="bike" defaultValue="">{<option value="" disabled>Choose a bike</option>}{BIKES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></label>
            <label className="mr-field--wide">Rental period<input name="period" placeholder="3 days, starting Dec 12" /></label>
            <label className="mr-field--wide">Message<textarea name="message" rows={4} placeholder="Questions about the bike, delivery or requirements" /></label>
          </div>
          <button type="button" className="mr-btn mr-form-btn">Send Inquiry</button>
        </form>
      </div>
    </div></section>
  );
}
// Footer: standard footer
function Footer() {
  // Read the year after mount: reading the current time during prerender is an error.
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return (
    <footer className="mr-foot"><div className="mr-wrap">
      <div><div className="mr-plate"><Logo width={160} /></div><p style={{ marginTop: "var(--mr-s3)" }}>Motorcycle and scooter rentals in Las Piñas.</p></div>
      <nav aria-label="Footer"><ul>{NAV.map(([t, id]) => <li key={id}><a href={"#mr-" + id} onClick={(e) => { e.preventDefault(); go(id); }}>{t}</a></li>)}</ul></nav>
      <ul><li><a href="tel:+639171234567"><Icon n="phone" /> +63 917 123 4567</a></li><li><a href="mailto:hello@motocity.ph"><Icon n="mail" /> hello@motocity.ph</a></li><li><a href="https://facebook.com">Facebook</a></li><li><a href="https://instagram.com">Instagram</a></li></ul>
      <p className="mr-copy">© {year} Motocity Rental Services. All rights reserved.</p>
    </div></footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = window.setTimeout(() => setReady(true), 1600); return () => window.clearTimeout(t); }, []);
  useEffect(() => {
    if (!LOGO.url.startsWith("http")) return;
    let l = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!l) { l = document.createElement("link"); l.rel = "icon"; document.head.appendChild(l); }
    l.href = LOGO.url;
  }, []);
  return (
    <div className={`mr-root ${display.variable} ${body.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className={`mr-loader ${ready ? "mr-loader--done" : ""}`} role="status" aria-hidden={ready} aria-label="Loading Motocity Rental Services">
        <div className="mr-plate"><Logo width={240} /></div><div className="mr-bar" />
      </div>
      <Navbar />
      <main><Hero /><Highlights /><Fleet /><Rates /><Requirements /><WhyUs /><How /><About /><Testimonials /><FaqSection /><Contact /></main>
      <Footer />
    </div>
  );
}