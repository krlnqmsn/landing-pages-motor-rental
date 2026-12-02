"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF
Name: Big Bike Motorcycle Rental. Mark: teal cruiser silhouette, white condensed caps, teal rule under the name.
Colors: Teal #1F9A9A (actions, highlights) | Ink #070B0B (surfaces) | White #FFFFFF (text on ink) | Teal-tinted neutrals for panels/borders.
Personality: Rugged, Confident, Open-road. Fonts: Barlow Condensed (display), Barlow (body).
Motif: the slanted cut + teal rule from the logo (buttons, image corners, dividers).
Avoid: purple/blue gradients, glass effects, neon, emoji, scooter/dealer/racing imagery, booking UI.
*/
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--mr-font-display", fallback: ["Arial Narrow", "Impact", "sans-serif"] });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--mr-font-body", fallback: ["system-ui", "Arial", "sans-serif"] });

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

// ===== LOGO =====
const LOGO = {
  label: "Brand logo (loader, navbar, footer, favicon)",
  url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/378548261_319546867257676_6659052836284274441_n.jpg?stp=dst-jpg_tt6&cstp=mx960x958&ctp=s960x958&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=-FObEvRbKo4Q7kNvwHsX_uZ&_nc_oc=AdooE34HZ5rDtkcNP_x-SW3MMDOP8C5m0mYl4kJLLKhPMnEOm9VAR-Ktcy5Om8AAsDE&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=56yma8wKWGjj88vH0lq83g&_nc_ss=7b3a8&oh=00_AQUHC1m0JzyNvlTVYmLmz4P-Rpsf9z2hKt8w2ZSNGx0PGQ&oe=6B1586AD",
};

// ===== SITE IMAGES =====
const SITE_IMAGES = {
  hero: { label: "HERO - big bike on an open road", url: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=2400&q=80" },
  about: { label: "ABOUT US - shop/garage photo", url: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=1200&q=80" },
  whyUs: { label: "WHY CHOOSE US - side image", url: "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=1000&q=80" },
  contact: { label: "CONTACT - pickup location/shop front photo", url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80" },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Marco Delgado", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Hannah Weiss", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80" },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Jun Reyes", url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=300&q=80" },
};

// ===== MOTORCYCLE IMAGES =====
// Fleet card photos, one per bike. Same set as the Moonstrider listing.
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  "sportster-883": { label: "MOTORCYCLE - Harley-Davidson Sportster 883 (cruiser)", url: "https://i.pinimg.com/736x/d9/ef/2c/d9ef2cd873ed9bb8bcffdc09a430126f.jpg" },
  "rebel-500": { label: "MOTORCYCLE - Honda Rebel 500 (cruiser)", url: "https://i.pinimg.com/736x/fc/5f/b2/fc5fb23fd5feccfa7c9e6e13a39a5b03.jpg" },
  "z650": { label: "MOTORCYCLE - Kawasaki Z650 (naked)", url: "https://i.pinimg.com/736x/a7/9e/3f/a79e3f1669296d66a6d0a43c25ac94e6.jpg" },
  "mt-07": { label: "MOTORCYCLE - Yamaha MT-07 (naked)", url: "https://i.pinimg.com/1200x/55/4c/3c/554c3ca8a50027a314f42c675a76a800.jpg" },
  "interceptor-650": { label: "MOTORCYCLE - Royal Enfield Interceptor 650 (cruiser/classic)", url: "https://i.pinimg.com/1200x/bd/ce/ee/bdceee223f34855dbdf198786fbbe42f.jpg" },
  "cb500x": { label: "MOTORCYCLE - Honda CB500X (adventure)", url: "https://i.pinimg.com/736x/d9/ef/2c/d9ef2cd873ed9bb8bcffdc09a430126f.jpg" },
};

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in the Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "Big Bike Motorcycle Rental",
};

// ===== CSS =====
const CSS = `
.mr-root{--c-action:#1F9A9A;--c-action-dk:#157A7A;--c-ink:#070B0B;--c-ink2:#0F1717;--c-paper:#EAF2F2;--c-white:#fff;--c-text:#E8F0F0;--c-muted:#9DB3B3;--c-muted-dk:#4B5F5F;--c-border:#223333;--c-border-lt:#C5D6D6;
--s1:4px;--s2:8px;--s3:16px;--s4:24px;--s5:32px;--s6:48px;--s7:64px;--s8:96px;--s9:128px;
--t1:12px;--t2:14px;--t3:16px;--t4:20px;--t5:28px;--t6:40px;--t7:64px;--t8:96px;
--r-sm:2px;--r-md:6px;--r-lg:12px;--sh1:0 2px 8px rgba(0,0,0,.25);--sh2:0 18px 40px rgba(0,0,0,.4);
--ease:cubic-bezier(.22,.8,.3,1);--dur:240ms;--max:1200px;--gut:var(--s4);--cut:14px;
font-family:var(--mr-font-body),system-ui,sans-serif;font-size:var(--t3);line-height:1.6;color:var(--c-text);background:var(--c-ink);position:relative;overflow-x:hidden}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box;margin:0;padding:0}
.mr-root img{display:block;max-width:100%}.mr-root a{color:inherit;text-decoration:none}.mr-root ul,.mr-root ol{list-style:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-root :focus-visible{outline:3px solid var(--c-action);outline-offset:3px}
.mr-wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gut)}
.mr-sec{padding:var(--s8) 0}.mr-sec.mr-paper{background:var(--c-paper);color:var(--c-ink)}.mr-sec.mr-alt{background:var(--c-ink2)}
.mr-h{font-family:var(--mr-font-display),Impact,sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:-.01em;line-height:.95}
.mr-sh{max-width:680px;margin-bottom:var(--s6)}
.mr-eyebrow{display:flex;align-items:center;gap:var(--s3);font-family:var(--mr-font-display);font-weight:600;font-size:var(--t4);letter-spacing:.12em;text-transform:uppercase;color:var(--c-action);margin-bottom:var(--s3)}
.mr-eyebrow::after{content:"";height:3px;width:var(--s7);background:var(--c-action)}
.mr-sh h2{font-size:clamp(40px,6vw,64px);margin-bottom:var(--s3)}.mr-sh p{color:var(--c-muted);font-size:var(--t4)}
.mr-paper .mr-sh p{color:var(--c-muted-dk)}.mr-paper .mr-eyebrow{color:var(--c-action-dk)}.mr-paper .mr-eyebrow::after{background:var(--c-action-dk)}
.mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s2);min-height:48px;padding:0 var(--s4);font-family:var(--mr-font-display);font-weight:700;font-size:var(--t4);letter-spacing:.08em;text-transform:uppercase;border:2px solid var(--c-action);background:var(--c-action);color:var(--c-ink);cursor:pointer;clip-path:polygon(var(--cut) 0,100% 0,calc(100% - var(--cut)) 100%,0 100%);transition:background var(--dur) var(--ease),color var(--dur) var(--ease),transform var(--dur) var(--ease)}
.mr-btn:hover{background:var(--c-white);border-color:var(--c-white);transform:translateX(3px)}
.mr-btn.mr-sec2{background:transparent;color:var(--c-white);border-color:var(--c-white)}.mr-btn.mr-sec2:hover{background:var(--c-white);color:var(--c-ink)}
.mr-paper .mr-btn.mr-sec2{color:var(--c-ink);border-color:var(--c-ink)}.mr-paper .mr-btn.mr-sec2:hover{background:var(--c-ink);color:var(--c-white)}
.mr-link{display:inline-flex;align-items:center;gap:var(--s2);min-height:44px;font-weight:600;color:var(--c-action);border:0;background:none;cursor:pointer;border-bottom:2px solid transparent;transition:border-color var(--dur) var(--ease)}
.mr-link:hover{border-color:var(--c-action)}.mr-paper .mr-link{color:var(--c-action-dk)}
.mr-ic{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none}
.mr-img{position:relative;overflow:hidden;background:var(--c-ink2);clip-path:polygon(0 0,calc(100% - var(--cut)) 0,100% var(--cut),100% 100%,var(--cut) 100%,0 calc(100% - var(--cut)))}
.mr-img img{width:100%;height:100%;object-fit:cover;filter:saturate(.8) contrast(1.05);transition:transform 400ms var(--ease)}
.mr-img::after{content:"";position:absolute;inset:0;background:var(--c-action);mix-blend-mode:multiply;opacity:.28;pointer-events:none}
.mr-rv{opacity:0;transform:translateY(var(--s4));transition:opacity 400ms var(--ease),transform 400ms var(--ease)}.mr-rv.mr-in{opacity:1;transform:none}
/* loader */
.mr-load{position:fixed;inset:0;z-index:100;background:#000;display:grid;place-content:center;justify-items:center;gap:var(--s4);transition:opacity 400ms var(--ease),visibility 400ms}
.mr-load.mr-done{opacity:0;visibility:hidden}.mr-load img{width:min(320px,70vw);height:auto;animation:mr-pulse 1.6s var(--ease) infinite}
.mr-bar{width:min(240px,60vw);height:4px;background:var(--c-border);overflow:hidden}.mr-bar i{display:block;height:100%;background:var(--c-action);transform-origin:left;animation:mr-fill 1.4s var(--ease) forwards}
.mr-load small{font-family:var(--mr-font-display);letter-spacing:.2em;text-transform:uppercase;color:var(--c-muted);font-size:var(--t2)}
@keyframes mr-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes mr-pulse{50%{opacity:.7}}
/* nav */
.mr-nav{position:fixed;top:0;left:0;right:0;z-index:50;background:rgba(7,11,11,.96);border-bottom:3px solid var(--c-action);transition:padding var(--dur) var(--ease)}
.mr-nav .mr-wrap{display:flex;align-items:center;justify-content:space-between;height:88px;transition:height var(--dur) var(--ease)}.mr-nav.mr-sm .mr-wrap{height:60px}
.mr-nav .mr-logo{height:72px;width:72px;object-fit:cover;transition:all var(--dur) var(--ease)}.mr-nav.mr-sm .mr-logo{height:48px;width:48px}
.mr-links{display:none;gap:var(--s4);align-items:center}.mr-links a{font-family:var(--mr-font-display);font-weight:600;font-size:var(--t3);letter-spacing:.1em;text-transform:uppercase;padding:var(--s2) 0;border-bottom:2px solid transparent;transition:border-color var(--dur) var(--ease)}
.mr-links a:hover{border-color:var(--c-action)}.mr-navcta{display:none}
.mr-burger{display:grid;place-items:center;width:48px;height:48px;background:none;border:2px solid var(--c-border);cursor:pointer;color:var(--c-white)}
.mr-drawer{position:fixed;inset:0 0 0 auto;width:min(340px,86vw);background:var(--c-ink);border-left:3px solid var(--c-action);z-index:60;padding:var(--s4);transform:translateX(100%);visibility:hidden;transition:transform var(--dur) var(--ease),visibility var(--dur);display:flex;flex-direction:column;gap:var(--s2)}
.mr-drawer.mr-open{transform:none;visibility:visible}.mr-drawer a.mr-dl{font-family:var(--mr-font-display);font-size:var(--t5);font-weight:700;text-transform:uppercase;padding:var(--s2) 0;border-bottom:1px solid var(--c-border)}
.mr-drawer .mr-burger{align-self:flex-end;margin-bottom:var(--s3)}
.mr-scrim{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:55;opacity:0;visibility:hidden;transition:opacity var(--dur)}.mr-scrim.mr-open{opacity:1;visibility:visible}
/* hero */
.mr-hero{position:relative;padding:calc(88px + var(--s7)) 0 var(--s7);overflow:hidden;background:var(--c-ink)}
.mr-hero-bg{position:absolute;inset:0 0 0 22%;clip-path:polygon(18% 0,100% 0,100% 100%,0 100%);opacity:.9}
.mr-hero-bg .mr-par{position:absolute;inset:-6% 0;will-change:transform}.mr-hero-bg img{width:100%;height:100%;object-fit:cover;filter:saturate(.7) contrast(1.1)}
.mr-hero-bg::after{content:"";position:absolute;inset:0;background:var(--c-action);mix-blend-mode:multiply;opacity:.35}
.mr-hero-bg::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,var(--c-ink),transparent 45%)}
.mr-hero .mr-wrap{position:relative;z-index:2}
.mr-hero h1{font-size:clamp(56px,13vw,128px);max-width:9ch;margin-bottom:var(--s4)}.mr-hero h1 em{font-style:normal;color:var(--c-action)}
.mr-hero p.mr-lead{font-size:var(--t4);max-width:480px;color:var(--c-text);margin-bottom:var(--s5)}
.mr-cta{display:flex;flex-wrap:wrap;gap:var(--s3)}
/* hero trust strip */
.mr-trust{position:relative;display:grid;grid-template-columns:1fr;gap:1px;margin-top:var(--s6);background:var(--c-border);border-top:3px solid var(--c-action);box-shadow:0 18px 40px rgba(0,0,0,.35);clip-path:polygon(0 0,100% 0,100% calc(100% - 22px),calc(100% - 22px) 100%,0 100%)}
.mr-tr{position:relative;display:grid;grid-template-columns:46px 1fr auto;align-items:center;gap:var(--s3);padding:var(--s3);background:rgba(7,11,11,.94);transition:background var(--dur) var(--ease)}
.mr-tr::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--c-action);transform:scaleY(0);transform-origin:top;transition:transform var(--dur) var(--ease)}
.mr-tr:hover{background:var(--c-ink2)}.mr-tr:hover::before{transform:none}
.mr-tr-ic{display:grid;place-items:center;width:46px;height:46px;border:1px solid rgba(31,154,154,.5);color:var(--c-action);clip-path:polygon(0 0,calc(100% - 9px) 0,100% 9px,100% 100%,9px 100%,0 calc(100% - 9px));transition:background var(--dur) var(--ease),border-color var(--dur) var(--ease),color var(--dur) var(--ease),transform var(--dur) var(--ease)}
.mr-tr:hover .mr-tr-ic{background:var(--c-action);border-color:var(--c-action);color:var(--c-ink);transform:translateX(3px)}
.mr-tr-tx{display:grid;gap:3px;min-width:0}
.mr-tr-tx strong{font-family:var(--mr-font-display);font-weight:700;font-size:clamp(14px,3.4vw,var(--t3));line-height:1;text-transform:uppercase;letter-spacing:.04em;color:var(--c-white)}
.mr-tr-tx small{font-size:var(--t1);line-height:1.35;letter-spacing:.06em;text-transform:uppercase;color:var(--c-muted)}
.mr-tr-n{font-family:var(--mr-font-display);font-size:var(--t1);letter-spacing:.16em;color:var(--c-muted-dk);transition:color var(--dur) var(--ease)}
.mr-tr:hover .mr-tr-n{color:var(--c-action)}

/* fleet */
.mr-filters{display:flex;flex-wrap:wrap;gap:var(--s2);margin-bottom:var(--s5)}
.mr-chip{min-height:44px;padding:0 var(--s3);background:transparent;border:2px solid var(--c-border);font-family:var(--mr-font-display);font-weight:600;letter-spacing:.1em;text-transform:uppercase;font-size:var(--t3);cursor:pointer;transition:all var(--dur) var(--ease)}
.mr-chip:hover{border-color:var(--c-action)}.mr-chip[aria-pressed="true"]{background:var(--c-action);border-color:var(--c-action);color:var(--c-ink)}
.mr-fleet{display:grid;gap:var(--s4);grid-template-columns:1fr}
.mr-bike{display:flex;flex-direction:column;background:var(--c-ink2);border:1px solid var(--c-border);transition:transform var(--dur) var(--ease),border-color var(--dur) var(--ease)}
.mr-bike:hover{transform:translateY(-6px);border-color:var(--c-action)}.mr-bike:hover .mr-img img{transform:scale(1.06) translateX(6px)}
.mr-bike .mr-img{aspect-ratio:4/3;background:var(--c-ink2)}.mr-bike .mr-img img{object-fit:cover;mix-blend-mode:normal;filter:none}.mr-bike .mr-img::after{opacity:.12}
.mr-tag{position:absolute;top:var(--s3);left:0;z-index:2;background:var(--c-ink);color:var(--c-white);padding:var(--s1) var(--s3) var(--s1) var(--s3);font-family:var(--mr-font-display);font-weight:700;font-size:var(--t4);border-left:4px solid var(--c-action);letter-spacing:.04em}
.mr-tag small{font-size:var(--t1);color:var(--c-muted);font-weight:600}
.mr-bk{padding:var(--s4);display:flex;flex-direction:column;gap:var(--s3);flex:1}.mr-bk h3{font-size:var(--t5)}
.mr-spec{display:flex;flex-wrap:wrap;gap:var(--s2) var(--s3);font-size:var(--t2);color:var(--c-muted)}.mr-spec b{color:var(--c-action);font-weight:600}
.mr-bk p{color:var(--c-muted);font-size:var(--t2)}.mr-acts{display:flex;flex-wrap:wrap;gap:var(--s3);align-items:center;margin-top:auto}
.mr-more{border-top:1px dashed var(--c-border);padding-top:var(--s3);font-size:var(--t2);display:grid;gap:var(--s1)}
/* rates */
.mr-rates{display:grid;gap:var(--s5)}
.mr-receipt{background:var(--c-white);color:var(--c-ink);padding:var(--s5) var(--s4);box-shadow:var(--sh2);position:relative;border-top:6px solid var(--c-ink);font-variant-numeric:tabular-nums}
.mr-receipt::after{content:"";position:absolute;left:0;right:0;bottom:-8px;height:8px;background:linear-gradient(135deg,var(--c-white) 50%,transparent 50%) 0 0/16px 8px,linear-gradient(-135deg,var(--c-white) 50%,transparent 50%) 0 0/16px 8px}
.mr-receipt h3{font-size:var(--t5);margin-bottom:var(--s1)}.mr-receipt .mr-sub{font-size:var(--t2);color:var(--c-muted-dk);margin-bottom:var(--s4);border-bottom:2px dashed var(--c-border-lt);padding-bottom:var(--s3)}
.mr-row{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:var(--s2);padding:var(--s2) 0;border-bottom:1px dashed var(--c-border-lt);font-size:var(--t2)}.mr-row.mr-hd{font-weight:600;color:var(--c-muted-dk);text-transform:uppercase;font-size:var(--t1);letter-spacing:.08em}.mr-row span:not(:first-child){text-align:right}
.mr-row strong{font-family:var(--mr-font-display);font-size:var(--t4)}
.mr-li{display:flex;justify-content:space-between;gap:var(--s3);padding:var(--s2) 0;border-bottom:1px dashed var(--c-border-lt);font-size:var(--t2)}
.mr-incl{display:grid;gap:var(--s5);align-content:start}.mr-incl h3{font-size:var(--t5);margin-bottom:var(--s3);color:var(--c-ink)}
.mr-chk li{display:flex;gap:var(--s2);padding:var(--s2) 0;color:var(--c-ink)}.mr-chk .mr-ic{color:var(--c-action-dk)}
.mr-note{background:var(--c-ink);color:var(--c-text);padding:var(--s4);border-left:6px solid var(--c-action);font-size:var(--t2)}.mr-note b{color:var(--c-action)}
/* requirements ticket */
.mr-ticket{display:grid;background:var(--c-ink2);border:2px dashed var(--c-action);position:relative}
.mr-ticket ol{counter-reset:r;padding:var(--s5) var(--s4);display:grid;gap:var(--s4)}
.mr-ticket li{counter-increment:r;display:grid;grid-template-columns:48px 1fr;gap:var(--s3)}
.mr-ticket li::before{content:counter(r,decimal-leading-zero);font-family:var(--mr-font-display);font-size:var(--t6);font-weight:700;color:var(--c-action);line-height:1}
.mr-ticket h3{font-size:var(--t4);margin-bottom:var(--s1)}.mr-ticket p{color:var(--c-muted);font-size:var(--t2)}
.mr-stub{background:var(--c-action);color:var(--c-ink);padding:var(--s5) var(--s4);display:flex;flex-direction:column;gap:var(--s3);justify-content:center}
.mr-stub .mr-big{font-family:var(--mr-font-display);font-size:var(--t7);font-weight:700;line-height:.9}
/* why */
.mr-why{display:grid;gap:var(--s5)}.mr-whylist{display:grid}
.mr-wy{display:grid;grid-template-columns:56px 1fr;gap:var(--s3);padding:var(--s4) 0;border-top:1px solid var(--c-border-lt)}.mr-wy .mr-ic{width:32px;height:32px;color:var(--c-action-dk)}
.mr-wy h3{font-size:var(--t5);margin-bottom:var(--s1)}.mr-wy p{color:var(--c-muted-dk)}
.mr-why .mr-img{aspect-ratio:4/5}
/* how */
.mr-steps{position:relative;display:grid;gap:var(--s5);padding-left:var(--s6)}
.mr-track{position:absolute;left:15px;top:8px;bottom:8px;width:4px;background:var(--c-border)}.mr-track i{display:block;width:100%;height:100%;background:var(--c-action);transform-origin:top;transform:scaleY(var(--p,0))}
.mr-step{position:relative}.mr-step::before{content:attr(data-n);position:absolute;left:calc(-1 * var(--s6) - 2px);top:0;width:36px;height:36px;display:grid;place-items:center;background:var(--c-ink);border:3px solid var(--c-action);font-family:var(--mr-font-display);font-weight:700}
.mr-step h3{font-size:var(--t5);margin-bottom:var(--s1)}.mr-step p{color:var(--c-muted)}
/* about */
.mr-about{display:grid;gap:var(--s6)}.mr-about .mr-img{aspect-ratio:4/3}.mr-about p{margin-bottom:var(--s3);color:var(--c-text)}
.mr-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--s4);margin-top:var(--s5)}
.mr-stat{border-left:4px solid var(--c-action);padding-left:var(--s3)}.mr-stat b{display:block;font-family:var(--mr-font-display);font-size:var(--t7);line-height:1;color:var(--c-white)}.mr-stat span{color:var(--c-muted);font-size:var(--t2)}
/* testimonials */
.mr-rev{display:grid;gap:var(--s4)}
.mr-rc{background:var(--c-white);padding:var(--s4);border-top:4px solid var(--c-action);display:flex;flex-direction:column;gap:var(--s3);color:var(--c-ink)}
.mr-rc.mr-lg{background:var(--c-ink);color:var(--c-text)}.mr-rc.mr-lg blockquote{font-size:var(--t5);font-family:var(--mr-font-display);line-height:1.15;text-transform:uppercase}
.mr-stars{display:flex;gap:2px;color:var(--c-action-dk)}.mr-stars .mr-ic{fill:currentColor;width:20px;height:20px}
.mr-who{display:flex;gap:var(--s3);align-items:center;margin-top:auto}.mr-who img{width:48px;height:48px;object-fit:cover;filter:saturate(.7)}.mr-who small{display:block;color:var(--c-muted-dk)}.mr-lg .mr-who small{color:var(--c-muted)}
/* faq */
.mr-faq{max-width:820px}.mr-fq{border-top:1px solid var(--c-border)}.mr-fq:last-child{border-bottom:1px solid var(--c-border)}
.mr-fq button{width:100%;min-height:64px;display:flex;justify-content:space-between;gap:var(--s3);align-items:center;text-align:left;background:none;border:0;cursor:pointer;font-family:var(--mr-font-display);font-size:var(--t5);font-weight:600;text-transform:uppercase;padding:var(--s3) 0}
.mr-fq button:hover{color:var(--c-action)}.mr-fq .mr-ic{transition:transform var(--dur) var(--ease)}.mr-fq.mr-o .mr-ic{transform:rotate(45deg)}
.mr-ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease)}.mr-fq.mr-o .mr-ans{grid-template-rows:1fr}.mr-ans>div{overflow:hidden}.mr-ans p{padding-bottom:var(--s4);color:var(--c-muted)}
/* contact */
.mr-contact{display:grid;gap:var(--s6)}.mr-info{display:grid;gap:var(--s3);margin-bottom:var(--s5)}.mr-info li{display:flex;gap:var(--s3)}.mr-info .mr-ic{color:var(--c-action)}.mr-info a:hover{color:var(--c-action)}
.mr-soc{display:flex;gap:var(--s2)}.mr-soc a{display:grid;place-items:center;width:44px;height:44px;border:2px solid var(--c-border);transition:all var(--dur) var(--ease)}.mr-soc a:hover{background:var(--c-action);border-color:var(--c-action);color:var(--c-ink)}
.mr-form{display:grid;gap:var(--s3);background:var(--c-ink2);padding:var(--s4);border-top:4px solid var(--c-action)}
.mr-fld{display:grid;gap:var(--s1)}.mr-fld label{font-weight:600;font-size:var(--t2);letter-spacing:.04em}
.mr-fld input,.mr-fld select,.mr-fld textarea{min-height:48px;padding:var(--s2) var(--s3);background:var(--c-ink);border:2px solid var(--c-border);border-radius:var(--r-sm);width:100%}
.mr-fld textarea{min-height:120px;resize:vertical}.mr-fld input:focus-visible,.mr-fld select:focus-visible,.mr-fld textarea:focus-visible{border-color:var(--c-action);outline-offset:0}
.mr-fld ::placeholder{color:var(--c-muted-dk)}
.mr-map{height:380px;border:2px solid var(--c-action);border-radius:var(--r-md);box-shadow:var(--sh2);overflow:hidden;margin-top:var(--s5);z-index:0;position:relative}
.mr-map .leaflet-tile-pane{filter:grayscale(.6) sepia(.3) hue-rotate(130deg) saturate(1.2) brightness(.9)}
.mr-pin{background:none;border:0}
/* footer */
.mr-foot{background:#000;border-top:3px solid var(--c-action);padding:var(--s7) 0 var(--s4)}
.mr-fg{display:grid;gap:var(--s5)}.mr-foot img.mr-fl{width:96px;height:96px;object-fit:cover}.mr-foot h4{font-family:var(--mr-font-display);text-transform:uppercase;letter-spacing:.1em;font-size:var(--t4);color:var(--c-action);margin-bottom:var(--s2)}
.mr-foot li a{display:inline-block;padding:var(--s1) 0;color:var(--c-muted)}.mr-foot li a:hover{color:var(--c-white)}.mr-foot p,.mr-foot li{color:var(--c-muted);font-size:var(--t2)}
.mr-copy{margin-top:var(--s6);padding-top:var(--s3);border-top:1px solid var(--c-border);font-size:var(--t1);color:var(--c-muted)}
@media(min-width:768px){.mr-trust{grid-template-columns:repeat(2,1fr)}.mr-tr{padding:var(--s4)}.mr-fleet{grid-template-columns:1fr 1fr}.mr-rates{grid-template-columns:1.2fr 1fr}.mr-ticket{grid-template-columns:1fr 280px}.mr-ticket ol{grid-template-columns:1fr 1fr}
.mr-why{grid-template-columns:1fr 1fr;align-items:center}.mr-about{grid-template-columns:1fr 1fr;align-items:center}.mr-stats{grid-template-columns:1fr 1fr}.mr-rev{grid-template-columns:1.4fr 1fr 1fr}.mr-rc.mr-lg{grid-row:span 2}.mr-contact{grid-template-columns:1fr 1fr}.mr-fg{grid-template-columns:1.3fr 1fr 1fr 1fr}}
@media(min-width:1024px){.mr-trust{grid-template-columns:repeat(4,1fr)}.mr-tr{grid-template-columns:44px 1fr auto;padding:var(--s4) var(--s3)}.mr-links{display:flex}.mr-navcta{display:inline-flex}.mr-burger{display:none}.mr-fleet{grid-template-columns:repeat(3,1fr)}.mr-steps{grid-template-columns:repeat(4,1fr);padding:var(--s6) 0 0;gap:var(--s4)}.mr-track{left:0;right:0;top:15px;bottom:auto;width:auto;height:4px}.mr-track i{transform-origin:left;transform:scaleX(var(--p,0))}.mr-step::before{left:0;top:-48px}}
@media(max-width:1023px){.mr-hero-bg{inset:0;opacity:.35}}
@media(prefers-reduced-motion:reduce){.mr-root *,.mr-root *::before,.mr-root *::after{animation-duration:1ms!important;transition-duration:1ms!important}.mr-rv{opacity:1;transform:none}.mr-hero-bg .mr-par{transform:none!important}}
`;

// ===== DATA =====
type Cat = "cruiser" | "naked" | "adventure";
interface Bike { id: string; name: string; cat: Cat; cc: number; trans: string; fuel: string; rate: number; desc: string; more: string }
const BIKES: Bike[] = [
  { id: "sportster-883", name: "Harley-Davidson Sportster 883", cat: "cruiser", cc: 883, trans: "5-speed manual", fuel: "Unleaded gasoline", rate: 4500, desc: "The classic low-slung V-twin. Relaxed seat and a deep exhaust note for coastal highway days.", more: "Seat height 735 mm. Best for riders 5'4\" and up. Tank range about 220 km." },
  { id: "rebel-500", name: "Honda Rebel 500", cat: "cruiser", cc: 471, trans: "6-speed manual", fuel: "Unleaded gasoline", rate: 3200, desc: "Light, low and forgiving. A good first big bike for riders stepping up from underbones.", more: "Seat height 690 mm. ABS standard. Tank range about 350 km." },
  { id: "interceptor-650", name: "Royal Enfield Interceptor 650", cat: "cruiser", cc: 648, trans: "6-speed manual", fuel: "Unleaded gasoline", rate: 3800, desc: "Retro twin with easy torque. Comfortable two-up for Tagaytay and Batangas loops.", more: "Seat height 804 mm. Dual-channel ABS. Passenger pegs and grab rail fitted." },
  { id: "z650", name: "Kawasaki Z650", cat: "naked", cc: 649, trans: "6-speed manual", fuel: "Unleaded gasoline", rate: 3500, desc: "Upright, nimble and quick to turn. Handles city traffic and winding roads equally well.", more: "Seat height 790 mm. ABS, slipper clutch. Tank range about 300 km." },
  { id: "mt-07", name: "Yamaha MT-07", cat: "naked", cc: 689, trans: "6-speed manual", fuel: "Unleaded gasoline", rate: 3800, desc: "Punchy twin with a light chassis. Responsive for experienced riders who want some pace.", more: "Seat height 805 mm. Recommended for riders with 1+ year on a 400cc or larger." },
  { id: "cb500x", name: "Honda CB500X", cat: "adventure", cc: 471, trans: "6-speed manual", fuel: "Unleaded gasoline", rate: 4000, desc: "Tall seat, wind protection and a big tank. Built for multi-day trips and rough provincial roads.", more: "Seat height 830 mm. Adjustable windscreen. Tank range about 400 km." },
];
const TRUST = [
  ["helmet", "Helmet included", "Full-face, fitted at pickup"],
  ["shield", "No hidden fees", "One rate, quoted upfront"],
  ["clock", "Pickup from 8 AM", "Shop open until 7 PM"],
  ["card", "Daily from PHP 3,200", "Weekly and monthly discounts"],
] as const;
const CATS: { id: "all" | Cat; label: string }[] = [{ id: "all", label: "All bikes" }, { id: "cruiser", label: "Cruiser" }, { id: "naked", label: "Naked" }, { id: "adventure", label: "Adventure" }];
const NAV = [["home", "Home"], ["bikes", "Our Motorcycles"], ["rates", "Rates & Requirements"], ["how", "How It Works"], ["about", "About Us"], ["contact", "Contact"]];
const RATE_ROWS = [["Cruiser", 3200, 20200, 72000], ["Naked", 3500, 22000, 78700], ["Adventure", 4000, 25200, 90000], ["Harley Sportster", 4500, 28300, 101200]] as const;
const ADDONS = [["Extra helmet", "PHP 150 / day"], ["Top box", "PHP 250 / day"], ["Delivery within Metro Manila", "PHP 800 one way"], ["Rider jacket and gloves", "PHP 300 / day"]];
const INCLUDED = ["Full-face helmet (rider)", "Phone holder", "Rain jacket", "Basic roadside assistance (Metro Manila + nearby)", "150 km per day mileage, PHP 10 per extra km", "Cable lock and tool kit"];
const REQS = [
  ["Valid driver's license", "Professional or non-professional license with a motorcycle restriction code (A or A1), valid for the whole rental. Minimum age 21."],
  ["Government ID", "One valid government-issued ID with photo. We scan and return it at pickup."],
  ["Passport for foreign guests", "Foreign riders bring their passport and an International Driving Permit alongside their home license."],
  ["Security deposit", "PHP 10,000 for cruisers and naked bikes, PHP 15,000 for the Sportster. Refunded within 24 hours of a clean return."],
  ["Payment methods", "Cash, GCash, Maya, or bank transfer. Rental is paid at pickup. Deposit may be cash or e-wallet."],
  ["Return condition", "Return with a similar fuel level, no new damage, and all accessories. Wash is on us. Damage is assessed against the deposit."],
];
const WHY = [["shield", "Affordable, upfront rates", "Daily rates start at PHP 3,200. Weekly and monthly rentals are discounted. No hidden fees."], ["wrench", "Maintained between every rental", "Chain, brakes, tires and oil are checked before each handover. We keep service records."], ["key", "A short, simple process", "Send an inquiry, confirm with the shop, bring your documents. Handover takes about 20 minutes."], ["cal", "Flexible rental periods", "One day or one month. Extensions are possible if the bike is free. Just message us."], ["phone", "Someone answers", "Call or message us during pickup hours. We know the bikes and the roads."]] as const;
const STEPS = [["Choose your motorcycle", "Browse the fleet and pick the bike that matches your license and your route."], ["Send us an inquiry", "Fill in the form below or message us with your dates and the bike you want."], ["Confirm details with the shop", "We reply with availability, total cost and the documents to bring."], ["Pick up your motorcycle", "Visit the shop, sign the rental form, get the key and a quick bike walkthrough."]];
const REVIEWS = [
  { name: "Marco Delgado", bike: "Harley-Davidson Sportster 883", len: "3 days", img: SITE_IMAGES.testimonial1, text: "Bike was clean, tank was full and the handover took 15 minutes. Rode to Tagaytay and back without a single issue.", stars: 5, large: true },
  { name: "Hannah Weiss", bike: "Honda CB500X", len: "1 week", img: SITE_IMAGES.testimonial2, text: "I toured Batangas and Mindoro with the CB500X. The shop helped plan ferry timing and answered messages fast.", stars: 5, large: false },
  { name: "Jun Reyes", bike: "Kawasaki Z650", len: "2 days", img: SITE_IMAGES.testimonial3, text: "Fair price and straightforward deposit. Got it back the next day as promised.", stars: 4, large: false },
];
const FAQS = [
  ["Can tourists rent a motorcycle?", "Yes. Bring your passport, your home license and an International Driving Permit. The permit must cover motorcycles."],
  ["What happens if the bike breaks down?", "Call the shop. We will advise on the spot or send assistance. Breakdowns not caused by misuse are not charged to you."],
  ["Can I take the bike on a ferry?", "Yes, for Batangas, Mindoro and other Roro routes. Tell us your route first so we can note it and share tips."],
  ["What if I return late?", "A one-hour grace period applies. After that, each extra hour is charged at 15% of the daily rate, up to one full day."],
  ["Is there a mileage limit?", "150 km per day. Extra kilometers are PHP 10 each. Weekly and monthly rentals use the same daily allowance pooled over the period."],
  ["How do I get my deposit back?", "We inspect the bike at return. If there is no new damage and the fuel level matches, we refund within 24 hours by cash or e-wallet."],
  ["Do you offer delivery or pickup elsewhere?", "Delivery within Metro Manila is available for PHP 800 each way, subject to schedule. Ask us for other areas."],
  ["Can I extend my rental?", "Usually yes. Message us before your return time and we will confirm whether the bike is free to keep."],
];

// ===== HOOKS =====
function useInView<T extends HTMLElement>(once = true): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); if (once) io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return [ref, seen];
}
function useScrolled(px: number): boolean {
  const [s, setS] = useState(false);
  useEffect(() => {
    const f = () => setS(window.scrollY > px);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [px]);
  return s;
}
function go(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }

// ===== ICONS =====
const PATHS: Record<string, string> = {
  helmet: "M3 15a9 9 0 0 1 18 0v3H9l-2-3H3zM12 6v5h9",
  key: "M15 8a4 4 0 1 1-1 2.6L4 20v-3l2-1v-2l2-1 3.4-3.4A4 4 0 0 1 15 8zM16 8h.01",
  fuel: "M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 9h2a2 2 0 0 1 2 2v5a2 2 0 0 0 4 0V8l-3-3M6 8h6",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  pin: "M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  wrench: "M14.7 6.3a4 4 0 0 0 5 5L21 12.6 12.6 21 3 11.4 11.4 3l3.3 3.3zM7 14l3 3",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M3 5h18v14H3zM3 7l9 7 9-7",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  check: "M4 12l5 5L20 6",
  arrow: "M4 12h16M14 6l6 6-6 6",
  plus: "M12 5v14M5 12h14",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  fb: "M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z",
  ig: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7h.01",
};
function Icon({ n, className }: { n: string; className?: string }) {
  return <svg className={"mr-ic " + (className ?? "")} viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]} /></svg>;
}

// ===== HELPERS =====
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={`mr-rv ${seen ? "mr-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const [ref, seen] = useInView<HTMLElement>();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setV(to); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1200); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <b ref={ref}>{v.toFixed(decimals)}{suffix}</b>;
}
function SectionHeader({ n, eyebrow, title, intro }: { n: string; eyebrow: string; title: string; intro: string }) {
  return (
    <Reveal className="mr-sh">
      <div className="mr-eyebrow">{n} / {eyebrow}</div>
      <h2 className="mr-h">{title}</h2>
      <p>{intro}</p>
    </Reveal>
  );
}
const peso = (n: number) => "PHP " + n.toLocaleString("en-PH");

// ===== LOADER =====
function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDone(true), 1700); return () => clearTimeout(t); }, []);
  return (
    <div className={`mr-load ${done ? "mr-done" : ""}`} role="status" aria-live="polite" aria-hidden={done}>
      <img src={LOGO.url} alt="Big Bike Motorcycle Rental logo" width={320} height={320} decoding="async" fetchPriority="high" />
      <div className="mr-bar"><i /></div>
      <small>Getting the bikes ready</small>
    </div>
  );
}

// ===== NAVBAR =====
function Navbar() {
  const small = useScrolled(40);
  const [open, setOpen] = useState(false);
  const jump = (id: string) => { setOpen(false); go(id); };
  return (
    <>
      <header className={`mr-nav ${small ? "mr-sm" : ""}`}>
        <div className="mr-wrap">
          <a href="#home" onClick={(e) => { e.preventDefault(); jump("home"); }} aria-label="Big Bike Motorcycle Rental, home">
            <img className="mr-logo" src={LOGO.url} alt="Big Bike Motorcycle Rental" width={72} height={72} decoding="async" />
          </a>
          <nav className="mr-links" aria-label="Main">
            {NAV.map(([id, l]) => <a key={id} href={"#" + id} onClick={(e) => { e.preventDefault(); jump(id); }}>{l}</a>)}
          </nav>
          <a className="mr-btn mr-navcta" href="#contact" onClick={(e) => { e.preventDefault(); jump("contact"); }}>Contact Us</a>
          <button className="mr-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Icon n="menu" /></button>
        </div>
      </header>
      <div className={`mr-scrim ${open ? "mr-open" : ""}`} onClick={() => setOpen(false)} />
      <div className={`mr-drawer ${open ? "mr-open" : ""}`} role="dialog" aria-label="Menu">
        <button className="mr-burger" aria-label="Close menu" onClick={() => setOpen(false)}><Icon n="close" /></button>
        {NAV.map(([id, l]) => <a key={id} className="mr-dl" href={"#" + id} onClick={(e) => { e.preventDefault(); jump(id); }}>{l}</a>)}
        <a className="mr-btn" href="#contact" onClick={(e) => { e.preventDefault(); jump("contact"); }} style={{ marginTop: "var(--s4)" }}>Contact Us</a>
      </div>
    </>
  );
}

// ===== HERO =====
function Hero() {
  const par = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = () => { if (par.current) par.current.style.transform = `translateY(${Math.min(window.scrollY, 800) * 0.12}px)`; };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section id="home" className="mr-hero" aria-labelledby="hero-h">
      <div className="mr-hero-bg"><div className="mr-par" ref={par}><img src={SITE_IMAGES.hero.url} alt="Rider on a rental cruiser heading along an open road" width={2400} height={1600} loading="eager" fetchPriority="high" decoding="async" /></div></div>
      <div className="mr-wrap">
        <h1 id="hero-h" className="mr-h">Rent a <em>big bike.</em> Ride your way.</h1>
        <p className="mr-lead">Cruisers, nakeds and adventure bikes for daily, weekly or monthly rental. Helmet included, deposit refunded on return, pickup from 8 AM.</p>
        <div className="mr-cta">
          <a className="mr-btn" href="#bikes" onClick={(e) => { e.preventDefault(); go("bikes"); }}>View Our Motorcycles</a>
          <a className="mr-btn mr-sec2" href="#rates" onClick={(e) => { e.preventDefault(); go("rates"); }}>Rates & Requirements</a>
        </div>
        <ul className="mr-trust" aria-label="What every rental includes">
          {TRUST.map(([ic, label, note], i) => (
            <li key={label} className="mr-tr">
              <span className="mr-tr-ic"><Icon n={ic} /></span>
              <span className="mr-tr-tx"><strong>{label}</strong><small>{note}</small></span>
              <span className="mr-tr-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ===== FLEET =====
function BikeCard({ b, i }: { b: Bike; i: number }) {
  const [open, setOpen] = useState(false);
  const img = MOTORCYCLE_IMAGES[b.id];
  return (
    <Reveal delay={(i % 3) * 80}>
      <article className="mr-bike" style={{ height: "100%" }}>
        <div className="mr-img">
          <span className="mr-tag">{peso(b.rate)} <small>/ day</small></span>
          <img src={img.url} alt={`${b.name}, ${b.cat} motorcycle available to rent`} width={600} height={450} loading="lazy" decoding="async" />
        </div>
        <div className="mr-bk">
          <h3 className="mr-h">{b.name}</h3>
          <div className="mr-spec"><span><b>{b.cc}</b> cc</span><span>{b.trans}</span><span>{b.fuel}</span></div>
          <p>{b.desc}</p>
          {open && <div className="mr-more"><span>{b.more}</span><span>Deposit: {b.id === "sportster-883" ? "PHP 15,000" : "PHP 10,000"}. Helmet included.</span></div>}
          <div className="mr-acts">
            <button className="mr-link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide Details" : "View Details"}</button>
            <a className="mr-btn" href="#contact" onClick={(e) => { e.preventDefault(); go("contact"); }}>Ask About This Bike</a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
function Fleet() {
  const [f, setF] = useState<"all" | Cat>("all");
  const list = BIKES.filter((b) => f === "all" || b.cat === f);
  return (
    <section id="bikes" className="mr-sec mr-alt" aria-labelledby="bikes-h">
      <div className="mr-wrap">
        <SectionHeader n="01" eyebrow="The fleet" title="Our motorcycles" intro="Six big bikes, all serviced before every rental. Rates shown are per day, helmet included." />
        <div className="mr-filters" role="group" aria-label="Filter by category">
          {CATS.map((c) => <button key={c.id} className="mr-chip" aria-pressed={f === c.id} onClick={() => setF(c.id)}>{c.label}</button>)}
        </div>
        <div className="mr-fleet">{list.map((b, i) => <BikeCard key={b.id} b={b} i={i} />)}</div>
      </div>
    </section>
  );
}

// ===== RATES =====
function Rates() {
  return (
    <section id="rates" className="mr-sec mr-paper" aria-labelledby="rates-h">
      <div className="mr-wrap">
        <SectionHeader n="02" eyebrow="Rates" title="Rate card and inclusions" intro="Weekly rentals are about 10% off, monthly about 20% off. Prices are in Philippine pesos." />
        <div className="mr-rates">
          <Reveal>
            <div className="mr-receipt">
              <h3 className="mr-h">Big Bike Rental Rate Card</h3>
              <p className="mr-sub">Per bike. Helmet, phone holder and rain jacket included.</p>
              <div className="mr-row mr-hd"><span>Category</span><span>Day</span><span>Week</span><span>Month</span></div>
              {RATE_ROWS.map(([n, d, w, m]) => <div className="mr-row" key={n}><span>{n}</span><strong>{d.toLocaleString("en-PH")}</strong><strong>{w.toLocaleString("en-PH")}</strong><strong>{m.toLocaleString("en-PH")}</strong></div>)}
              <h3 className="mr-h" style={{ marginTop: "var(--s5)", fontSize: "var(--t4)" }}>Optional add-ons</h3>
              {ADDONS.map(([n, p]) => <div className="mr-li" key={n}><span>{n}</span><strong>{p}</strong></div>)}
            </div>
          </Reveal>
          <Reveal delay={120} className="mr-incl">
            <div>
              <h3 className="mr-h">What&apos;s included</h3>
              <ul className="mr-chk">{INCLUDED.map((t) => <li key={t}><Icon n="check" />{t}</li>)}</ul>
            </div>
            <div className="mr-note">
              <p><b>Fuel:</b> Bike is handed over with a full tank. Return it with a similar level or we refuel at cost plus PHP 200.</p>
              <p style={{ marginTop: "var(--s2)" }}><b>Late return:</b> One-hour grace, then 15% of the daily rate per extra hour.</p>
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
    <section className="mr-sec" aria-labelledby="req-h">
      <div className="mr-wrap">
        <SectionHeader n="03" eyebrow="Rental terms" title="What you need to rent" intro="Bring these on pickup day. Missing documents mean we cannot hand over the key." />
        <Reveal>
          <div className="mr-ticket">
            <ol>{REQS.map(([t, d]) => <li key={t}><div><h3 className="mr-h">{t}</h3><p>{d}</p></div></li>)}</ol>
            <div className="mr-stub">
              <Icon n="card" className="" />
              <div className="mr-big mr-h">Rental<br />Ticket</div>
              <p>Not sure your license qualifies? Send us a photo through the inquiry form and we will check.</p>
              <a className="mr-btn mr-sec2" href="#contact" onClick={(e) => { e.preventDefault(); go("contact"); }} style={{ color: "var(--c-ink)", borderColor: "var(--c-ink)" }}>Send an Inquiry</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ===== WHY US =====
function WhyUs() {
  return (
    <section className="mr-sec mr-paper" aria-labelledby="why-h">
      <div className="mr-wrap mr-why">
        <div>
          <SectionHeader n="04" eyebrow="Why Big Bike" title="Rent from riders" intro="A small shop that treats every rental like it is our own bike." />
          <div className="mr-whylist">
            {WHY.map(([ic, t, d], i) => <Reveal key={t} delay={i * 60}><div className="mr-wy"><Icon n={ic} /><div><h3 className="mr-h">{t}</h3><p>{d}</p></div></div></Reveal>)}
          </div>
        </div>
        <Reveal><div className="mr-img"><img src={SITE_IMAGES.whyUs.url} alt="Rental motorcycle serviced and ready for pickup" width={800} height={1000} loading="lazy" decoding="async" /></div></Reveal>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
function How() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const f = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      el.style.setProperty("--p", String(Math.max(0, Math.min(1, (vh * 0.75 - r.top) / r.height))));
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <section id="how" className="mr-sec mr-alt" aria-labelledby="how-h">
      <div className="mr-wrap">
        <SectionHeader n="05" eyebrow="How it works" title="Four steps to the key" intro="No online booking. You talk to the shop, and we confirm everything directly." />
        <div className="mr-steps" ref={ref}>
          <div className="mr-track" aria-hidden="true"><i /></div>
          {STEPS.map(([t, d], i) => <Reveal key={t} delay={i * 90}><div className="mr-step" data-n={i + 1}><h3 className="mr-h">{t}</h3><p>{d}</p></div></Reveal>)}
        </div>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section id="about" className="mr-sec" aria-labelledby="about-h">
      <div className="mr-wrap mr-about">
        <Reveal><div className="mr-img"><img src={SITE_IMAGES.about.url} alt="Big Bike garage with rental motorcycles lined up" width={1200} height={900} loading="lazy" decoding="async" /></div></Reveal>
        <div>
          <SectionHeader n="06" eyebrow="About us" title="Built by people who ride" intro="Big Bike Motorcycle Rental started with a few friends and a few bikes in a Las Piñas garage." />
          <Reveal>
            <p>We got tired of seeing tourists and weekend riders overpay for tired bikes. So we keep a smaller fleet, service it properly and explain the rental terms in plain words.</p>
            <p>Our commitment: a clean, safe bike, a fair price, and a human who picks up the phone. If something goes wrong on the road, you call us, not a hotline.</p>
          </Reveal>
          <div className="mr-stats">
            <div className="mr-stat"><Counter to={6} /><span>Bikes in the fleet</span></div>
            <div className="mr-stat"><Counter to={1200} suffix="+" /><span>Happy renters</span></div>
            <div className="mr-stat"><Counter to={5} /><span>Years operating</span></div>
            <div className="mr-stat"><Counter to={4.8} decimals={1} /><span>Average rating</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  return (
    <section className="mr-sec mr-alt" aria-labelledby="rev-h">
      <div className="mr-wrap">
        <SectionHeader n="07" eyebrow="Renters" title="From the saddle" intro="Notes from recent renters." />
        <div className="mr-rev">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 100} className={r.large ? "mr-rc mr-lg" : "mr-rc"}>
              <div className="mr-stars" role="img" aria-label={`${r.stars} out of 5 stars`}>{Array.from({ length: r.stars }).map((_, k) => <Icon key={k} n="star" />)}</div>
              <blockquote>{r.text}</blockquote>
              <div className="mr-who"><img src={r.img.url} alt={`Portrait of ${r.name}`} width={48} height={48} loading="lazy" decoding="async" /><div><strong>{r.name}</strong><small>{r.bike} · {r.len}</small></div></div>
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
    <section className="mr-sec" aria-labelledby="faq-h">
      <div className="mr-wrap">
        <SectionHeader n="08" eyebrow="FAQ" title="Before you ride" intro="Quick answers to what renters ask most." />
        <div className="mr-faq">
          {FAQS.map(([q, a], i) => (
            <div key={q} className={`mr-fq ${open === i ? "mr-o" : ""}`}>
              <h3><button aria-expanded={open === i} aria-controls={`mr-a${i}`} id={`mr-q${i}`} onClick={() => setOpen(open === i ? null : i)}>{q}<Icon n="plus" /></button></h3>
              <div className="mr-ans" id={`mr-a${i}`} role="region" aria-labelledby={`mr-q${i}`}><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== MAP (Leaflet from CDN) =====
interface LMap { remove: () => void; setView: (c: [number, number], z: number) => LMap }
interface LMarker { addTo: (m: LMap) => LMarker; bindPopup: (h: string) => LMarker; openPopup: () => LMarker }
interface LeafletLib {
  map: (el: HTMLElement, o: { scrollWheelZoom: boolean }) => LMap;
  tileLayer: (u: string, o: { attribution: string; maxZoom: number }) => { addTo: (m: LMap) => void };
  divIcon: (o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }) => object;
  marker: (c: [number, number], o: { icon: object }) => LMarker;
}
function MapBox() {
  const el = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let map: LMap | null = null; let dead = false;
    const BASE = "https://unpkg.com/leaflet@1.9.4/dist/";
    if (!document.getElementById("mr-leaflet-css")) {
      const l = document.createElement("link"); l.id = "mr-leaflet-css"; l.rel = "stylesheet"; l.href = BASE + "leaflet.css"; document.head.appendChild(l);
    }
    const init = () => {
      const L = (window as unknown as { L?: LeafletLib }).L;
      if (dead || !L || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
      const icon = L.divIcon({ className: "mr-pin", iconSize: [40, 52], iconAnchor: [20, 50], popupAnchor: [0, -46], html: '<svg width="40" height="52" viewBox="0 0 24 31" xmlns="http://www.w3.org/2000/svg"><path d="M12 30s10-8.5 10-17A10 10 0 0 0 2 13c0 8.5 10 17 10 17z" fill="#1F9A9A" stroke="#070B0B" stroke-width="1.5"/><circle cx="12" cy="13" r="4" fill="#070B0B"/></svg>' });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup(`<strong>${MAP_CONFIG.markerLabel}</strong><br/>Alabang-Zapote Road, Las Piñas City`).openPopup();
    };
    const existing = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if ((window as unknown as { L?: LeafletLib }).L) init();
    else if (existing) existing.addEventListener("load", init);
    else {
      const s = document.createElement("script"); s.id = "mr-leaflet-js"; s.src = BASE + "leaflet.js"; s.async = true; s.onload = init; document.body.appendChild(s);
    }
    return () => { dead = true; if (map) map.remove(); };
  }, []);
  return <div ref={el} className="mr-map" role="region" aria-label={`Map showing ${MAP_CONFIG.markerLabel} pickup location in Las Piñas`} />;
}

// ===== CONTACT =====
function Contact() {
  return (
    <section id="contact" className="mr-sec mr-alt" aria-labelledby="contact-h">
      <div className="mr-wrap">
        <SectionHeader n="09" eyebrow="Contact" title="Inquire and pick up" intro="Tell us the bike and your dates. We reply with availability and the total cost." />
        <div className="mr-contact">
          <Reveal>
            <ul className="mr-info">
              <li><Icon n="pin" /><span>Alabang-Zapote Road, Las Piñas City, Metro Manila<br />Pickup and return at the shop</span></li>
              <li><Icon n="phone" /><a href="tel:+639171234567">+63 917 123 4567</a></li>
              <li><Icon n="mail" /><a href="mailto:hello@bigbikerental.ph">hello@bigbikerental.ph</a></li>
              <li><Icon n="clock" /><span>Daily 8:00 AM to 7:00 PM<br />Pickup and return within these hours</span></li>
            </ul>
            <div className="mr-soc">
              <a href="#contact" aria-label="Big Bike on Facebook"><Icon n="fb" /></a>
              <a href="#contact" aria-label="Big Bike on Instagram"><Icon n="ig" /></a>
            </div>
            <div className="mr-img" style={{ aspectRatio: "16/9", marginTop: "var(--s5)" }}><img src={SITE_IMAGES.contact.url} alt="Big Bike shop front with rental motorcycles parked outside" width={1000} height={560} loading="lazy" decoding="async" /></div>
          </Reveal>
          <Reveal delay={100}>
            <form className="mr-form" onSubmit={(e) => e.preventDefault()} aria-label="Rental inquiry form">
              <div className="mr-fld"><label htmlFor="mr-name">Full name</label><input id="mr-name" name="name" placeholder="Juan Dela Cruz" autoComplete="name" /></div>
              <div className="mr-fld"><label htmlFor="mr-email">Email</label><input id="mr-email" name="email" type="email" placeholder="you@email.com" autoComplete="email" /></div>
              <div className="mr-fld"><label htmlFor="mr-phone">Phone number</label><input id="mr-phone" name="phone" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></div>
              <div className="mr-fld"><label htmlFor="mr-bike">Motorcycle of interest</label>
                <select id="mr-bike" name="bike" defaultValue=""><option value="" disabled>Choose a motorcycle</option>{BIKES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
              <div className="mr-fld"><label htmlFor="mr-period">Rental period</label><input id="mr-period" name="period" placeholder="3 days, starting Dec 12" /></div>
              <div className="mr-fld"><label htmlFor="mr-msg">Message or question</label><textarea id="mr-msg" name="message" placeholder="Pickup time, license type, add-ons you need" /></div>
              <button type="submit" className="mr-btn">Send Inquiry</button>
            </form>
          </Reveal>
        </div>
        <MapBox />
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="mr-foot">
      <div className="mr-wrap">
        <div className="mr-fg">
          <div>
            <img className="mr-fl" src={LOGO.url} alt="Big Bike Motorcycle Rental logo" width={96} height={96} loading="lazy" decoding="async" />
            <p style={{ marginTop: "var(--s3)", maxWidth: 280 }}>Big bike rentals for tourists, commuters and weekend riders in Metro Manila.</p>
          </div>
          <nav aria-label="Footer"><h4>Explore</h4><ul>{NAV.map(([id, l]) => <li key={id}><a href={"#" + id} onClick={(e) => { e.preventDefault(); go(id); }}>{l}</a></li>)}</ul></nav>
          <div><h4>Contact</h4><ul><li>Alabang-Zapote Road, Las Piñas City</li><li><a href="tel:+639171234567">+63 917 123 4567</a></li><li><a href="mailto:hello@bigbikerental.ph">hello@bigbikerental.ph</a></li></ul></div>
          <div><h4>Follow</h4><div className="mr-soc"><a href="#contact" aria-label="Facebook"><Icon n="fb" /></a><a href="#contact" aria-label="Instagram"><Icon n="ig" /></a></div></div>
        </div>
        <p className="mr-copy">© 2026 Big Bike Motorcycle Rental. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ===== PAGE =====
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
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}