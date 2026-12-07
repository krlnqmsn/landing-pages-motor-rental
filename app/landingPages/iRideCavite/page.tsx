"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF - i-Ride Cavite A&M (Motor Rental, "Ride and Chill")
Mark: slanted chrome "R" with a blue cut, italic chrome wordmark, blue spaced "CAVITE", a sport scooter front, and a lightning-lit route with pins on black.
Colors: #05070D ink (surface) | #0B1226 navy (raised surface) | #1F4FE0 electric blue (actions) | #35B0FF ring cyan (highlights, focus) | #D5D9E0 chrome (text) | #8A93A3 steel (muted text) | #1B2547 line (borders)
Personality: Sporty, Nocturnal, Easygoing. Slanted, chrome-and-neon, relaxed.
Fonts: Saira (display, wide italic-friendly sport letterforms) + Manrope (body).
Motif: the 12-degree slash cut (clip-path) on buttons, tags, photo corners and dividers.
Avoid: purple gradients, glassmorphism, warm colors, dealership or racing/stunt imagery, centered-everything layouts, emoji.
*/
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Saira, Manrope } from "next/font/google";

const display = Saira({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--mr-f-display", fallback: ["Arial Narrow", "Arial", "sans-serif"] });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--mr-f-body", fallback: ["system-ui", "Segoe UI", "sans-serif"] });

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO = { label: "Brand logo (navbar, footer, favicon)", url: "https://scontent.fmnl17-4.fna.fbcdn.net/v/t39.30808-6/810184176_122138783691175809_4290843895691667095_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx1254x1254&ctp=s1254x1254&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHym8vBVNhkNj9d1WTLhyATfU5esMXhlJR9Tl6wxeGUlJi0_2QzF3qa82wxddG0yavjUI52byNC4fUKbeTtUviC&_nc_ohc=v5dv1FAz80oQ7kNvwG_ykhp&_nc_oc=Adp-v0daN0WVpBdcunjHhw9ZO9WXJHjn8Rz64YUov0pT5sJ-_IXsg0BLkzmvCPItZw0&_nc_zt=23&_nc_ht=scontent.fmnl17-4.fna&_nc_gid=3BD64u9O-8z3Bpp-mirgjQ&_nc_ss=7b3a8&oh=00_AQUV2PTs7B8XjK-j6d_kdz_Dq9ZtYoIkAPqNsS2R1Bd2Hw&oe=6B1C2A7C" };

// ===== SITE IMAGES ===== (Unsplash photo-page IDs from search results; the helper builds the image URL. Paste any full image URL instead to swap.)
const unsplash = (id: string) => `https://unsplash.com/photos/${id}/download?force=true&w=1400`;
const SITE_IMAGES = {
  hero: { label: "HERO - scooter parked on a narrow street, ready for pickup", url: "https://i.pinimg.com/736x/f2/4c/98/f24c988c7deeafbd62eb4745fa82dc7a.jpg" },
  about: { label: "ABOUT US - bikes lined up outside the shop", url: unsplash("TOUJprI-f74") },
  whyUs: { label: "WHY CHOOSE US - side image, scooter by a brick wall", url: unsplash("G5OaVuH5GqA") },
  contact: { label: "CONTACT - pickup location / street front photo", url: unsplash("JAbIKu8Edgs") },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  "click-125": { label: "MOTORCYCLE - Honda Click 125 (scooter)", url: unsplash("F8cbdSjjWSU") },
  "nmax-155": { label: "MOTORCYCLE - Yamaha NMAX 155 (scooter)", url: unsplash("f00Z4FBdWiI") },
  "xrm-125": { label: "MOTORCYCLE - Honda XRM 125 (underbone)", url: unsplash("r-wItFemUWE") },
  "sniper-155": { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone)", url: unsplash("4eDZYJGNhtQ") },
  "ninja-400": { label: "MOTORCYCLE - Kawasaki Ninja 400 (big bike)", url: unsplash("MytPCMwiQM8") },
  "cb650r": { label: "MOTORCYCLE - Honda CB650R (big bike)", url: unsplash("vYOFuku2zLk") },
};

// ===== MAP =====
const MAP_CONFIG = { label: "Pickup location on the map (mock coordinates in Bacoor, Cavite)", lat: 14.4591, lng: 120.9468, zoom: 15, markerLabel: "i-Ride Cavite A&M pickup shop" };

// ============================================================
// CSS (all tokens on .mr-root, all classes prefixed mr-)
// ============================================================
const CSS = `
.mr-root{--c-ink:#05070D;--c-navy:#0B1226;--c-action:#1F4FE0;--c-action-hi:#3A68F2;--c-hi:#35B0FF;--c-text:#D5D9E0;--c-mute:#8A93A3;--c-line:#1B2547;
--s1:4px;--s2:8px;--s3:16px;--s4:24px;--s5:32px;--s6:48px;--s7:64px;--s8:96px;--s9:128px;
--t12:12px;--t14:14px;--t16:16px;--t20:20px;--t28:28px;--t40:clamp(32px,6vw,40px);--t64:clamp(40px,9vw,64px);--t96:clamp(52px,13vw,96px);
--r1:4px;--r2:8px;--r3:16px;--sh1:0 8px 24px rgba(0,0,0,.45);--sh2:0 0 0 1px var(--c-line),0 16px 40px rgba(31,79,224,.18);
--max:1200px;--gut:var(--s4);--ease:cubic-bezier(.2,.7,.2,1);--dur:260ms;--slash:polygon(0 0,100% 0,calc(100% - 14px) 100%,0 100%);
font-family:var(--mr-f-body),system-ui,sans-serif;background:var(--c-ink);color:var(--c-text);font-size:var(--t16);line-height:1.6;overflow-x:hidden}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box;margin:0;padding:0}
.mr-root img{display:block;max-width:100%}.mr-root a{color:inherit;text-decoration:none}.mr-root ul{list-style:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-root :focus-visible{outline:2px solid var(--c-hi);outline-offset:3px}
.mr-wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gut)}
.mr-sec{padding:var(--s8) 0}.mr-alt{background:var(--c-navy)}
.mr-h{font-family:var(--mr-f-display),sans-serif;font-weight:800;font-style:italic;letter-spacing:-.02em;line-height:1;text-transform:uppercase}
.mr-eyebrow{font-family:var(--mr-f-display);font-weight:700;font-size:var(--t12);letter-spacing:.2em;text-transform:uppercase;color:var(--c-hi);display:flex;align-items:center;gap:var(--s3)}
.mr-eyebrow::before{content:"";width:var(--s6);height:2px;background:var(--c-action);transform:skewX(-30deg)}
.mr-sh{margin-bottom:var(--s6);max-width:680px}.mr-sh h2{font-size:var(--t40);margin:var(--s3) 0}.mr-sh p{color:var(--c-mute)}
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s2);min-height:48px;padding:0 var(--s5) 0 var(--s4);font-family:var(--mr-f-display);font-weight:700;font-size:var(--t14);letter-spacing:.08em;text-transform:uppercase;clip-path:var(--slash);cursor:pointer;border:0;transition:transform var(--dur) var(--ease),background var(--dur) var(--ease)}
.mr-btn:hover{transform:translateX(3px)}
.mr-p{background:var(--c-action);color:#fff}.mr-p:hover{background:var(--c-action-hi)}
.mr-s{background:var(--c-line);color:var(--c-text)}.mr-s:hover{background:#26346b}
.mr-tl{background:none;color:var(--c-hi);padding:0;clip-path:none;min-height:44px}
.mr-ic{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none}
.mr-photo{position:relative;overflow:hidden;border-radius:var(--r2);clip-path:polygon(0 0,100% 0,100% calc(100% - 24px),calc(100% - 24px) 100%,0 100%);aspect-ratio:4/3;background:var(--c-navy)}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:grayscale(.45) contrast(1.08) brightness(.9);transition:transform 400ms var(--ease)}
.mr-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(31,79,224,.38),rgba(5,7,13,.25));mix-blend-mode:multiply;pointer-events:none}
.mr-rv{opacity:0;transform:translateY(24px);transition:opacity 400ms var(--ease),transform 400ms var(--ease);transition-delay:var(--d,0ms)}.mr-rv.mr-in{opacity:1;transform:none}
/* loader */
.mr-loader{position:fixed;inset:0;z-index:100;display:grid;place-content:center;justify-items:center;gap:var(--s4);background:var(--c-ink);transition:opacity 400ms var(--ease),visibility 400ms}
.mr-loader[data-done="1"]{opacity:0;visibility:hidden}
.mr-loader-logo{width:min(48vw,180px);aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 0 0 1px var(--c-line),0 0 60px rgba(31,79,224,.45);animation:mr-pulse 1.6s ease-in-out infinite}
.mr-loader-logo img{width:100%;height:100%;object-fit:cover}
.mr-loader-bar{width:min(48vw,180px);height:3px;background:var(--c-line);overflow:hidden}
.mr-loader-bar i{display:block;height:100%;background:var(--c-hi);transform:translateX(-100%);animation:mr-load 1s var(--ease) forwards}
.mr-loader p{font-family:var(--mr-f-display);font-weight:600;font-size:var(--t14);letter-spacing:.2em;text-transform:uppercase;color:var(--c-mute)}
@keyframes mr-pulse{50%{filter:drop-shadow(0 0 24px rgba(53,176,255,.8));transform:scale(1.03)}}
@keyframes mr-load{to{transform:none}}
/* nav */
.mr-nav{position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(5,7,13,.92);border-bottom:1px solid var(--c-line);transition:padding var(--dur) var(--ease)}
.mr-nav-in{display:flex;align-items:center;justify-content:space-between;height:88px;transition:height var(--dur) var(--ease)}.mr-nav.mr-sm .mr-nav-in{height:60px}
.mr-logo{border-radius:50%;width:64px;height:64px;transition:all var(--dur) var(--ease)}.mr-sm .mr-logo{width:44px;height:44px}
.mr-links{display:none;gap:var(--s4)}.mr-links a{font-size:var(--t14);font-weight:700;color:var(--c-mute);min-height:44px;display:flex;align-items:center;transition:color var(--dur)}.mr-links a:hover{color:var(--c-text)}
.mr-burger{background:none;border:1px solid var(--c-line);width:48px;height:48px;border-radius:var(--r2);cursor:pointer;display:flex;align-items:center;justify-content:center}
.mr-drawer{position:fixed;inset:0 0 0 auto;width:min(86vw,340px);background:var(--c-navy);z-index:60;padding:var(--s7) var(--s4);transform:translateX(100%);transition:transform var(--dur) var(--ease);display:flex;flex-direction:column;gap:var(--s2);border-left:1px solid var(--c-line)}
.mr-drawer.mr-open{transform:none}.mr-drawer a,.mr-drawer button.mr-dl{min-height:48px;display:flex;align-items:center;font-family:var(--mr-f-display);font-weight:700;font-size:var(--t20);text-transform:uppercase;font-style:italic;background:none;border:0;color:var(--c-text);text-align:left;cursor:pointer}
.mr-x{position:absolute;top:var(--s3);right:var(--s3);background:none;border:0;width:48px;height:48px;cursor:pointer}
@media(min-width:1024px){.mr-links{display:flex}.mr-burger{display:none}.mr-hide-d{display:none}}
/* hero */
.mr-hero{position:relative;padding:152px 0 var(--s7);overflow:hidden;background:radial-gradient(ellipse at 80% 20%,rgba(31,79,224,.22),transparent 60%),var(--c-ink)}
.mr-hero-g{display:grid;gap:var(--s5);align-items:center;position:relative}
.mr-hero-g>div:first-child{position:relative;z-index:2}
.mr-hero h1{font-size:var(--t96);position:relative;z-index:2}.mr-hero h1 span{color:var(--c-hi);display:block}
.mr-hero p.mr-lead{color:var(--c-mute);max-width:460px;margin:var(--s4) 0;position:relative;z-index:2}
.mr-cta{display:flex;flex-wrap:wrap;gap:var(--s3);position:relative;z-index:3}
.mr-hero-img{position:absolute;inset:0;z-index:0;margin:0}
.mr-hero-img .mr-photo{aspect-ratio:auto;height:100%;clip-path:none;border-radius:0}
.mr-hero-img .mr-photo::after{background:linear-gradient(180deg,rgba(5,7,13,.6),rgba(5,7,13,.92))}
.mr-facts{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:var(--s3);margin-top:var(--s7);border-top:1px solid var(--c-line);padding-top:var(--s4)}
.mr-fact{display:flex;gap:var(--s2);align-items:center;font-size:var(--t14);font-weight:700}.mr-fact svg{color:var(--c-hi)}
@media(min-width:1024px){.mr-hero-g{grid-template-columns:1.05fr 1fr}.mr-hero-img{position:relative;inset:auto;z-index:1;margin:0 calc((100vw - var(--max))/-2 + 0px) 0 -120px}.mr-hero-img .mr-photo{aspect-ratio:16/11;height:auto;clip-path:polygon(12% 0,100% 0,100% 100%,0 100%);border-radius:var(--r2)}.mr-hero-img .mr-photo::after{background:linear-gradient(135deg,rgba(31,79,224,.38),rgba(5,7,13,.25))}.mr-facts{grid-template-columns:repeat(4,1fr)}}
/* fleet */
.mr-filters{display:flex;gap:var(--s2);flex-wrap:wrap;margin-bottom:var(--s5)}
.mr-chip{min-height:44px;padding:0 var(--s4);background:none;border:1px solid var(--c-line);color:var(--c-mute);font-weight:700;font-size:var(--t14);cursor:pointer;clip-path:var(--slash);transition:all var(--dur) var(--ease)}
.mr-chip[aria-pressed="true"]{background:var(--c-action);color:#fff;border-color:var(--c-action)}
.mr-fleet{display:grid;gap:var(--s5)}
.mr-bike{background:var(--c-ink);border:1px solid var(--c-line);border-radius:var(--r2);padding:var(--s3);transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
.mr-bike:hover{transform:translateY(-6px);box-shadow:var(--sh2)}.mr-bike:hover img{transform:scale(1.06)}
.mr-bike .mr-photo{aspect-ratio:3/2}
.mr-tag{position:absolute;right:0;bottom:var(--s3);z-index:2;background:var(--c-action);color:#fff;font-family:var(--mr-f-display);font-weight:800;font-size:var(--t16);padding:var(--s1) var(--s4) var(--s1) var(--s3);clip-path:polygon(14px 0,100% 0,100% 100%,0 100%)}
.mr-bike h3{font-size:var(--t28);margin:var(--s3) 0 var(--s2)}.mr-spec{display:flex;flex-wrap:wrap;gap:var(--s2);margin-bottom:var(--s2)}
.mr-spec li{font-size:var(--t12);font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--c-hi);border:1px solid var(--c-line);padding:0 var(--s2);border-radius:var(--r1)}
.mr-bike p{color:var(--c-mute);font-size:var(--t14)}.mr-det{margin-top:var(--s3);padding:var(--s3);background:var(--c-navy);font-size:var(--t14);border-left:2px solid var(--c-action)}
.mr-bike-cta{display:flex;flex-wrap:wrap;gap:var(--s2);margin-top:var(--s3);align-items:center}
@media(min-width:768px){.mr-fleet{grid-template-columns:repeat(2,1fr)}.mr-bike:nth-child(odd){margin-top:var(--s5)}}
@media(min-width:1024px){.mr-fleet{grid-template-columns:repeat(3,1fr)}.mr-bike:nth-child(odd){margin-top:0}.mr-bike:nth-child(3n+2){margin-top:var(--s6)}}
/* rate card */
.mr-two{display:grid;gap:var(--s6)}@media(min-width:1024px){.mr-two{grid-template-columns:1.3fr 1fr;align-items:start}}
.mr-receipt{background:var(--c-text);color:var(--c-ink);padding:var(--s5) var(--s4);font-family:ui-monospace,Menlo,Consolas,monospace;font-size:var(--t14);position:relative;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),95% 100%,90% calc(100% - 12px),85% 100%,80% calc(100% - 12px),75% 100%,70% calc(100% - 12px),65% 100%,60% calc(100% - 12px),55% 100%,50% calc(100% - 12px),45% 100%,40% calc(100% - 12px),35% 100%,30% calc(100% - 12px),25% 100%,20% calc(100% - 12px),15% 100%,10% calc(100% - 12px),5% 100%,0 calc(100% - 12px))}
.mr-receipt h3{font-family:var(--mr-f-display);font-size:var(--t20);text-transform:uppercase;font-style:italic;margin-bottom:var(--s3)}
.mr-rt{width:100%;border-collapse:collapse}.mr-rt th,.mr-rt td{text-align:right;padding:var(--s2) 0;border-bottom:1px dashed #6a7388}.mr-rt th:first-child,.mr-rt td:first-child{text-align:left}.mr-rt th{font-size:var(--t12);text-transform:uppercase;letter-spacing:.1em}
.mr-rt small{display:block;color:#3a4260;font-size:var(--t12)}.mr-note{margin-top:var(--s3);font-size:var(--t12);color:#3a4260}
.mr-checks li{display:flex;gap:var(--s2);padding:var(--s2) 0;border-bottom:1px solid var(--c-line)}.mr-checks svg{color:var(--c-hi)}
.mr-sub{font-family:var(--mr-f-display);font-weight:700;text-transform:uppercase;font-size:var(--t14);letter-spacing:.14em;color:var(--c-hi);margin:var(--s5) 0 var(--s2)}.mr-sub:first-child{margin-top:0}
.mr-add{display:flex;justify-content:space-between;padding:var(--s2) 0;border-bottom:1px solid var(--c-line)}
/* ticket */
.mr-ticket{display:grid;border:1px solid var(--c-line);border-radius:var(--r2);background:var(--c-ink)}
.mr-req{display:flex;gap:var(--s4);padding:var(--s4);border-bottom:1px dashed var(--c-line)}.mr-req:last-child{border:0}
.mr-num{font-family:var(--mr-f-display);font-weight:800;font-style:italic;font-size:var(--t40);color:var(--c-action);line-height:1;min-width:56px}
.mr-req h3{font-size:var(--t20);margin-bottom:var(--s1)}.mr-req p{color:var(--c-mute);font-size:var(--t14)}
@media(min-width:768px){.mr-ticket{grid-template-columns:1fr 1fr}.mr-req:nth-child(odd){border-right:1px dashed var(--c-line)}}
/* why */
.mr-why{display:grid;gap:var(--s6)}@media(min-width:1024px){.mr-why{grid-template-columns:5fr 7fr;align-items:center}}
.mr-wl li{display:grid;grid-template-columns:48px 1fr;gap:var(--s3);padding:var(--s4) 0;border-bottom:1px solid var(--c-line)}.mr-wl li:first-child{padding-top:0}
.mr-wl h3{font-size:var(--t20);margin-bottom:var(--s1)}.mr-wl p{color:var(--c-mute);font-size:var(--t14)}.mr-wl svg{color:var(--c-hi);width:32px;height:32px}
/* steps */
.mr-steps{position:relative;display:grid;gap:var(--s6);padding-left:var(--s6)}
.mr-line{position:absolute;left:11px;top:8px;bottom:8px;width:2px;background:var(--c-line)}.mr-line i{display:block;width:100%;height:var(--p,0%);background:var(--c-hi);box-shadow:0 0 12px var(--c-hi)}
.mr-step{position:relative}.mr-step::before{content:"";position:absolute;left:calc(var(--s6) * -1 + 5px);top:8px;width:14px;height:14px;background:var(--c-action);transform:skewX(-14deg);border:2px solid var(--c-ink)}
.mr-step h3{font-size:var(--t28);margin-bottom:var(--s2)}.mr-step p{color:var(--c-mute);max-width:440px}
@media(min-width:1024px){.mr-steps{grid-template-columns:repeat(4,1fr);padding:var(--s6) 0 0;gap:var(--s5)}.mr-line{left:0;right:0;top:12px;bottom:auto;height:2px;width:auto}.mr-line i{width:var(--p,0%);height:100%}.mr-step::before{left:0;top:-42px}.mr-step h3{font-size:var(--t20)}}
/* about */
.mr-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--s4);margin-top:var(--s5)}.mr-stat b{display:block;font-family:var(--mr-f-display);font-style:italic;font-weight:800;font-size:var(--t64);line-height:1;color:var(--c-hi)}.mr-stat span{color:var(--c-mute);font-size:var(--t14)}
.mr-about p+p{margin-top:var(--s3)}.mr-about p{color:var(--c-mute)}
/* testimonials */
.mr-tm{display:grid;gap:var(--s4)}@media(min-width:768px){.mr-tm{grid-template-columns:repeat(6,1fr)}.mr-q:nth-child(1){grid-column:span 4}.mr-q:nth-child(2){grid-column:span 2}.mr-q:nth-child(3){grid-column:span 2}.mr-q:nth-child(4){grid-column:span 4}}
.mr-q{background:var(--c-ink);border:1px solid var(--c-line);padding:var(--s5);border-radius:var(--r2)}.mr-q blockquote{margin:var(--s3) 0}.mr-q:nth-child(1) blockquote{font-size:var(--t20)}
.mr-stars{display:flex;gap:2px;color:var(--c-hi)}.mr-stars svg{width:18px;height:18px;fill:currentColor}
.mr-who{display:flex;gap:var(--s3);align-items:center}.mr-av{width:44px;height:44px;background:var(--c-action);color:#fff;display:grid;place-items:center;font-family:var(--mr-f-display);font-weight:800;clip-path:var(--slash)}
.mr-who small{display:block;color:var(--c-mute)}
/* faq */
.mr-faq{border-top:1px solid var(--c-line)}.mr-faq button{width:100%;min-height:64px;display:flex;justify-content:space-between;align-items:center;gap:var(--s3);background:none;border:0;border-bottom:1px solid var(--c-line);text-align:left;font-weight:700;font-size:var(--t16);cursor:pointer;padding:var(--s2) 0}
.mr-faq button svg{transition:transform var(--dur) var(--ease);color:var(--c-hi)}.mr-faq button[aria-expanded="true"] svg{transform:rotate(45deg)}
.mr-ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease)}.mr-ans.mr-o{grid-template-rows:1fr}.mr-ans>div{overflow:hidden}.mr-ans p{color:var(--c-mute);padding:var(--s3) 0 var(--s4);max-width:680px}
/* contact */
.mr-info{display:grid;gap:var(--s2)}
.mr-info li{display:flex;align-items:flex-start;gap:var(--s3);padding:var(--s3) var(--s4);color:var(--c-mute);background:var(--c-ink);border:1px solid var(--c-line);border-left:2px solid var(--c-action);border-radius:var(--r2);transition:border-color var(--dur) var(--ease)}
.mr-info li:hover{border-color:var(--c-hi)}
.mr-info svg{color:var(--c-hi);margin-top:2px}.mr-info b{color:var(--c-text);display:block}
.mr-form{display:grid;gap:var(--s3);margin-top:var(--s5)}.mr-form label{display:grid;gap:var(--s1);font-size:var(--t14);font-weight:700}
.mr-form input,.mr-form select,.mr-form textarea{min-height:48px;background:var(--c-ink);border:1px solid var(--c-line);border-radius:var(--r1);padding:var(--s2) var(--s3);transition:border-color var(--dur)}
.mr-form input:focus,.mr-form select:focus,.mr-form textarea:focus{border-color:var(--c-hi);outline:none;box-shadow:0 0 0 2px rgba(53,176,255,.35)}.mr-form textarea{min-height:120px;resize:vertical}
@media(min-width:768px){.mr-f2{display:grid;grid-template-columns:1fr 1fr;gap:var(--s3)}}
.mr-map{height:360px;border-radius:var(--r2);border:1px solid var(--c-line);box-shadow:var(--sh1);overflow:hidden;margin-top:var(--s4);background:var(--c-navy)}
.mr-map .leaflet-tile{filter:grayscale(1) invert(.92) contrast(.9) sepia(.5) hue-rotate(185deg) saturate(2.2)}
/* footer */
.mr-foot{border-top:1px solid var(--c-line);padding:var(--s7) 0 var(--s4)}.mr-fg{display:grid;gap:var(--s5)}@media(min-width:768px){.mr-fg{grid-template-columns:1.2fr 1fr 1fr}}
.mr-foot li a{display:flex;align-items:center;min-height:44px;color:var(--c-mute)}.mr-foot li a:hover{color:var(--c-text)}
.mr-soc{display:flex;gap:var(--s2)}.mr-soc a{width:44px;height:44px;border:1px solid var(--c-line);border-radius:var(--r1);display:grid;place-items:center;color:var(--c-mute)}
.mr-copy{margin-top:var(--s6);color:var(--c-mute);font-size:var(--t12)}
@media(prefers-reduced-motion:reduce){.mr-root *{transition-duration:1ms!important;animation:none!important}.mr-rv{opacity:1;transform:none}}
`;

// ============================================================
// DATA
// ============================================================
type Cat = "scooter" | "underbone" | "big bike";
interface Bike { id: string; name: string; cat: Cat; cc: number; trans: string; fuel: string; rate: number; desc: string; more: string }
const BIKES: Bike[] = [
  { id: "click-125", name: "Honda Click 125", cat: "scooter", cc: 125, trans: "Automatic", fuel: "Gasoline", rate: 600, desc: "Light, easy and thrifty. Good for first-time renters and short city runs.", more: "Under-seat storage fits a helmet and a small bag. About 45 km per liter in town." },
  { id: "nmax-155", name: "Yamaha NMAX 155", cat: "scooter", cc: 155, trans: "Automatic", fuel: "Gasoline", rate: 800, desc: "Roomier seat and steadier on the highway. Our pick for two-person rides.", more: "ABS, large under-seat space, and a phone holder on request. Comfortable for Tagaytay day trips." },
  { id: "xrm-125", name: "Honda XRM 125", cat: "underbone", cc: 125, trans: "4-speed manual", fuel: "Gasoline", rate: 500, desc: "The everyday Philippine workhorse. Tough, cheap to run, easy to park.", more: "Manual clutch-less shifting. Ideal for rough barangay roads and long rentals." },
  { id: "sniper-155", name: "Yamaha Sniper 155", cat: "underbone", cc: 155, trans: "6-speed manual", fuel: "Gasoline", rate: 900, desc: "Sportier underbone with a punchy engine for riders who like gears.", more: "Six-speed gearbox, LED lights, and a firm ride. Best for confident riders." },
  { id: "ninja-400", name: "Kawasaki Ninja 400", cat: "big bike", cc: 399, trans: "6-speed manual", fuel: "Gasoline", rate: 2200, desc: "A manageable big bike for licensed riders. Best for weekend highway rides.", more: "Restricted-code license required. Higher deposit and a short orientation at pickup." },
  { id: "cb650r", name: "Honda CB650R", cat: "big bike", cc: 649, trans: "6-speed manual", fuel: "Gasoline", rate: 2800, desc: "Smooth four-cylinder tourer for long coastal rides out of Cavite.", more: "Experienced riders only. Valid license, ID and full deposit are checked at the shop." },
];
const RATES = [
  { cat: "Scooter", day: 600, week: 3800, month: 13500, off: "weekly 10% off" },
  { cat: "Underbone", day: 500, week: 3200, month: 11500, off: "weekly 8% off" },
  { cat: "Big bike", day: 2200, week: 14000, month: 50000, off: "weekly 9% off" },
];
const INCLUDED = ["Helmet for the rider", "Basic roadside assistance within Cavite", "150 km per day, then PHP 5 per extra km", "Phone holder on request", "Raincoat on request", "Cleaned, fueled-check unit at pickup"];
const ADDONS = [["Extra helmet", "PHP 100 / day"], ["Delivery within Bacoor", "PHP 200"], ["Top box", "PHP 150 / day"]];
const REQS = [
  ["Valid driver's license", "Philippine or international license, valid for the whole rental. Minimum age 18 (21 for big bikes)."],
  ["Government ID", "One valid government ID. Foreign guests bring their passport."],
  ["Security deposit", "PHP 2,000 for scooters and underbones, PHP 10,000 for big bikes. Refunded on return after inspection."],
  ["Payment", "Cash, GCash or bank transfer. Rental fee is paid at pickup."],
  ["Return condition", "Return with the same fuel level, no new damage, and the key and helmet."],
];
const WHY = [
  [IWrench, "Well-maintained bikes", "Every unit is checked for brakes, tires, oil and lights before it goes out."],
  [IShield, "Honest rates", "The price you are quoted is the price you pay. No hidden fees."],
  [IKey, "Easy process", "Send an inquiry, confirm with us, then pick up the keys. Nothing else."],
  [ICal, "Flexible periods", "One day, one week, one month. Longer rentals get lower daily rates."],
  [IPhone, "Real support", "Call or message us on the road. We answer and we come to you."],
] as const;
const STEPS = [["Choose your motorcycle", "Browse the fleet and pick the bike that fits your route and license."], ["Send us an inquiry", "Tell us the bike, your dates and how many riders."], ["Confirm with the shop", "We reply with the rate, the requirements and the pickup time."], ["Pick up your motorcycle", "Bring your documents, pay the deposit, check the bike and ride."]];
const REVIEWS = [
  { n: "Mika Santos", bike: "Honda Click 125", len: "3 days", t: "Easy from start to finish. The bike was clean, the helmet fit, and they explained the fuel rule at pickup. Returned it and got the deposit back the same hour.", s: 5 },
  { n: "Daniel Weber", bike: "Yamaha NMAX 155", len: "1 week", t: "Rented for a week around Tagaytay and Batangas. One flat tire, and the shop sorted it out within the hour.", s: 5 },
  { n: "Jerome Alcala", bike: "Honda XRM 125", len: "1 month", t: "Cheaper than commuting by taxi. Monthly rate is fair.", s: 4 },
  { n: "Aileen Cruz", bike: "Kawasaki Ninja 400", len: "2 days", t: "Straight answers about the license and deposit before I traveled. No surprises at pickup, and the bike was in great shape.", s: 5 },
];
const FAQS = [
  ["Can tourists rent a motorcycle?", "Yes. Bring your passport and a valid home or international driver's license."],
  ["What if the bike breaks down?", "Call us right away. Within Cavite we send help or swap the unit. Breakdowns that are not your fault cost nothing."],
  ["Can I take it on a ferry?", "Yes for nearby routes, if you tell us first. Cross-island trips need approval and are not covered by assistance."],
  ["What if I return late?", "A one-hour grace period applies. After that each extra hour is charged at 10% of the daily rate, up to a full day."],
  ["Is there a mileage limit?", "150 km per day. Extra kilometers are PHP 5 each. Weekly and monthly rentals average the limit over the period."],
  ["How do I get my deposit back?", "We inspect the bike at return. If there is no new damage and the fuel level matches, the deposit is returned on the spot."],
  ["What is the fuel policy?", "Return the bike with the same fuel level you received it at. Otherwise we charge the difference at pump price."],
  ["Do you offer pickup outside the shop?", "Delivery within Bacoor is PHP 200. Ask us about other areas."],
];

// ============================================================
// HOOKS
// ============================================================
function useInView<T extends HTMLElement>(): [React.RefObject<T | null>, boolean] {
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
function useScrolled(limit: number): boolean {
  const [v, setV] = useState(false);
  useEffect(() => {
    const f = () => setV(window.scrollY > limit);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [limit]);
  return v;
}
const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

// ============================================================
// ICONS (24px grid, 1.75 stroke)
// ============================================================
const Svg = ({ children }: { children: ReactNode }) => <svg className="mr-ic" viewBox="0 0 24 24" aria-hidden="true">{children}</svg>;
function IHelmet() { return <Svg><path d="M3 15a9 9 0 0 1 18 0v3H9l-3-3z" /><path d="M12 8h9" /></Svg>; }
function IKey() { return <Svg><circle cx="8" cy="12" r="4" /><path d="M12 12h9M18 12v4M15 12v3" /></Svg>; }
function IFuel() { return <Svg><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M7 8h4M14 9h3a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3" /></Svg>; }
function ILicense() { return <Svg><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M14 10h4M14 14h4M6 16c.5-1.5 5.5-1.5 6 0" /></Svg>; }
function ICal() { return <Svg><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Svg>; }
function IPin() { return <Svg><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Svg>; }
function IWrench() { return <Svg><path d="M14.5 6.5a4 4 0 0 0 5 5L10 21l-4-4 9.5-9.5z" /><path d="M14.5 6.5l3-3 3 3" /></Svg>; }
function IShield() { return <Svg><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></Svg>; }
function IPhone() { return <Svg><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Svg>; }
function IMail() { return <Svg><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Svg>; }
function IClock() { return <Svg><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>; }
function ICheck() { return <Svg><path d="M5 12l5 5 9-10" /></Svg>; }
function IPlus() { return <Svg><path d="M12 5v14M5 12h14" /></Svg>; }
function IMenu() { return <Svg><path d="M4 7h16M4 12h16M4 17h10" /></Svg>; }
function IClose() { return <Svg><path d="M6 6l12 12M18 6L6 18" /></Svg>; }
function IStar() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.4 4.7 1.7 7.2L12 17.800 5.700 21.500l1.700-7.200L2 9.600 9 9z" /></svg>; }
function ISocial({ d }: { d: string }) { return <Svg><path d={d} /></Svg>; }

// ============================================================
// SMALL HELPERS
// ============================================================
/* Staggered scroll reveal wrapper */
function Reveal({ children, d = 0, className = "" }: { children: ReactNode; d?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={`mr-rv ${seen ? "mr-in" : ""} ${className}`} style={{ ["--d" as string]: `${d}ms` }}>{children}</div>;
}
/* Animated number counter */
function Counter({ to, suffix = "", dec = 0 }: { to: number; suffix?: string; dec?: number }) {
  const [ref, seen] = useInView<HTMLElement>();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setV(to); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min((t - t0) / 1200, 1); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <b ref={ref}>{v.toFixed(dec)}{suffix}</b>;
}
/* Single reusable section header: numbered eyebrow, headline, intro */
function SectionHeader({ n, title, intro }: { n: string; title: string; intro: string }) {
  return <Reveal className="mr-sh"><div className="mr-eyebrow">{n} / {title.split(" ")[0]}</div><h2 className="mr-h">{title}</h2><p>{intro}</p></Reveal>;
}
const php = (n: number) => `PHP ${n.toLocaleString("en-PH")}`;
const NAV: [string, string][] = [["Home", "home"], ["Our Motorcycles", "motorcycles"], ["Rates & Requirements", "rates"], ["How It Works", "how"], ["About Us", "about"], ["Contact", "contact"]];

// ============================================================
// SECTIONS
// ============================================================
/* Sticky navbar with compact state and slide-out menu */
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
    <div className="mr-loader" data-done={done ? "1" : "0"} role="status" aria-label="Loading i-Ride Cavite A&M" aria-hidden={done}>
      <div className="mr-loader-logo"><img src={LOGO.url} alt="i-Ride Cavite A&M Motor Rental logo" width={180} height={180} decoding="async" /></div>
      <div className="mr-loader-bar"><i /></div>
      <p>Ride and chill</p>
    </div>
  );
}
function Nav() {
  const sm = useScrolled(40);
  const [open, setOpen] = useState(false);
  const go = (id: string) => { setOpen(false); goTo(id); };
  return (
    <header className={`mr-nav ${sm ? "mr-sm" : ""}`}>
      <div className="mr-wrap mr-nav-in">
        <a href="#home" onClick={(e) => { e.preventDefault(); go("home"); }} aria-label="i-Ride Cavite A&M home"><img className="mr-logo" src={LOGO.url} width={64} height={64} alt="i-Ride Cavite A&M Motor Rental logo" decoding="async" /></a>
        <nav className="mr-links" aria-label="Main">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}>{l}</a>)}</nav>
        <button className="mr-btn mr-p mr-hide-m" style={{ display: "none" }} aria-hidden="true" tabIndex={-1} />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <a className="mr-btn mr-p mr-links" style={{ display: undefined }} href="#contact" onClick={(e) => { e.preventDefault(); go("contact"); }}>Contact Us</a>
          <button className="mr-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><IMenu /></button>
        </div>
      </div>
      <div className={`mr-drawer ${open ? "mr-open" : ""}`} role="dialog" aria-label="Menu" aria-hidden={!open}>
        <button className="mr-x" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}><IClose /></button>
        {NAV.map(([l, id]) => <button key={id} className="mr-dl" tabIndex={open ? 0 : -1} onClick={() => go(id)}>{l}</button>)}
        <button className="mr-btn mr-p" tabIndex={open ? 0 : -1} onClick={() => go("contact")}>Contact Us</button>
      </div>
    </header>
  );
}
/* Hero: oversized headline overlapped by an angled, parallax photo */
function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const f = () => setY(Math.min(window.scrollY, 600) * 0.08);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section id="home" className="mr-hero">
      <div className="mr-wrap">
        <div className="mr-hero-g">
          <div>
            <div className="mr-eyebrow">Motor rental / Cavite</div>
            <h1 className="mr-h" style={{ marginTop: 16 }}>Rent a ride.<span>Ride and chill.</span></h1>
            <p className="mr-lead">Scooters, underbones and big bikes by the day, week or month. Helmet included, deposit refunded on return, pickup from our shop in Bacoor.</p>
            <div className="mr-cta">
              <a className="mr-btn mr-p" href="#motorcycles" onClick={(e) => { e.preventDefault(); goTo("motorcycles"); }}>View Our Motorcycles</a>
              <a className="mr-btn mr-s" href="#rates" onClick={(e) => { e.preventDefault(); goTo("rates"); }}>Rates &amp; Requirements</a>
            </div>
          </div>
          <div className="mr-hero-img"><div className="mr-photo" style={{ transform: `translateY(${y}px)` }}><img src={SITE_IMAGES.hero.url} alt="Rental scooter parked on a narrow street, ready for pickup" width={1400} height={960} loading="eager" fetchPriority="high" decoding="async" /></div></div>
        </div>
        <ul className="mr-facts">
          <li className="mr-fact"><IHelmet />Helmet included</li><li className="mr-fact"><IShield />No hidden fees</li>
          <li className="mr-fact"><IClock />Pickup from 8 AM</li><li className="mr-fact"><IFuel />Daily rates from PHP 500</li>
        </ul>
      </div>
    </section>
  );
}
/* Featured motorcycles: category filter, staggered grid, expandable details */
function Fleet() {
  const [f, setF] = useState<"all" | Cat>("all");
  const [open, setOpen] = useState<string | null>(null);
  const list = BIKES.filter((b) => f === "all" || b.cat === f);
  return (
    <section id="motorcycles" className="mr-sec mr-alt" aria-labelledby="mr-fl">
      <div className="mr-wrap">
        <SectionHeader n="01" title="Our Motorcycles" intro="Every bike below is part of the rental fleet. Rates are per day; weekly and monthly rates are lower." />
        <div className="mr-filters" role="group" aria-label="Filter by category">
          {(["all", "scooter", "underbone", "big bike"] as const).map((c) => <button key={c} className="mr-chip" aria-pressed={f === c} onClick={() => setF(c)}>{c === "all" ? "All" : c[0].toUpperCase() + c.slice(1)}</button>)}
        </div>
        <h3 id="mr-fl" style={{ position: "absolute", left: -9999 }}>Fleet</h3>
        <div className="mr-fleet">
          {list.map((b, i) => (
            <Reveal key={b.id} d={i * 70}>
              <article className="mr-bike">
                <div className="mr-photo"><img src={MOTORCYCLE_IMAGES[b.id].url} alt={`${b.name}, a ${b.cat} available for rent`} width={800} height={533} loading="lazy" decoding="async" /><span className="mr-tag">{php(b.rate)} / day</span></div>
                <h3 className="mr-h">{b.name}</h3>
                <ul className="mr-spec"><li>{b.cc} cc</li><li>{b.trans}</li><li>{b.fuel}</li></ul>
                <p>{b.desc}</p>
                {open === b.id && <div className="mr-det">{b.more}</div>}
                <div className="mr-bike-cta">
                  <button className="mr-btn mr-s" aria-expanded={open === b.id} onClick={() => setOpen(open === b.id ? null : b.id)}>View Details</button>
                  <a className="mr-btn mr-tl" href="#contact" onClick={(e) => { e.preventDefault(); goTo("contact"); }}>Ask About This Bike</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
/* Rates (receipt style) with inclusions, add-ons and policies */
function Rates() {
  return (
    <section id="rates" className="mr-sec" aria-labelledby="mr-rh">
      <div className="mr-wrap">
        <SectionHeader n="02" title="Rates and Inclusions" intro="Pay by the day, or save on weekly and monthly rentals. Prices are in Philippine pesos." />
        <div className="mr-two">
          <Reveal>
            <div className="mr-receipt" role="group" aria-labelledby="mr-rh">
              <h3 id="mr-rh">i-Ride Cavite A&amp;M / Rate card</h3>
              <table className="mr-rt"><thead><tr><th scope="col">Category</th><th scope="col">Day</th><th scope="col">Week</th><th scope="col">Month</th></tr></thead>
                <tbody>{RATES.map((r) => <tr key={r.cat}><td>{r.cat}<small>{r.off}</small></td><td>{r.day.toLocaleString("en-PH")}</td><td>{r.week.toLocaleString("en-PH")}</td><td>{r.month.toLocaleString("en-PH")}</td></tr>)}</tbody></table>
              <p className="mr-note">Fuel: return at the same level you received. Late return: 1-hour grace, then 10% of the daily rate per hour, up to a full day. Prices in PHP. Rates are sample figures; confirm with the shop.</p>
            </div>
          </Reveal>
          <Reveal d={100}>
            <h3 className="mr-sub">What&apos;s included</h3>
            <ul className="mr-checks">{INCLUDED.map((x) => <li key={x}><ICheck />{x}</li>)}</ul>
            <h3 className="mr-sub">Optional add-ons</h3>
            <ul>{ADDONS.map(([a, p]) => <li className="mr-add" key={a}><span>{a}</span><b>{p}</b></li>)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
/* Requirements ticket */
function Requirements() {
  return (
    <section className="mr-sec mr-alt" aria-labelledby="mr-rq">
      <div className="mr-wrap">
        <SectionHeader n="03" title="Requirements and Terms" intro="Bring these on pickup day. The checklist takes five minutes at the shop." />
        <h3 id="mr-rq" style={{ position: "absolute", left: -9999 }}>Rental checklist</h3>
        <ol className="mr-ticket" style={{ listStyle: "none" }}>
          {REQS.map(([t, d], i) => <li className="mr-req" key={t}><span className="mr-num">{String(i + 1).padStart(2, "0")}</span><div><h3 className="mr-h">{t}</h3><p>{d}</p></div></li>)}
        </ol>
      </div>
    </section>
  );
}
/* Why choose us: image beside a ruled list */
function Why() {
  return (
    <section className="mr-sec" aria-labelledby="mr-wh">
      <div className="mr-wrap mr-why">
        <Reveal><div className="mr-photo" style={{ aspectRatio: "3/4" }}><img src={SITE_IMAGES.whyUs.url} alt="Rental scooter parked by a brick wall" width={900} height={1200} loading="lazy" decoding="async" /></div></Reveal>
        <div>
          <SectionHeader n="04" title="Why Choose Us" intro="A small local shop that keeps the bikes clean and the process short." />
          <h3 id="mr-wh" style={{ position: "absolute", left: -9999 }}>Reasons</h3>
          <ul className="mr-wl">{WHY.map(([Ic, t, d], i) => <li key={t}><Ic /><Reveal d={i * 60}><h3 className="mr-h">{t}</h3><p>{d}</p></Reveal></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
/* How it works: line that draws with scroll */
function How() {
  const ref = useRef<HTMLOListElement | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const h = window.innerHeight;
      setP(Math.max(0, Math.min(1, (h * 0.8 - r.top) / (r.height + h * 0.2))) * 100);
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section id="how" className="mr-sec mr-alt">
      <div className="mr-wrap">
        <SectionHeader n="05" title="How It Works" intro="Four steps from inquiry to keys in hand." />
        <ol className="mr-steps" ref={ref} style={{ ["--p" as string]: `${p}%`, listStyle: "none" }}>
          <div className="mr-line" aria-hidden="true"><i /></div>
          {STEPS.map(([t, d], i) => <li className="mr-step" key={t}><Reveal d={i * 80}><h3 className="mr-h">{t}</h3><p>{d}</p></Reveal></li>)}
        </ol>
      </div>
    </section>
  );
}
/* About */
function About() {
  return (
    <section id="about" className="mr-sec">
      <div className="mr-wrap mr-two" style={{ alignItems: "center" }}>
        <div className="mr-about">
          <SectionHeader n="06" title="About Us" intro="Local riders renting to riders, from Bacoor, Cavite." />
          <Reveal>
            <p>i-Ride Cavite A&amp;M started with a few bikes and a simple idea: renting a motorcycle should be as easy as borrowing one from a friend. We still run it that way, with clear rates, clean units and a person who picks up the phone.</p>
            <p>Our commitment is simple. Safe bikes, honest prices and help when you need it, whether you are a tourist, a commuter or out for a weekend ride.</p>
            <div className="mr-stats">
              <div className="mr-stat"><Counter to={25} suffix="+" /><span>Bikes in the fleet</span></div>
              <div className="mr-stat"><Counter to={1200} suffix="+" /><span>Happy renters</span></div>
              <div className="mr-stat"><Counter to={4} /><span>Years operating</span></div>
              <div className="mr-stat"><Counter to={4.9} dec={1} /><span>Average rating</span></div>
            </div>
          </Reveal>
        </div>
        <Reveal d={100}><div className="mr-photo"><img src={SITE_IMAGES.about.url} alt="Motorcycles lined up outside the rental shop" width={1200} height={900} loading="lazy" decoding="async" /></div></Reveal>
      </div>
    </section>
  );
}
/* Testimonials in a varied-size grid */
function Reviews() {
  return (
    <section className="mr-sec mr-alt" aria-labelledby="mr-rv">
      <div className="mr-wrap">
        <SectionHeader n="07" title="Renter Reviews" intro="What riders say after they bring the keys back." />
        <h3 id="mr-rv" style={{ position: "absolute", left: -9999 }}>Reviews</h3>
        <div className="mr-tm">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.n} d={i * 70} className="mr-q">
              <div className="mr-stars" role="img" aria-label={`${r.s} out of 5 stars`}>{Array.from({ length: r.s }, (_, k) => <IStar key={k} />)}</div>
              <blockquote>{r.t}</blockquote>
              <div className="mr-who"><span className="mr-av" aria-hidden="true">{r.n[0]}</span><div><b>{r.n}</b><small>{r.bike} / {r.len}</small></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
/* FAQ accordion */
function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <section className="mr-sec">
      <div className="mr-wrap">
        <SectionHeader n="08" title="Renter FAQ" intro="Quick answers before you send an inquiry." />
        <div className="mr-faq">
          {FAQS.map(([q, a], i) => (
            <div key={q}>
              <h3><button id={`mr-q${i}`} aria-expanded={o === i} aria-controls={`mr-a${i}`} onClick={() => setO(o === i ? null : i)}>{q}<IPlus /></button></h3>
              <div id={`mr-a${i}`} role="region" aria-labelledby={`mr-q${i}`} className={`mr-ans ${o === i ? "mr-o" : ""}`}><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
/* Leaflet types (loaded from CDN) */
interface LMapT { remove: () => void }
interface LeafletT {
  map: (el: HTMLElement, o: object) => LMapT & { setView: (c: [number, number], z: number) => LMapT };
  tileLayer: (u: string, o: object) => { addTo: (m: LMapT) => void };
  marker: (c: [number, number], o: object) => { addTo: (m: LMapT) => { bindPopup: (h: string) => { openPopup: () => void } } };
  divIcon: (o: object) => object;
}
/* Contact: info, UI-only form and interactive Leaflet map */
function Contact() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let map: LMapT | null = null; let dead = false;
    const CSS_ID = "mr-leaflet-css", JS_ID = "mr-leaflet-js", BASE = "https://unpkg.com/leaflet@1.9.4/dist/";
    if (!document.getElementById(CSS_ID)) { const l = document.createElement("link"); l.id = CSS_ID; l.rel = "stylesheet"; l.href = BASE + "leaflet.css"; document.head.appendChild(l); }
    const build = () => {
      const L = (window as unknown as { L?: LeafletT }).L;
      if (dead || !L || !mapRef.current || mapRef.current.childElementCount) return;
      const m = L.map(mapRef.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      map = m;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(m);
      const icon = L.divIcon({ className: "", iconSize: [36, 44], iconAnchor: [18, 44], popupAnchor: [0, -40], html: '<svg width="36" height="44" viewBox="0 0 24 30"><path d="M12 29S2 19 2 11a10 10 0 0 1 20 0c0 8-10 18-10 18z" fill="#1F4FE0" stroke="#35B0FF" stroke-width="1.5"/><circle cx="12" cy="11" r="4" fill="#D5D9E0"/></svg>' });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(m).bindPopup(`<b>${MAP_CONFIG.markerLabel}</b><br/>Aguinaldo Highway, Bacoor, Cavite`);
    };
    const ex = document.getElementById(JS_ID) as HTMLScriptElement | null;
    if ((window as unknown as { L?: LeafletT }).L) build();
    else if (ex) ex.addEventListener("load", build);
    else { const s = document.createElement("script"); s.id = JS_ID; s.src = BASE + "leaflet.js"; s.async = true; s.onload = build; document.body.appendChild(s); }
    return () => { dead = true; if (map) map.remove(); };
  }, []);
  return (
    <section id="contact" className="mr-sec mr-alt">
      <div className="mr-wrap mr-two">
        <div>
          <SectionHeader n="09" title="Contact and Pickup" intro="Send an inquiry with the bike you want and your dates. We reply with rates and pickup time." />
          <Reveal><ul className="mr-info">
            <li><IPin /><span><b>Pickup shop</b>Aguinaldo Highway, Bacoor, Cavite</span></li>
            <li><IPhone /><span><b>Phone / Viber</b>+63 900 000 0000</span></li>
            <li><IMail /><span><b>Email</b>hello@iridecavite.example</span></li>
            <li><IClock /><span><b>Hours</b>Daily, 8 AM to 8 PM</span></li>
          </ul></Reveal>
          <Reveal><div className="mr-form">
            <div className="mr-f2"><label htmlFor="mr-n">Full name<input id="mr-n" type="text" placeholder="Juan Dela Cruz" autoComplete="name" /></label><label htmlFor="mr-e">Email<input id="mr-e" type="email" placeholder="you@email.com" autoComplete="email" /></label></div>
            <div className="mr-f2"><label htmlFor="mr-p">Phone number<input id="mr-p" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></label>
              <label htmlFor="mr-b">Motorcycle of interest<select id="mr-b" defaultValue="">{<option value="" disabled>Choose a bike</option>}{BIKES.map((b) => <option key={b.id}>{b.name}</option>)}</select></label></div>
            <label htmlFor="mr-r">Rental period<input id="mr-r" type="text" placeholder="3 days, starting Dec 12" /></label>
            <label htmlFor="mr-m">Message<textarea id="mr-m" placeholder="Number of riders, pickup time, questions" /></label>
            <div><button type="button" className="mr-btn mr-p">Send Inquiry</button></div>
          </div></Reveal>
        </div>
        <Reveal d={100}>
          <div className="mr-photo" style={{ aspectRatio: "16/9" }}><img src={SITE_IMAGES.contact.url} alt="Pickup location street front with a parked scooter" width={1200} height={675} loading="lazy" decoding="async" /></div>
          <div ref={mapRef} className="mr-map" role="region" aria-label="Map showing the i-Ride Cavite A&M pickup shop in Bacoor, Cavite" />
        </Reveal>
      </div>
    </section>
  );
}
/* Standard footer */
function Footer() {
  return (
    <footer className="mr-foot">
      <div className="mr-wrap">
        <div className="mr-fg">
          <div><img src={LOGO.url} width={72} height={72} alt="i-Ride Cavite A&M Motor Rental logo" loading="lazy" decoding="async" style={{ borderRadius: "50%" }} /><p style={{ color: "var(--c-mute)", margin: "16px 0", maxWidth: 280 }}>Motorcycle rental in Bacoor, Cavite. Daily, weekly and monthly.</p>
            <div className="mr-soc"><a href="#contact" aria-label="Facebook"><ISocial d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></a><a href="#contact" aria-label="Instagram"><ISocial d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /></a></div></div>
          <nav aria-label="Footer"><ul>{NAV.map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); goTo(id); }}>{l}</a></li>)}</ul></nav>
          <ul className="mr-info"><li><IPin />Aguinaldo Highway, Bacoor, Cavite</li><li><IPhone />+63 900 000 0000</li><li><IMail />hello@iridecavite.example</li><li><IClock />Daily, 8 AM to 8 PM</li></ul>
        </div>
        <p className="mr-copy">&copy; 2026 i-Ride Cavite A&amp;M Motor Rental. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ============================================================
// PAGE
// ============================================================
export default function Page() {
  useEffect(() => {
    let l = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!l) { l = document.createElement("link"); l.rel = "icon"; document.head.appendChild(l); }
    l.href = LOGO.url;
  }, []);
  return (
    <div className={`mr-root ${display.variable} ${body.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader />
      <Nav />
      <main>
        <Hero /><Fleet /><Rates /><Requirements /><Why /><How /><About /><Reviews /><Faq /><Contact />
      </main>
      <Footer />
    </div>
  );
}