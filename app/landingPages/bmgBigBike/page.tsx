"use client";
/* eslint-disable @next/next/no-img-element */
/*
  BRAND BRIEF: BMG Bigbike Rentals
  Mark: a crest with chamfered shoulders and a notched V base, holding interlocked "BMG" letters, with the wordmark "BIGBIKE RENTALS" set below.
  Colors (sampled from the logo, plus neutrals tinted toward it):
    Ink #0B0B0C      surfaces (dark sections, nav, footer)
    Graphite #1E1E20 raised surfaces, secondary buttons on dark
    Steel #B3B3B6    muted text on dark
    Bone #EFEFEC     surfaces (light sections), tinted toward the logo's gray
    White #FFFFFF    action and highlight on dark; Ink is action on light
  Personality: rugged, premium, no-nonsense. Style: chamfered and monochrome.
  Fonts: Barlow Condensed (display, angular and condensed like the crest) and Inter (body).
  Avoid: bright accent colors, gradients, glow, rounded pill shapes, scooters or small bikes, racing or stunt imagery, booking language.
*/
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Barlow_Condensed, Inter } from "next/font/google";

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--mr-display", display: "swap", fallback: ["Arial Narrow", "Impact", "sans-serif"] });
const body = Inter({ subsets: ["latin"], variable: "--mr-body", display: "swap", fallback: ["system-ui", "Arial", "sans-serif"] });

interface ImageRef { label: string; url: string }

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
// NOTE: this is a Facebook CDN link and it expires. Re-host the logo and paste the permanent link here.
const LOGO: ImageRef = {
  label: "Brand logo (navbar, loader, footer, favicon)",
  url: "https://scontent.fmnl17-3.fna.fbcdn.net/v/t39.30808-1/455234568_505315215347097_7265926480696564872_n.jpg?stp=dst-jpg_tt6&cstp=mx500x500&ctp=s200x200&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=624mQ6jr_lIQ7kNvwG6TmMj&_nc_oc=Adou-s2ZKp3TR9mpxZPWQvUlj_RG9BUHHqZOqbIiYguFPo4h-kcfXndBsPx6wN-dg5g&_nc_zt=24&_nc_ht=scontent.fmnl17-3.fna&_nc_gid=_gAhklv-ZeHEzBqtpznoZg&_nc_ss=7b389&oh=00_AQWqLODEw_Ffy6CAIgBlcjBZZjeuZcEmKKqss-qTGB1REw&oe=6B12C8BE",
};

// ===== SITE IMAGES =====
const unsplash = (id: string): string => "https://unsplash.com/photos/" + id + "/download?force=true&w=1600";
const SITE_IMAGES: Record<"hero" | "about" | "whyUs" | "contact", ImageRef> = {
  hero: { label: "HERO - black big bike parked at dusk, ready for pickup", url: unsplash("Xd3JyigUWsQ") },
  about: { label: "ABOUT US - bike parked in the shop garage", url: unsplash("3owafIwC484") },
  whyUs: { label: "WHY CHOOSE US - side image, maintained bike outdoors", url: unsplash("84lRlahWjbU") },
  contact: { label: "CONTACT - bike parked in front of the pickup building", url: unsplash("Itm1o8D6OIs") },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, ImageRef> = {
  ninja650: { label: "MOTORCYCLE - Kawasaki Ninja 650 (sport)", url: unsplash("-jXrgovIn0M") },
  mt09: { label: "MOTORCYCLE - Yamaha MT-09 (naked)", url: unsplash("RV4N8KaU1M8") },
  cb650r: { label: "MOTORCYCLE - Honda CB650R (naked)", url: unsplash("7xwxqzjt6CY") },
  tiger900: { label: "MOTORCYCLE - Triumph Tiger 900 (adventure)", url: unsplash("klTmVupvGVk") },
  rebel1100: { label: "MOTORCYCLE - Honda Rebel 1100 (cruiser)", url: unsplash("ndZV4s4lFFU") },
  iron883: { label: "MOTORCYCLE - Harley-Davidson Iron 883 (cruiser)", url: unsplash("A9tP39BIn28") },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in the Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "BMG Bigbike Rentals pickup shop",
};

// ===== TOKENS AND CSS =====
const CSS = `
.mr-root{--c-ink:#0b0b0c;--c-graphite:#1e1e20;--c-steel:#b3b3b6;--c-bone:#efefec;--c-bone2:#dcdcd8;--c-white:#fff;--c-mute-l:#4a4a4e;--c-line-d:#34343a;--c-line-l:#c4c4bf;
--f-display:var(--mr-display),"Arial Narrow",Impact,sans-serif;--f-body:var(--mr-body),system-ui,Arial,sans-serif;
--t-12:12px;--t-14:14px;--t-16:16px;--t-20:20px;--t-28:28px;--t-40:clamp(32px,5vw,40px);--t-64:clamp(44px,8vw,64px);--t-96:clamp(56px,12vw,96px);
--s-4:4px;--s-8:8px;--s-16:16px;--s-24:24px;--s-32:32px;--s-48:48px;--s-64:64px;--s-96:96px;--sec:clamp(64px,9vw,96px);--gut:clamp(16px,3vw,32px);--max:1200px;
--r-sm:2px;--r-md:4px;--cut-sm:8px;--cut-md:24px;
--clip-sm:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);
--clip-md:polygon(24px 0,100% 0,100% calc(100% - 24px),calc(100% - 24px) 100%,0 100%,0 24px);
--shadow-1:0 1px 0 rgba(0,0,0,.25);--shadow-2:0 12px 32px rgba(0,0,0,.35);
--ease:cubic-bezier(.2,.7,.2,1);--dur:240ms;
font-family:var(--f-body);font-size:var(--t-16);line-height:1.6;color:var(--tx);background:var(--bg);-webkit-font-smoothing:antialiased;position:relative;overflow-x:hidden}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box;margin:0;padding:0}
.mr-root img{display:block;max-width:100%}.mr-root a{color:inherit}.mr-root ul,.mr-root ol{list-style:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit}
.mr-dark{--bg:var(--c-ink);--tx:var(--c-white);--mut:var(--c-steel);--line:var(--c-line-d);--act:var(--c-white);--act-tx:var(--c-ink);--surf:var(--c-graphite);--surf2:#2a2a2d}
.mr-light{--bg:var(--c-bone);--tx:var(--c-ink);--mut:var(--c-mute-l);--line:var(--c-line-l);--act:var(--c-ink);--act-tx:var(--c-white);--surf:var(--c-white);--surf2:var(--c-bone2)}
.mr-root{--bg:var(--c-ink);--tx:var(--c-white);--mut:var(--c-steel);--line:var(--c-line-d);--act:var(--c-white);--act-tx:var(--c-ink);--surf:var(--c-graphite);--surf2:#2a2a2d}
.mr-sec{background:var(--bg);color:var(--tx);padding:var(--sec) 0;scroll-margin-top:64px}
.mr-wrap{width:min(var(--max),100% - 2*var(--gut));margin-inline:auto}
.mr-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:var(--gut)}
.mr-root :focus-visible{outline:2px solid var(--tx);outline-offset:3px}
.mr-btn:focus-visible{outline:2px solid var(--act-tx);outline-offset:-5px}
.mr-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
/* type */
.mr-h1,.mr-h2,.mr-h3{font-family:var(--f-display);font-weight:700;text-transform:uppercase;letter-spacing:-.01em;line-height:.95}
.mr-h1{font-size:var(--t-96)}.mr-h2{font-size:var(--t-64)}.mr-h3{font-size:var(--t-28);line-height:1.05;letter-spacing:0}
.mr-lead{font-size:var(--t-20);color:var(--mut);max-width:52ch}
.mr-small{font-size:var(--t-14);color:var(--mut)}
/* section header */
.mr-sh{display:grid;gap:var(--s-16);margin-bottom:var(--s-48);max-width:760px}
.mr-eyebrow{display:flex;align-items:center;gap:var(--s-16);font:700 var(--t-14)/1 var(--f-display);letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.mr-eyebrow::before{content:"";width:32px;height:2px;background:var(--tx);transform:skewX(-35deg)}
/* buttons */
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s-8);min-height:48px;padding:0 var(--s-24);border:0;cursor:pointer;text-decoration:none;font:700 var(--t-14)/1 var(--f-display);letter-spacing:.1em;text-transform:uppercase;background:var(--act);color:var(--act-tx);clip-path:var(--clip-sm);transition:transform var(--dur) var(--ease),background var(--dur) var(--ease)}
.mr-btn:hover{transform:translateY(-2px)}.mr-btn svg{transition:transform var(--dur) var(--ease)}.mr-btn:hover svg{transform:translateX(4px)}
.mr-btn-2{background:var(--surf2);color:var(--tx)}.mr-btn-2:focus-visible{outline-color:var(--tx)}
/* keep button labels readable: beat the .mr-root a / .mr-root button resets above */
.mr-root .mr-btn{color:var(--act-tx)}.mr-root .mr-btn-2{color:var(--tx)}
.mr-link{display:inline-flex;align-items:center;gap:var(--s-8);min-height:44px;background:none;border:0;cursor:pointer;font:700 var(--t-14)/1 var(--f-display);letter-spacing:.1em;text-transform:uppercase;color:var(--tx);text-decoration:none;border-bottom:2px solid transparent;transition:border-color var(--dur) var(--ease)}
.mr-link:hover{border-bottom-color:var(--tx)}
.mr-ic{width:24px;height:24px;flex:none}
/* image treatment: grayscale tone, ink fade, chamfered corners */
.mr-img{position:relative;overflow:hidden;clip-path:var(--clip-md);background:var(--c-graphite)}
.mr-img img{width:100%;height:100%;object-fit:cover;filter:grayscale(.9) contrast(1.08) brightness(.88);transition:transform 400ms var(--ease),filter 400ms var(--ease)}
.mr-img::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(11,11,12,.55),transparent 55%);pointer-events:none}
.mr-hover:hover .mr-img img{transform:scale(1.04);filter:grayscale(.6) contrast(1.08) brightness(.95)}
/* reveal */
.mr-reveal{opacity:0;transform:translateY(16px);transition:opacity 400ms var(--ease),transform 400ms var(--ease);transition-delay:var(--d,0ms)}
.mr-reveal.mr-in{opacity:1;transform:none}
/* loader */
.mr-loader{position:fixed;inset:0;z-index:100;display:grid;place-content:center;justify-items:center;gap:var(--s-24);background:var(--c-ink);transition:opacity 400ms var(--ease),visibility 400ms}
.mr-loader[data-done="1"]{opacity:0;visibility:hidden}
.mr-loader-logo{width:min(52vw,220px);aspect-ratio:1;clip-path:var(--clip-md);box-shadow:0 0 0 1px #fff;animation:mr-pulse 1.6s ease-in-out infinite}
.mr-loader-logo img{width:100%;height:100%;object-fit:cover}
.mr-loader-bar{width:min(52vw,220px);height:3px;background:var(--c-line-d);overflow:hidden}
.mr-loader-bar i{display:block;height:100%;background:#fff;transform:translateX(-100%);animation:mr-load 1s var(--ease) forwards}
.mr-loader p{font:600 var(--t-14)/1 var(--f-display);letter-spacing:.2em;text-transform:uppercase;color:var(--c-steel)}
@keyframes mr-pulse{50%{filter:drop-shadow(0 0 22px rgba(255,255,255,.7));transform:scale(1.03)}}
@keyframes mr-load{to{transform:none}}
/* nav */
.mr-nav{position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(11,11,12,.94);border-bottom:1px solid var(--c-line-d);color:#fff;--logo:48px;transition:height var(--dur) var(--ease)}
.mr-nav .mr-wrap{display:flex;align-items:center;justify-content:space-between;height:76px;transition:height var(--dur) var(--ease)}
.mr-nav[data-s="1"]{--logo:36px}.mr-nav[data-s="1"] .mr-wrap{height:60px}
.mr-brand{display:flex;align-items:center;gap:var(--s-16);text-decoration:none;font:700 var(--t-20)/1 var(--f-display);letter-spacing:.06em;text-transform:uppercase}
.mr-logo{width:var(--logo);height:var(--logo);clip-path:var(--clip-sm);transition:width var(--dur) var(--ease),height var(--dur) var(--ease)}
.mr-logo img{width:100%;height:100%;object-fit:cover}
.mr-links{display:none;gap:var(--s-24)}
.mr-links a{display:inline-flex;align-items:center;min-height:44px;font-size:var(--t-14);color:var(--c-steel);text-decoration:none;transition:color var(--dur) var(--ease)}
.mr-links a:hover{color:#fff}
.mr-nav-cta{display:none}
.mr-burger{display:inline-grid;place-items:center;width:44px;height:44px;background:none;border:0;color:#fff;cursor:pointer}
.mr-drawer{position:fixed;inset:0 0 0 auto;width:min(86vw,360px);z-index:60;background:var(--c-ink);color:#fff;border-left:1px solid var(--c-line-d);padding:var(--s-24);display:flex;flex-direction:column;gap:var(--s-8);transform:translateX(100%);visibility:hidden;transition:transform var(--dur) var(--ease),visibility var(--dur)}
.mr-drawer[data-open="1"]{transform:none;visibility:visible}
.mr-drawer a{display:flex;align-items:center;min-height:52px;font:700 var(--t-28)/1 var(--f-display);text-transform:uppercase;text-decoration:none;border-bottom:1px solid var(--c-line-d)}
.mr-drawer .mr-burger{align-self:flex-end}
.mr-scrim{position:fixed;inset:0;z-index:55;background:rgba(0,0,0,.6);opacity:0;visibility:hidden;transition:opacity var(--dur) var(--ease),visibility var(--dur)}
.mr-scrim[data-open="1"]{opacity:1;visibility:visible}
/* hero */
.mr-hero{position:relative;padding:calc(76px + var(--s-48)) 0 0;overflow:hidden}
.mr-hero-grid{position:relative;align-items:center;min-height:min(78vh,720px)}
.mr-hero-copy{grid-column:1/-1;grid-row:1;position:relative;z-index:2;display:grid;gap:var(--s-24);align-content:center;padding:var(--s-32) 0}
.mr-hero-copy .mr-h1{max-width:9ch}
.mr-hero-img{position:absolute;inset:0;z-index:1;height:auto}
.mr-hero-img .mr-img{height:100%}
.mr-hero-img .mr-img::after{background:linear-gradient(180deg,rgba(11,11,12,.72),rgba(11,11,12,.88))}
.mr-parallax{transform:translate3d(0,var(--py,0px),0);will-change:transform}
.mr-ctas{display:flex;flex-wrap:wrap;gap:var(--s-16)}
.mr-facts{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);margin-top:var(--s-48)}
.mr-fact{display:flex;align-items:center;gap:var(--s-16);padding:var(--s-24) var(--s-16) var(--s-24) 0;font:600 var(--t-16)/1.2 var(--f-body)}
.mr-fact small{display:block;font-size:var(--t-12);font-weight:400;color:var(--mut)}
/* fleet */
.mr-filters{display:flex;flex-wrap:wrap;gap:var(--s-8);margin-bottom:var(--s-32)}
.mr-chip{min-height:44px;padding:0 var(--s-24);border:1px solid var(--line);background:none;color:var(--tx);cursor:pointer;font:700 var(--t-14)/1 var(--f-display);letter-spacing:.1em;text-transform:uppercase;transition:background var(--dur) var(--ease),color var(--dur) var(--ease)}
.mr-chip:hover{background:var(--surf2)}.mr-chip[aria-pressed="true"]{background:var(--act);color:var(--act-tx);border-color:var(--act)}
.mr-fleet{display:grid;gap:var(--gut);grid-template-columns:1fr}
.mr-bike{display:grid;gap:var(--s-16);align-content:start}
.mr-bike .mr-img{aspect-ratio:4/3}
.mr-tag{position:absolute;left:0;bottom:0;z-index:2;padding:var(--s-8) var(--s-16) var(--s-8) var(--s-24);background:var(--c-white);color:var(--c-ink);font:700 var(--t-20)/1 var(--f-display);clip-path:polygon(0 0,calc(100% - 10px) 0,100% 100%,0 100%)}
.mr-tag small{font-size:var(--t-12);font-weight:600;letter-spacing:.08em}
.mr-spec{display:flex;flex-wrap:wrap;gap:var(--s-8) var(--s-16);font-size:var(--t-14);color:var(--mut)}
.mr-spec b{color:var(--tx);font-weight:600}
.mr-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease)}
.mr-more[data-open="1"]{grid-template-rows:1fr}
.mr-more>div{overflow:hidden;font-size:var(--t-14);color:var(--mut);border-left:2px solid var(--tx);padding-left:var(--s-16)}
.mr-more[data-open="1"]>div{padding-block:var(--s-8)}
.mr-row{display:flex;flex-wrap:wrap;gap:var(--s-16);align-items:center}
/* rate card receipt */
.mr-split{display:grid;gap:var(--s-48);grid-template-columns:1fr}
.mr-receipt{position:relative;background:var(--surf);color:var(--c-white);padding:var(--s-32) var(--s-24) var(--s-48);box-shadow:var(--shadow-2);margin-bottom:12px}
.mr-receipt::after{content:"";position:absolute;left:0;right:0;bottom:-12px;height:12px;background:linear-gradient(-45deg,transparent 8px,var(--surf) 0),linear-gradient(45deg,transparent 8px,var(--surf) 0);background-size:16px 16px}
.mr-receipt h3{margin-bottom:var(--s-16)}
.mr-rate{display:grid;grid-template-columns:1.2fr 1fr 1fr 1fr;gap:var(--s-8);padding:var(--s-8) 0;border-bottom:1px dashed var(--c-line-d);font-size:var(--t-14);align-items:baseline}
.mr-rate b{font:700 var(--t-20)/1 var(--f-display);text-transform:uppercase}
.mr-rate.mr-head{font-size:var(--t-12);color:var(--c-steel);font-weight:600}
.mr-note{margin-top:var(--s-16);font-size:var(--t-12);color:var(--c-steel)}
.mr-incl{display:grid;gap:var(--s-16)}
.mr-check li{display:flex;gap:var(--s-16);align-items:flex-start;padding:var(--s-8) 0;border-bottom:1px solid var(--line)}
.mr-check svg{margin-top:2px}
.mr-addons{display:grid;gap:0}
.mr-addons li{display:flex;justify-content:space-between;gap:var(--s-16);padding:var(--s-8) 0;border-bottom:1px dotted var(--line)}
.mr-policy{display:grid;gap:var(--s-16);margin-top:var(--s-16);padding:var(--s-16);background:var(--surf2)}
/* ticket */
.mr-ticket{position:relative;display:grid;background:var(--surf);color:var(--c-ink);box-shadow:var(--shadow-2)}
.mr-ticket-main{padding:var(--s-32) var(--s-24)}
.mr-ticket-stub{padding:var(--s-32) var(--s-24);background:var(--c-ink);color:#fff;display:grid;gap:var(--s-16);align-content:start;border-top:2px dashed var(--c-steel)}
.mr-reqs{counter-reset:r;display:grid;gap:var(--s-16)}
.mr-reqs li{counter-increment:r;display:grid;grid-template-columns:40px 1fr;gap:var(--s-16)}
.mr-reqs li::before{content:counter(r);display:grid;place-items:center;width:40px;height:40px;border:2px solid var(--c-ink);font:700 var(--t-20)/1 var(--f-display)}
.mr-reqs b{display:block}.mr-reqs span{font-size:var(--t-14);color:var(--c-mute-l)}
.mr-stub-big{font:700 var(--t-40)/1 var(--f-display)}
/* why */
.mr-why-img{aspect-ratio:4/5;max-height:640px}
.mr-why-list li{display:grid;grid-template-columns:48px 1fr;gap:var(--s-16);padding:var(--s-24) 0;border-top:1px solid var(--line)}
.mr-why-list li:last-child{border-bottom:1px solid var(--line)}
.mr-why-list p{color:var(--mut);max-width:48ch;margin-top:var(--s-8)}
/* steps */
.mr-steps{position:relative;display:grid;gap:var(--s-48);grid-template-columns:1fr;padding-left:var(--s-48)}
.mr-track{position:absolute;left:19px;top:0;bottom:0;width:2px;background:var(--line)}
.mr-track i{display:block;width:100%;height:100%;background:var(--tx);transform-origin:top;transform:scaleY(var(--p,0))}
.mr-step{position:relative}
.mr-step::before{content:attr(data-n);position:absolute;left:calc(-1*var(--s-48));top:0;display:grid;place-items:center;width:40px;height:40px;background:var(--act);color:var(--act-tx);font:700 var(--t-20)/1 var(--f-display);clip-path:var(--clip-sm)}
.mr-step p{color:var(--mut);margin-top:var(--s-8)}
/* about */
.mr-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-24);margin-top:var(--s-32)}
.mr-stat{border-top:2px solid var(--tx);padding-top:var(--s-16)}
.mr-stat b{display:block;font:700 var(--t-64)/1 var(--f-display)}
.mr-about-img{aspect-ratio:4/3}
.mr-prose{display:grid;gap:var(--s-16);color:var(--mut);max-width:56ch}
/* testimonials */
.mr-tgrid{display:grid;gap:var(--gut);grid-template-columns:1fr}
.mr-quote{background:var(--surf);border:1px solid var(--line);padding:var(--s-32) var(--s-24);display:grid;gap:var(--s-16);align-content:space-between}
.mr-quote.mr-big{background:var(--c-ink);color:#fff;border-color:var(--c-ink)}
.mr-quote.mr-big p{font:600 var(--t-28)/1.2 var(--f-display);text-transform:uppercase}
.mr-stars{display:flex;gap:2px}
.mr-who{display:flex;align-items:center;gap:var(--s-16);font-size:var(--t-14)}
.mr-who b{display:block}.mr-who span{color:var(--mut)}.mr-big .mr-who span{color:var(--c-steel)}
.mr-av{display:grid;place-items:center;width:44px;height:44px;background:var(--surf2);color:var(--tx);font:700 var(--t-20)/1 var(--f-display);clip-path:var(--clip-sm)}
/* faq */
.mr-faq li{border-top:1px solid var(--line)}.mr-faq li:last-child{border-bottom:1px solid var(--line)}
.mr-q{display:flex;width:100%;justify-content:space-between;align-items:center;gap:var(--s-16);min-height:64px;padding:var(--s-16) 0;background:none;border:0;cursor:pointer;text-align:left;font:700 var(--t-28)/1.1 var(--f-display);text-transform:uppercase;color:var(--tx)}
.mr-q svg{transition:transform var(--dur) var(--ease)}.mr-q[aria-expanded="true"] svg{transform:rotate(180deg)}
.mr-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease)}
.mr-a[data-open="1"]{grid-template-rows:1fr}
.mr-a>div{overflow:hidden;color:var(--mut);max-width:70ch}.mr-a[data-open="1"]>div{padding-bottom:var(--s-24)}
/* contact */
.mr-contact-grid{display:grid;gap:var(--s-48);grid-template-columns:1fr}
.mr-info{display:grid;gap:var(--s-16);margin:var(--s-24) 0}
.mr-info li{display:flex;gap:var(--s-16);align-items:flex-start}
.mr-info a{text-decoration:none;border-bottom:1px solid var(--line)}
.mr-form{display:grid;gap:var(--s-16);background:var(--surf);border:1px solid var(--line);padding:var(--s-32) var(--s-24)}
.mr-field{display:grid;gap:var(--s-8)}
.mr-field label{font:700 var(--t-14)/1 var(--f-display);letter-spacing:.1em;text-transform:uppercase}
.mr-field input,.mr-field select,.mr-field textarea{width:100%;min-height:48px;padding:var(--s-8) var(--s-16);background:var(--bg);border:1px solid var(--line);border-radius:var(--r-sm);color:inherit}
.mr-field textarea{min-height:120px;resize:vertical}
.mr-field input::placeholder,.mr-field textarea::placeholder{color:var(--mut)}
.mr-two{display:grid;gap:var(--s-16);grid-template-columns:1fr}
.mr-map{height:360px;margin-top:var(--s-48);border:1px solid var(--line);box-shadow:var(--shadow-1);border-radius:var(--r-md);overflow:hidden;position:relative;z-index:0}
.mr-map .leaflet-tile-pane{filter:grayscale(1) contrast(1.05) brightness(.92)}
.mr-pin{background:none;border:0}
.mr-contact-img{aspect-ratio:16/9;margin-top:var(--s-24)}
/* footer */
.mr-footer{background:var(--c-ink);color:#fff;border-top:1px solid var(--c-line-d);padding:var(--s-64) 0 var(--s-32);--mut:var(--c-steel);--line:var(--c-line-d)}
.mr-foot-grid{display:grid;gap:var(--s-32);grid-template-columns:1fr}
.mr-foot-grid ul{display:grid;gap:0}.mr-foot-grid li a{display:inline-flex;align-items:center;min-height:44px;color:var(--c-steel);text-decoration:none;font-size:var(--t-14)}
.mr-foot-grid li a:hover{color:#fff}
.mr-foot-grid h4{font:700 var(--t-14)/1 var(--f-display);letter-spacing:.12em;text-transform:uppercase;margin-bottom:var(--s-8)}
.mr-social{display:flex;gap:var(--s-8)}
.mr-social a{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--c-line-d);color:#fff}
.mr-copy{margin-top:var(--s-48);padding-top:var(--s-24);border-top:1px solid var(--c-line-d);font-size:var(--t-12);color:var(--c-steel)}
/* breakpoints */
@media(min-width:640px){.mr-fleet{grid-template-columns:1fr 1fr}.mr-two{grid-template-columns:1fr 1fr}.mr-facts{grid-template-columns:repeat(4,1fr)}.mr-foot-grid{grid-template-columns:2fr 1fr 1fr}.mr-tgrid{grid-template-columns:1fr 1fr}}
@media(min-width:900px){
.mr-links{display:flex}.mr-nav-cta{display:inline-flex}.mr-burger{display:none}
.mr-hero-copy{grid-column:1/9;grid-row:1}
.mr-hero-img{position:relative;inset:auto;grid-column:6/-1;grid-row:1;height:min(66vh,560px);margin-right:calc(-1*var(--gut))}
.mr-hero-img .mr-img::after{background:linear-gradient(to top,rgba(11,11,12,.55),transparent 55%)}
.mr-fleet{grid-template-columns:repeat(3,1fr)}.mr-bike:nth-child(3n+2){margin-top:var(--s-48)}
.mr-split{grid-template-columns:7fr 5fr}.mr-incl{align-content:start}
.mr-ticket{grid-template-columns:1fr 320px}.mr-ticket-stub{border-top:0;border-left:2px dashed var(--c-steel)}
.mr-why-grid{display:grid;grid-template-columns:5fr 7fr;gap:var(--s-64);align-items:start}
.mr-steps{grid-template-columns:repeat(4,1fr);padding-left:0;padding-top:var(--s-64);gap:var(--gut)}
.mr-track{left:0;right:0;top:19px;bottom:auto;width:auto;height:2px}.mr-track i{transform-origin:left;transform:scaleX(var(--p,0))}
.mr-step::before{left:0;top:calc(-1*var(--s-64))}
.mr-about-grid{display:grid;grid-template-columns:6fr 6fr;gap:var(--s-64);align-items:center}
.mr-stats{grid-template-columns:repeat(4,1fr)}
.mr-tgrid{grid-template-columns:repeat(6,1fr)}.mr-quote{grid-column:span 2}.mr-quote.mr-big{grid-column:span 4}.mr-quote.mr-wide{grid-column:span 3}
.mr-contact-grid{grid-template-columns:5fr 7fr;gap:var(--s-64)}
.mr-map{height:420px}}
@media(prefers-reduced-motion:reduce){.mr-root *,.mr-root *::before,.mr-root *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.mr-reveal{opacity:1;transform:none}.mr-parallax{transform:none}}
`;

// ===== DATA =====
type BikeCat = "sport" | "adventure" | "naked" | "cruiser";
interface Bike { id: string; name: string; cat: BikeCat; cc: number; trans: string; fuel: string; desc: string; details: string }
interface Quote { name: string; bike: string; period: string; text: string; big?: boolean; wide?: boolean }
interface Faq { q: string; a: string }

const CAT_LABEL: Record<BikeCat, string> = { sport: "Sport", adventure: "Adventure", naked: "Naked", cruiser: "Cruiser" };
// Daily rate per category (PHP). Weekly = 10% off, monthly = 25% off.
const DAY_RATE: Record<BikeCat, number> = { naked: 3800, sport: 4500, adventure: 5000, cruiser: 5500 };
const peso = (n: number): string => "PHP " + n.toLocaleString("en-PH");
const weekly = (d: number): number => Math.round(d * 7 * 0.9);
const monthly = (d: number): number => Math.round(d * 30 * 0.75);

const BIKES: Bike[] = [
  { id: "ninja650", name: "Kawasaki Ninja 650", cat: "sport", cc: 649, trans: "6-speed manual", fuel: "Unleaded 95", desc: "Light, easy to ride sport bike. Good for highway runs to Tagaytay and Batangas.", details: "Seat height 790 mm. Includes helmet, phone holder and a full tank at pickup. Mileage: 250 km per day." },
  { id: "mt09", name: "Yamaha MT-09", cat: "naked", cc: 890, trans: "6-speed manual", fuel: "Unleaded 95", desc: "Strong, upright and quick off the line. Made for city traffic and weekend loops.", details: "Seat height 825 mm. Includes helmet, phone holder and a full tank at pickup. Mileage: 250 km per day." },
  { id: "cb650r", name: "Honda CB650R", cat: "naked", cc: 649, trans: "6-speed manual", fuel: "Unleaded 95", desc: "Smooth inline-four with a relaxed riding position. Easy for first-time big bike renters.", details: "Seat height 810 mm. Includes helmet, phone holder and a full tank at pickup. Mileage: 250 km per day." },
  { id: "tiger900", name: "Triumph Tiger 900", cat: "adventure", cc: 888, trans: "6-speed manual", fuel: "Unleaded 95", desc: "Tall, comfortable and ready for long days on mixed roads, with room for a passenger.", details: "Seat height 810 to 830 mm. Includes helmet, rain gear and a top box on request. Mileage: 300 km per day." },
  { id: "rebel1100", name: "Honda Rebel 1100", cat: "cruiser", cc: 1084, trans: "6-speed DCT", fuel: "Unleaded 95", desc: "Low seat, big torque and an automatic gearbox. Relaxed coastal riding with no clutch to manage.", details: "Seat height 700 mm. Includes helmet and a full tank at pickup. Mileage: 250 km per day." },
  { id: "iron883", name: "Harley-Davidson Iron 883", cat: "cruiser", cc: 883, trans: "5-speed manual", fuel: "Unleaded 95", desc: "Classic V-twin cruiser. Low, loud enough to hear and steady on long straight roads.", details: "Seat height 760 mm. Includes helmet and a full tank at pickup. Mileage: 250 km per day." },
];

const QUOTES: Quote[] = [
  { name: "Marco D.", bike: "Triumph Tiger 900", period: "5 days", text: "Rode from Las Piñas to Batangas and back. The bike was clean, the briefing was clear, and the deposit came back the same day.", big: true },
  { name: "Hannah L.", bike: "Honda Rebel 1100", period: "3 days", text: "First time riding a big bike in the Philippines. The staff walked me through everything." },
  { name: "Joel R.", bike: "Yamaha MT-09", period: "2 days", text: "Weekend rental, no surprises. Price was the same as quoted." },
  { name: "Aya T.", bike: "Kawasaki Ninja 650", period: "1 week", text: "Weekly rate saved me a lot. I called twice about a loose mirror and it was fixed within the hour.", wide: true },
  { name: "Ben S.", bike: "Harley-Davidson Iron 883", period: "4 days", text: "Great bike, fair terms, easy return.", wide: true },
];

const FAQS: Faq[] = [
  { q: "Can tourists rent a big bike?", a: "Yes. Foreign guests need a passport, a valid home-country license that allows motorcycles, and an International Driving Permit if the license is not in English." },
  { q: "What happens if the bike breaks down?", a: "Call the number on your rental sheet. We give basic roadside assistance within Metro Manila and nearby provinces, and we swap the bike when it cannot be fixed on the spot." },
  { q: "Can I take the bike on a ferry?", a: "Yes, with notice. Tell us the route and dates when you send your inquiry so we can confirm it and note it on your rental terms. Ferry fees are paid by the renter." },
  { q: "What if I return the bike late?", a: "Up to 2 hours late is free. After that we charge PHP 500 per hour, and a full extra day after 6 hours. Message us before the return time if your plans change." },
  { q: "Is there a mileage limit?", a: "Each bike includes 250 km per day (300 km for adventure bikes). Extra kilometers are PHP 8 per km. Weekly and monthly rentals share the same daily allowance." },
  { q: "How do I get my deposit back?", a: "We inspect the bike with you at return. If there is no new damage, no fines and the fuel level matches, the deposit goes back the same day by cash or bank transfer." },
  { q: "What if I have an accident?", a: "Stop, make sure everyone is safe, and call us right away. Basic insurance terms are explained at pickup, and the renter covers the deductible." },
];

// ===== HOOKS =====
function useInView<T extends Element>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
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

// Sets --py on the element so the hero image drifts slower than the page.
function useParallax<T extends HTMLElement>(speed: number): React.RefObject<T | null> {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const on = () => { ref.current?.style.setProperty("--py", Math.min(window.scrollY, 800) * speed + "px"); };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [speed]);
  return ref;
}

// Sets --p (0 to 1) as the section scrolls through the viewport.
function useSectionProgress<T extends HTMLElement>(): React.RefObject<T | null> {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.75 - r.top) / r.height;
      el.style.setProperty("--p", String(Math.max(0, Math.min(1, p))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return ref;
}

function goTo(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ===== ICONS (one set, 24px grid, 1.75 stroke) =====
const IC = {
  helmet: "M4 16a8 8 0 0 1 16 0v3H9l-2-2H4z M12 8v4h8",
  key: "M7.5 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M11 12h10 M17 12v3 M20 12v2",
  fuel: "M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15 M4 20h11 M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3 M7 8h5",
  license: "M3 6h18v12H3z M7 11h5 M7 14h3 M15 10h3v4h-3z",
  calendar: "M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  wrench: "M15 4a4.5 4.5 0 0 0-4 6L4 17l3 3 7-7a4.5 4.5 0 0 0 6-4l-3 3-3-1-1-3z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4",
  phone: "M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  menu: "M4 7h16 M4 12h16 M4 17h16",
  close: "M6 6l12 12 M18 6L6 18",
  check: "M5 12l5 5 9-10",
  chevron: "M6 9l6 6 6-6",
  facebook: "M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z",
  instagram: "M4 4h16v16H4z M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M17 7h.01",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
} as const;
type IconName = keyof typeof IC;

function Icon({ name, filled }: { name: IconName; filled?: boolean }) {
  return (
    <svg className="mr-ic" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={IC[name]} />
    </svg>
  );
}

// ===== SMALL HELPERS =====
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={"mr-reveal " + (seen ? "mr-in " : "") + className} style={{ "--d": delay + "ms" } as React.CSSProperties}>
      {children}
    </div>
  );
}

function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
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
  return <span ref={ref}>{v.toLocaleString("en-PH", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

function Photo({ img, className = "", eager = false }: { img: ImageRef; className?: string; eager?: boolean }) {
  return (
    <div className={"mr-img " + className}>
      {eager ? (
        <img src={img.url} alt={img.label} width={1600} height={1067} loading="eager" fetchPriority="high" decoding="async" />
      ) : (
        <img src={img.url} alt={img.label} width={1600} height={1067} loading="lazy" decoding="async" />
      )}
    </div>
  );
}

function SectionHeader({ num, label, title, intro }: { num: string; label: string; title: string; intro: string }) {
  return (
    <Reveal>
      <div className="mr-sh">
        <p className="mr-eyebrow">{num} / {label}</p>
        <h2 className="mr-h2">{title}</h2>
        <p className="mr-lead">{intro}</p>
      </div>
    </Reveal>
  );
}

// ===== LOADER: logo highlighted while the page loads =====
function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    // No loader inside the index page's preview iframes; real loads hold a full 2s.
    let inPreview = false;
    try { inPreview = window.self !== window.top && window.top?.location.pathname === "/"; } catch { inPreview = false; }
    if (inPreview) { setDone(true); return; }
    const t = window.setTimeout(() => setDone(true), 1000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="mr-loader" data-done={done ? "1" : "0"} role="status" aria-label="Loading BMG Bigbike Rentals" aria-hidden={done}>
      <div className="mr-loader-logo"><img src={LOGO.url} alt={LOGO.label} width={220} height={220} decoding="async" /></div>
      <div className="mr-loader-bar"><i /></div>
      <p>Starting the engine</p>
    </div>
  );
}

// ===== NAVIGATION =====
const NAV: { id: string; label: string }[] = [
  { id: "mr-home", label: "Home" },
  { id: "mr-motorcycles", label: "Our Motorcycles" },
  { id: "mr-rates", label: "Rates & Requirements" },
  { id: "mr-how", label: "How It Works" },
  { id: "mr-about", label: "About Us" },
  { id: "mr-contact", label: "Contact" },
];

function Nav() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  const nav = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); goTo(id); };
  return (
    <header className="mr-nav mr-dark" data-s={scrolled ? "1" : "0"}>
      <div className="mr-wrap">
        <a className="mr-brand" href="#mr-home" onClick={nav("mr-home")}>
          <span className="mr-logo"><img src={LOGO.url} alt="BMG Bigbike Rentals logo" width={48} height={48} decoding="async" /></span>
          BMG Bigbike Rentals
        </a>
        <nav aria-label="Main" className="mr-links">
          {NAV.map((n) => <a key={n.id} href={"#" + n.id} onClick={nav(n.id)}>{n.label}</a>)}
        </nav>
        <a className="mr-btn mr-nav-cta" href="#mr-contact" onClick={nav("mr-contact")}>Contact Us</a>
        <button className="mr-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" /></button>
      </div>
      <div className="mr-scrim" data-open={open ? "1" : "0"} onClick={() => setOpen(false)} />
      <aside className="mr-drawer" data-open={open ? "1" : "0"} aria-label="Menu">
        <button className="mr-burger" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="close" /></button>
        {NAV.map((n) => <a key={n.id} href={"#" + n.id} onClick={nav(n.id)}>{n.label}</a>)}
        <a className="mr-btn" style={{ marginTop: 16, fontSize: 14 }} href="#mr-contact" onClick={nav("mr-contact")}>Contact Us</a>
      </aside>
    </header>
  );
}

// ===== HERO =====
function Hero() {
  const pRef = useParallax<HTMLDivElement>(0.12);
  const minRate = Math.min(...Object.values(DAY_RATE));
  const facts: { icon: IconName; t: string; s: string }[] = [
    { icon: "helmet", t: "Helmet included", s: "Every rental" },
    { icon: "shield", t: "No hidden fees", s: "Rates quoted up front" },
    { icon: "clock", t: "Pickup from 8 AM", s: "Return by 6 PM" },
    { icon: "key", t: "From " + peso(minRate), s: "Per day, big bikes only" },
  ];
  return (
    <section id="mr-home" className="mr-hero mr-dark" style={{ background: "var(--bg)", color: "var(--tx)" }} aria-label="Big bike rentals">
      <div className="mr-wrap">
        <div className="mr-grid mr-hero-grid">
          <div className="mr-hero-copy">
            <p className="mr-eyebrow">Big bike rental in Las Piñas</p>
            <h1 className="mr-h1">Big bikes. Rent by the day.</h1>
            <p className="mr-lead">650cc and up, sport, adventure, naked and cruiser. Helmet included. Pick up at our shop, ride, bring it back.</p>
            <div className="mr-ctas">
              <button className="mr-btn" onClick={() => goTo("mr-motorcycles")}>View Our Motorcycles <Icon name="arrow" /></button>
              <button className="mr-btn mr-btn-2" onClick={() => goTo("mr-rates")}>Rates &amp; Requirements</button>
            </div>
          </div>
          <div className="mr-hero-img mr-parallax" ref={pRef}><Photo img={SITE_IMAGES.hero} eager className="mr-fill" /></div>
        </div>
        <ul className="mr-facts">
          {facts.map((f) => (
            <li key={f.t} className="mr-fact"><Icon name={f.icon} /><span>{f.t}<small>{f.s}</small></span></li>
          ))}
        </ul>
      </div>
      <style>{".mr-fill,.mr-fill img{height:100%}"}</style>
    </section>
  );
}

// ===== FLEET =====
function BikeCard({ b, i, open, onToggle }: { b: Bike; i: number; open: boolean; onToggle: () => void }) {
  const img = MOTORCYCLE_IMAGES[b.id];
  return (
    <Reveal delay={(i % 3) * 80}>
      <article className="mr-bike mr-hover">
        <div className="mr-img">
          <img src={img.url} alt={img.label} width={1600} height={1200} loading="lazy" decoding="async" />
          <span className="mr-tag"><small>PER DAY </small>{peso(DAY_RATE[b.cat])}</span>
        </div>
        <div>
          <p className="mr-small">{CAT_LABEL[b.cat]} big bike</p>
          <h3 className="mr-h3">{b.name}</h3>
        </div>
        <p className="mr-spec"><span><b>{b.cc}</b> cc</span><span>{b.trans}</span><span>{b.fuel}</span></p>
        <p className="mr-small">{b.desc}</p>
        <div className="mr-more" data-open={open ? "1" : "0"}><div id={"mr-d-" + b.id}>{b.details}</div></div>
        <div className="mr-row">
          <button className="mr-btn mr-btn-2" aria-expanded={open} aria-controls={"mr-d-" + b.id} onClick={onToggle}>{open ? "Hide Details" : "View Details"}</button>
          <button className="mr-link" onClick={() => goTo("mr-contact")}>Ask About This Bike <Icon name="arrow" /></button>
        </div>
      </article>
    </Reveal>
  );
}

function Fleet() {
  const [cat, setCat] = useState<"all" | BikeCat>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const cats: ("all" | BikeCat)[] = ["all", "sport", "adventure", "naked", "cruiser"];
  const list = BIKES.filter((b) => cat === "all" || b.cat === cat);
  return (
    <section id="mr-motorcycles" className="mr-sec mr-light" aria-labelledby="mr-fleet-h">
      <div className="mr-wrap">
        <SectionHeader num="01" label="Our motorcycles" title="The big bike fleet" intro="We only rent big bikes. Every rate below includes a helmet and the daily mileage allowance." />
        <span id="mr-fleet-h" className="mr-sr">Motorcycles</span>
        <div className="mr-filters" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button key={c} className="mr-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c === "all" ? "All big bikes" : CAT_LABEL[c]}</button>
          ))}
        </div>
        <div className="mr-fleet">
          {list.map((b, i) => <BikeCard key={b.id} b={b} i={i} open={openId === b.id} onToggle={() => setOpenId(openId === b.id ? null : b.id)} />)}
        </div>
      </div>
    </section>
  );
}

// ===== RATES (receipt) =====
function Rates() {
  const cats = Object.keys(DAY_RATE) as BikeCat[];
  const included = ["Helmet (one rider)", "Basic roadside assistance", "250 km per day (300 km adventure)", "Phone holder", "Rain gear on request", "Full tank at pickup"];
  const addons: [string, string][] = [["Extra helmet", peso(150) + " / day"], ["Delivery within Las Piñas and Parañaque", peso(500)], ["Top box", peso(300) + " / day"], ["Rider jacket and gloves", peso(400) + " / day"]];
  return (
    <section id="mr-rates" className="mr-sec mr-dark" aria-labelledby="mr-rates-h">
      <div className="mr-wrap">
        <SectionHeader num="02" label="Rates" title="Rate card" intro="Weekly rentals save 10%. Monthly rentals save 25%. All prices are in Philippine pesos." />
        <span id="mr-rates-h" className="mr-sr">Rental rates and inclusions</span>
        <div className="mr-split">
          <Reveal>
            <div className="mr-receipt">
              <h3 className="mr-h3">BMG Bigbike Rentals</h3>
              <div className="mr-rate mr-head"><span>Category</span><span>Daily</span><span>Weekly</span><span>Monthly</span></div>
              {cats.map((c) => (
                <div className="mr-rate" key={c}><b>{CAT_LABEL[c]}</b><span>{peso(DAY_RATE[c])}</span><span>{peso(weekly(DAY_RATE[c]))}</span><span>{peso(monthly(DAY_RATE[c]))}</span></div>
              ))}
              <p className="mr-note">Rental period counts in 24-hour blocks from pickup time. Security deposit is separate and refundable.</p>
              <div className="mr-policy" style={{ color: "var(--tx)" }}>
                <p><b>Fuel policy.</b> Bikes leave with a full tank. Return it full, or we refuel at {peso(250)} plus the fuel cost.</p>
                <p><b>Late return.</b> 2 hours free. After that {peso(500)} per hour, up to one extra day.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mr-incl">
              <h3 className="mr-h3">What’s included</h3>
              <ul className="mr-check">{included.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul>
              <h3 className="mr-h3" style={{ marginTop: 16 }}>Optional add-ons</h3>
              <ul className="mr-addons">{addons.map(([n, p]) => <li key={n}><span>{n}</span><b>{p}</b></li>)}</ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS (ticket) =====
function Requirements() {
  const reqs: [string, string][] = [
    ["Valid driver’s license", "Philippine license with a motorcycle restriction code (A or 1), at least 1 year old. Minimum age is 21."],
    ["Government ID", "A second valid ID such as a passport, UMID or postal ID."],
    ["Passport for foreign guests", "Bring your passport and a home-country license. Add an International Driving Permit if the license is not in English."],
    ["Security deposit", "PHP 15,000 for naked and sport bikes, PHP 25,000 for adventure and cruisers. Refunded on return after the bike is inspected."],
    ["Payment", "Cash, GCash or bank transfer. Rental is paid at pickup."],
    ["Return condition", "Same condition as pickup, clean enough to inspect, full tank, helmet and keys returned."],
  ];
  return (
    <section id="mr-requirements" className="mr-sec mr-light" aria-labelledby="mr-req-h">
      <div className="mr-wrap">
        <SectionHeader num="03" label="Requirements" title="Before you pick up" intro="Bring these on pickup day. Without them we cannot release a bike." />
        <span id="mr-req-h" className="mr-sr">Rental requirements and terms</span>
        <Reveal>
          <div className="mr-ticket">
            <div className="mr-ticket-main"><ol className="mr-reqs">{reqs.map(([t, s]) => <li key={t}><div><b>{t}</b><span>{s}</span></div></li>)}</ol></div>
            <div className="mr-ticket-stub">
              <Icon name="license" />
              <p className="mr-small" style={{ color: "var(--c-steel)" }}>Security deposit from</p>
              <p className="mr-stub-big">{peso(15000)}</p>
              <p className="mr-small" style={{ color: "var(--c-steel)" }}>Refunded on return after inspection. Pickup 8 AM to 6 PM, every day.</p>
              <button className="mr-btn" onClick={() => goTo("mr-contact")}>Contact Us</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ===== WHY CHOOSE US =====
function Why() {
  const items: { icon: IconName; t: string; p: string }[] = [
    { icon: "key", t: "Fair daily rates", p: "Clear prices per category, with 10% off weekly and 25% off monthly." },
    { icon: "wrench", t: "Serviced every rental", p: "Brakes, tires, chain and oil checked before each rental goes out." },
    { icon: "license", t: "One short pickup", p: "Documents, bike walkaround and a rider briefing in about 20 minutes." },
    { icon: "calendar", t: "Flexible periods", p: "One day, a long weekend, or a month. Ask us about longer trips." },
    { icon: "phone", t: "Real people on the phone", p: "Call or text us during your rental. We answer." },
  ];
  return (
    <section className="mr-sec mr-dark" aria-labelledby="mr-why-h">
      <div className="mr-wrap">
        <SectionHeader num="04" label="Why choose us" title="Why riders rent here" intro="A small shop that only does one thing: big bike rentals, done properly." />
        <span id="mr-why-h" className="mr-sr">Why choose us</span>
        <div className="mr-why-grid">
          <Reveal><Photo img={SITE_IMAGES.whyUs} className="mr-why-img" /></Reveal>
          <ul className="mr-why-list">
            {items.map((x, i) => (
              <Reveal key={x.t} delay={i * 70}>
                <li><Icon name={x.icon} /><div><h3 className="mr-h3">{x.t}</h3><p>{x.p}</p></div></li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
function How() {
  const ref = useSectionProgress<HTMLDivElement>();
  const steps: [string, string][] = [
    ["Choose your motorcycle", "Browse the fleet and pick the big bike that fits your route and riding level."],
    ["Send us an inquiry", "Use the form or call us with the bike, your dates and your rental period."],
    ["Confirm details with the shop", "We confirm the rate, deposit and pickup time with you."],
    ["Pick up your motorcycle", "Bring your documents, check the bike with us, get your briefing and ride."],
  ];
  return (
    <section id="mr-how" className="mr-sec mr-light" aria-labelledby="mr-how-h">
      <div className="mr-wrap">
        <SectionHeader num="05" label="How it works" title="Four steps to the road" intro="No online booking. You talk to the shop, and we confirm everything before you arrive." />
        <span id="mr-how-h" className="mr-sr">How it works</span>
        <div className="mr-steps" ref={ref}>
          <div className="mr-track"><i /></div>
          {steps.map(([t, p], i) => (
            <Reveal key={t} delay={i * 90}><div className="mr-step" data-n={String(i + 1)}><h3 className="mr-h3">{t}</h3><p>{p}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section id="mr-about" className="mr-sec mr-dark" aria-labelledby="mr-about-h">
      <div className="mr-wrap">
        <div className="mr-about-grid">
          <div>
            <SectionHeader num="06" label="About us" title="Big bikes, nothing else" intro="BMG Bigbike Rentals started with a few friends who kept lending out their own bikes." />
            <span id="mr-about-h" className="mr-sr">About us</span>
            <Reveal>
              <div className="mr-prose">
                <p>People kept asking where they could rent a proper big bike in Metro Manila, and the answers were a dealership or a stranger online. So we built a shop around one job.</p>
                <p>Our mission is simple: keep the bikes maintained, keep the terms plain, and send every renter off knowing exactly what they signed up for.</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={100}><Photo img={SITE_IMAGES.about} className="mr-about-img" /></Reveal>
        </div>
        <div className="mr-stats">
          <div className="mr-stat"><b><Counter to={18} /></b><span className="mr-small">Bikes in the fleet</span></div>
          <div className="mr-stat"><b><Counter to={1240} suffix="+" /></b><span className="mr-small">Happy renters</span></div>
          <div className="mr-stat"><b><Counter to={6} /></b><span className="mr-small">Years operating</span></div>
          <div className="mr-stat"><b><Counter to={4.9} decimals={1} /></b><span className="mr-small">Average rating</span></div>
        </div>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  return (
    <section className="mr-sec mr-light" aria-labelledby="mr-t-h">
      <div className="mr-wrap">
        <SectionHeader num="07" label="Renter reviews" title="What renters say" intro="Tourists, commuters and weekend riders who rented a big bike from us." />
        <span id="mr-t-h" className="mr-sr">Testimonials</span>
        <div className="mr-tgrid">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} delay={i * 70} className={"mr-quote " + (q.big ? "mr-big " : "") + (q.wide ? "mr-wide" : "")}>
              <div className="mr-stars" role="img" aria-label="5 out of 5 stars" style={{ color: q.big ? "#fff" : "var(--tx)" }}>
                {[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" filled />)}
              </div>
              <p>“{q.text}”</p>
              <div className="mr-who"><span className="mr-av">{q.name.charAt(0)}</span><div><b>{q.name}</b><span>{q.bike}, {q.period}</span></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FAQ =====
function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mr-sec mr-dark" aria-labelledby="mr-faq-h">
      <div className="mr-wrap">
        <SectionHeader num="08" label="FAQ" title="Renter questions" intro="Straight answers on breakdowns, late returns, deposits and more." />
        <span id="mr-faq-h" className="mr-sr">Frequently asked questions</span>
        <ul className="mr-faq">
          {FAQS.map((f, i) => (
            <li key={f.q}>
              <h3>
                <button className="mr-q" id={"mr-fq-" + i} aria-expanded={open === i} aria-controls={"mr-fa-" + i} onClick={() => setOpen(open === i ? null : i)}>
                  {f.q}<Icon name="chevron" />
                </button>
              </h3>
              <div className="mr-a" data-open={open === i ? "1" : "0"} id={"mr-fa-" + i} role="region" aria-labelledby={"mr-fq-" + i}><div><p>{f.a}</p></div></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ===== MAP (Leaflet loaded from CDN) =====
interface LMap { remove(): void; setView(c: [number, number], z: number): LMap }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LLib {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap;
  tileLayer(u: string, o: { attribution: string; maxZoom: number }): { addTo(m: LMap): unknown };
  marker(c: [number, number], o: { icon: unknown }): LMarker;
  divIcon(o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
}

const ADDRESS = "Alabang-Zapote Road, Las Piñas City, Metro Manila";

function MapBlock() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: LMap | null = null;
    let cancelled = false;
    const w = window as unknown as { L?: LLib };
    const init = () => {
      const L = w.L;
      if (!L || !ref.current || cancelled || map) return;
      map = L.map(ref.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
      const pin = '<svg width="36" height="44" viewBox="0 0 24 30" fill="#0b0b0c" stroke="#fff" stroke-width="1.5"><path d="M12 29S3 19.5 3 11a9 9 0 0 1 18 0c0 8.500-9 18-9 18z"/><circle cx="12" cy="11" r="3.500" fill="#fff" stroke="none"/></svg>';
      const icon = L.divIcon({ html: pin, className: "mr-pin", iconSize: [36, 44], iconAnchor: [18, 44], popupAnchor: [0, -40] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup("<strong>" + MAP_CONFIG.markerLabel + "</strong><br>" + ADDRESS).openPopup();
    };
    if (!document.getElementById("mr-leaflet-css")) {
      const l = document.createElement("link");
      l.id = "mr-leaflet-css"; l.rel = "stylesheet"; l.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(l);
    }
    if (w.L) init();
    else {
      let s = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
      if (!s) {
        s = document.createElement("script");
        s.id = "mr-leaflet-js"; s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; s.async = true;
        document.body.appendChild(s);
      }
      s.addEventListener("load", init);
    }
    return () => { cancelled = true; map?.remove(); map = null; };
  }, []);
  return <div className="mr-map" ref={ref} role="region" aria-label={"Map showing the pickup shop: " + ADDRESS} />;
}

// ===== CONTACT =====
function Contact() {
  const fields: [string, string, string, string][] = [
    ["mr-f-name", "Full name", "text", "Juan Dela Cruz"],
    ["mr-f-email", "Email", "email", "you@example.com"],
    ["mr-f-phone", "Phone number", "tel", "+63 917 000 0000"],
    ["mr-f-period", "Rental period", "text", "3 days, starting Dec 12"],
  ];
  return (
    <section id="mr-contact" className="mr-sec mr-light" aria-labelledby="mr-c-h">
      <div className="mr-wrap">
        <div className="mr-contact-grid">
          <div>
            <SectionHeader num="09" label="Contact" title="Send an inquiry" intro="Tell us which big bike you want and when. We reply with availability, the rate and the deposit." />
            <span id="mr-c-h" className="mr-sr">Contact and pickup location</span>
            <ul className="mr-info">
              <li><Icon name="pin" /><span>{ADDRESS}</span></li>
              <li><Icon name="phone" /><a href="tel:+639170000000">+63 917 000 0000</a></li>
              <li><Icon name="mail" /><a href="mailto:hello@bmgbigbikerentals.ph">hello@bmgbigbikerentals.ph</a></li>
              <li><Icon name="clock" /><span>Open daily, 8 AM to 6 PM</span></li>
            </ul>
            <div className="mr-social">
              <a href="#mr-contact" aria-label="Facebook"><Icon name="facebook" /></a>
              <a href="#mr-contact" aria-label="Instagram"><Icon name="instagram" /></a>
            </div>
            <Photo img={SITE_IMAGES.contact} className="mr-contact-img" />
          </div>
          <form className="mr-form" aria-label="Inquiry form" noValidate>
            <div className="mr-two">
              {fields.map(([id, label, type, ph]) => (
                <div className="mr-field" key={id}><label htmlFor={id}>{label}</label><input id={id} name={id} type={type} placeholder={ph} /></div>
              ))}
            </div>
            <div className="mr-field">
              <label htmlFor="mr-f-bike">Motorcycle of interest</label>
              <select id="mr-f-bike" name="bike" defaultValue="">
                <option value="" disabled>Choose a big bike</option>
                {BIKES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div className="mr-field"><label htmlFor="mr-f-msg">Message or question</label><textarea id="mr-f-msg" name="message" placeholder="Pickup time, route, passenger, questions about the deposit" /></div>
            <button type="button" className="mr-btn">Send Inquiry <Icon name="arrow" /></button>
          </form>
        </div>
        <MapBlock />
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="mr-footer">
      <div className="mr-wrap">
        <div className="mr-foot-grid">
          <div>
            <a className="mr-brand" href="#mr-home" onClick={(e) => { e.preventDefault(); goTo("mr-home"); }}>
              <span className="mr-logo" style={{ width: 48, height: 48 }}><img src={LOGO.url} alt="BMG Bigbike Rentals logo" width={48} height={48} loading="lazy" decoding="async" /></span>
              BMG Bigbike Rentals
            </a>
            <p className="mr-small" style={{ marginTop: 16, maxWidth: 360, color: "var(--c-steel)" }}>Big bike rentals in Las Piñas. Pickup daily, 8 AM to 6 PM.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>{NAV.map((n) => <li key={n.id}><a href={"#" + n.id} onClick={(e) => { e.preventDefault(); goTo(n.id); }}>{n.label}</a></li>)}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+639170000000">+63 917 000 0000</a></li>
              <li><a href="mailto:hello@bmgbigbikerentals.ph">hello@bmgbigbikerentals.ph</a></li>
            </ul>
            <div className="mr-social" style={{ marginTop: 8 }}>
              <a href="#mr-contact" aria-label="Facebook"><Icon name="facebook" /></a>
              <a href="#mr-contact" aria-label="Instagram"><Icon name="instagram" /></a>
            </div>
          </div>
        </div>
        <p className="mr-copy">© 2026 BMG Bigbike Rentals. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  useEffect(() => {
    let l = document.querySelector<HTMLLinkElement>('link[rel="icon"][data-mr]');
    if (!l) { l = document.createElement("link"); l.rel = "icon"; l.setAttribute("data-mr", "1"); document.head.appendChild(l); }
    l.href = LOGO.url;
  }, []);
  return (
    <div className={"mr-root " + display.variable + " " + body.variable}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <Requirements />
        <Why />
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