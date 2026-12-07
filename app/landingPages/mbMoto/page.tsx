"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF - MB MOTO LAB
Mark: heavy wide italic black lettering with hard offset shadow over grey line-art adventure bike on WHITE square.
Colors: Ink #000000 (action, text, dark surfaces) | Paper #FFFFFF (surface) | Grey #B5B5B5 (highlight, line art) | Mist #F2F2F2 (cutout surface) | Slate #5E5E5E (muted text).
Personality: Rugged, Direct, Mechanical. Signature motif: ~12deg italic slant (buttons, plates, masks, edges, loader).
Fonts: Archivo (wide, black, italic) for display; Inter for body.
Avoid: any added hue, gradients, pastel/bubbly shapes, playful fonts, bare logo on dark surfaces.
*/
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, CSSProperties, ReactNode, RefObject } from "react";
import { Archivo, Inter } from "next/font/google";

const display = Archivo({ subsets: ["latin"], style: ["normal", "italic"], axes: ["wdth"], variable: "--mr-display", fallback: ["Arial Black", "Impact", "sans-serif"] });
const body = Inter({ subsets: ["latin"], variable: "--mr-body", fallback: ["Helvetica Neue", "Arial", "sans-serif"] });

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================
// ===== LOGO =====
const LOGO = {
  label: "Brand logo (loader, navbar, footer, favicon)",
  url: "https://scontent.fmnl17-2.fna.fbcdn.net/v/t39.30808-6/409174269_2732790590206122_8106386537605981124_n.jpg?stp=dst-jpg_tt6&cstp=mx1200x1200&ctp=s1200x1200&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHnoaTPFgp9KtTMxGeWL5DqvhDjXnaBc8G-EONedoFzwSPwY4tMerHBqdacsouMPYN0LOUXWom610IAOXyI-oJL&_nc_ohc=tz33VFFE618Q7kNvwFNP1xx&_nc_oc=AdoCalxovdWoUNnrsVmKy78mLny0F548whvkFlVwaBMCX6qJP_vwJ9PQb2bgJgfD3oc&_nc_zt=23&_nc_ht=scontent.fmnl17-2.fna&_nc_gid=Qmh9fNs7gLC4OgIB0YXZig&_nc_ss=7b3a8&oh=00_AQWHbWpwSzMG6gLTShJ1WYuQQqJxIefBG9WfZnKrC4llcQ&oe=6B1C361E",
};
// ===== SITE IMAGES ===== (Unsplash photo IDs from search results; swap freely)
const SITE_IMAGES = {
  hero: { label: "HERO - rider on open road at sunset", url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80" },
  about: { label: "ABOUT US - rider holding motorcycle (garage feel)", url: "https://unsplash.com/photos/pFq73TQlpvo/download?force=true&w=1200" },
  whyUs: { label: "WHY CHOOSE US - rider preparing to ride", url: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1200&q=80" },
  contact: { label: "CONTACT - helmeted rider with bike at fuel stop", url: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80" },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Marco Villanueva", url: "https://unsplash.com/photos/ylrowJ5Zy5E/download?force=true&w=400" },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Hannah Becker", url: "https://unsplash.com/photos/WmZ_1EHmyYI/download?force=true&w=400" },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Jun Dela Cruz", url: "https://unsplash.com/photos/BvqTDnkQRqY/download?force=true&w=400" },
};
// ===== MOTORCYCLE IMAGES ===== (white-background product shots; CHECK MATCH of model/category)
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  "b1": { label: "MOTORCYCLE - Honda Click 125 (scooter) - CHECK MATCH", url: "https://i.pinimg.com/736x/61/05/42/610542fad36a1e80c809ce74c0574860.jpg" },
  "b2": { label: "MOTORCYCLE - Yamaha NMAX 155 (scooter) - CHECK MATCH", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "b3": { label: "MOTORCYCLE - Honda TMX 155 (underbone) - CHECK MATCH", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "b4": { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone) - CHECK MATCH", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "b5": { label: "MOTORCYCLE - Kawasaki Versys 650 (big bike) - CHECK MATCH", url: "https://i.pinimg.com/736x/0c/e2/12/0ce2124a975352f52d3c4e5274d057be.jpg" },
  "b6": { label: "MOTORCYCLE - BMW R 1250 GS (big bike) - CHECK MATCH", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};
// ===== MAP =====
const MAP_CONFIG = { label: "Pickup location on the map (mock coordinates in the Philippines)", lat: 14.4445, lng: 120.9939, zoom: 15, markerLabel: "Pickup shop" };

// ===== TOKENS / CSS =====
const CSS = `
.mr-root{--ink:#000;--paper:#fff;--grey:#B5B5B5;--mist:#F2F2F2;--slate:#5E5E5E;--line:#D9D9D9;
--s1:4px;--s2:8px;--s3:16px;--s4:24px;--s5:32px;--s6:48px;--s7:64px;--s8:96px;--s9:128px;
--t1:12px;--t2:14px;--t3:16px;--t4:20px;--t5:28px;--t6:40px;--t7:64px;--t8:96px;
--r1:2px;--r2:6px;--slant:14px;--max:1200px;--gut:20px;--ease:cubic-bezier(.2,.7,.2,1);--dur:260ms;
--sh1:0 2px 0 var(--ink);--sh2:6px 6px 0 var(--ink);
font-family:var(--mr-body),Arial,sans-serif;color:var(--ink);background:var(--paper);font-size:var(--t3);line-height:1.6;position:relative;overflow-x:hidden}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box;margin:0;padding:0}
.mr-root img{display:block;max-width:100%}.mr-root a{color:inherit;text-decoration:none}.mr-root ul{list-style:none}
.mr-root button,.mr-root input,.mr-root select,.mr-root textarea{font:inherit;color:inherit}
.mr-root :focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.mr-dark :focus-visible{outline-color:var(--paper)}
.mr-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mr-wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gut)}
.mr-sec{padding:var(--s8) 0}.mr-dark{background:var(--ink);color:var(--paper)}.mr-mist{background:var(--mist)}
.mr-d{font-family:var(--mr-display),Impact,sans-serif;font-weight:900;font-style:italic;font-stretch:125%;text-transform:uppercase;letter-spacing:-.02em;line-height:.95}
.mr-h2{font-size:clamp(var(--t6),7vw,var(--t7))}
.mr-eyebrow{font-size:var(--t1);font-weight:700;letter-spacing:.16em;text-transform:uppercase;display:flex;align-items:center;gap:var(--s2);margin-bottom:var(--s3)}
.mr-eyebrow i{display:inline-block;width:var(--s5);height:var(--s1);background:currentColor;transform:skewX(-12deg)}
.mr-intro{max-width:56ch;margin-top:var(--s3);color:var(--slate)}.mr-dark .mr-intro{color:var(--grey)}
.mr-head{margin-bottom:var(--s6)}
.mr-root .mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s2);min-height:48px;padding:0 var(--s5);border:0;cursor:pointer;font-weight:800;font-size:var(--t2);letter-spacing:.06em;text-transform:uppercase;background:var(--ink);color:var(--paper);clip-path:polygon(var(--slant) 0,100% 0,calc(100% - var(--slant)) 100%,0 100%);transition:transform var(--dur) var(--ease),background var(--dur) var(--ease),color var(--dur) var(--ease)}
.mr-btn:hover{transform:translateX(4px);background:var(--slate)}
.mr-btn.alt{background:var(--paper);color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
.mr-btn.alt{clip-path:none;border:2px solid var(--ink);padding:0 calc(var(--s5) - 2px)}
.mr-btn.alt:hover{background:var(--ink);color:var(--paper)}
.mr-dark .mr-btn{background:var(--paper);color:var(--ink)}.mr-dark .mr-btn:hover{background:var(--grey)}
.mr-link{display:inline-flex;align-items:center;min-height:44px;font-weight:800;font-size:var(--t2);text-transform:uppercase;letter-spacing:.06em;background:none;border:0;cursor:pointer;border-bottom:2px solid currentColor;transition:opacity var(--dur) var(--ease)}
.mr-link:hover{opacity:.55}
.mr-photo{overflow:hidden;clip-path:polygon(var(--slant) 0,100% 0,calc(100% - var(--slant)) 100%,0 100%);background:var(--mist)}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.1);transition:transform 400ms var(--ease)}
.mr-photo:hover img{transform:scale(1.04)}
.mr-ico{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.75;stroke-linecap:square;stroke-linejoin:miter;flex:none}
.mr-rv{opacity:0;transform:translateY(24px);transition:opacity 400ms var(--ease),transform 400ms var(--ease)}.mr-rv.in{opacity:1;transform:none}
/* loader */
.mr-load{position:fixed;inset:0;z-index:999;background:var(--ink);color:var(--paper);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s4);transition:clip-path 400ms var(--ease);clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.mr-load.out{clip-path:polygon(0 0,0 0,calc(0% - 12vh) 100%,0 100%)}
.mr-load::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(-78deg,transparent 0 56px,rgba(181,181,181,.12) 56px 60px);animation:mr-slide 1.2s linear infinite}
.mr-plate{position:relative;background:var(--paper);padding:var(--s3) var(--s6);clip-path:polygon(var(--slant) 0,100% 0,calc(100% - var(--slant)) 100%,0 100%);animation:mr-in 400ms var(--ease) both}
.mr-plate img{width:220px;height:120px;object-fit:contain}
.mr-bar{position:relative;width:240px;height:6px;background:rgba(181,181,181,.3);transform:skewX(-12deg);overflow:hidden}
.mr-bar i{position:absolute;inset:0;background:var(--paper);transform-origin:left;animation:mr-fill 1.4s var(--ease) forwards}
.mr-load p{position:relative;font-size:var(--t1);letter-spacing:.24em;text-transform:uppercase;color:var(--grey)}
@keyframes mr-slide{to{transform:translateX(60px)}}@keyframes mr-in{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}@keyframes mr-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
/* nav */
.mr-nav{position:sticky;top:0;z-index:50;background:var(--paper);border-bottom:2px solid var(--ink);transition:padding var(--dur) var(--ease)}
.mr-nav .mr-wrap{display:flex;align-items:center;justify-content:space-between;height:80px;transition:height var(--dur) var(--ease)}
.mr-nav.sm .mr-wrap{height:56px}
.mr-logo{height:64px;width:96px;object-fit:cover;object-position:center 58%;transition:height var(--dur) var(--ease),width var(--dur) var(--ease)}
.mr-nav.sm .mr-logo{height:44px;width:72px}
.mr-links{display:none;gap:var(--s4);align-items:center}
.mr-links a{font-size:var(--t2);font-weight:700;text-transform:uppercase;letter-spacing:.06em;padding:var(--s2) 0;border-bottom:2px solid transparent;transition:border-color var(--dur) var(--ease)}
.mr-links a:hover{border-color:var(--ink)}
.mr-nav .mr-cta{display:none}
.mr-burger{width:48px;height:48px;background:var(--ink);border:0;display:flex;flex-direction:column;gap:5px;align-items:center;justify-content:center;cursor:pointer}
.mr-burger span{width:22px;height:2px;background:var(--paper)}
.mr-drawer{position:fixed;inset:0 0 0 auto;width:min(86vw,360px);background:var(--ink);color:var(--paper);z-index:60;padding:var(--s7) var(--s5);display:flex;flex-direction:column;gap:var(--s2);transform:translateX(100%);transition:transform var(--dur) var(--ease);visibility:hidden}
.mr-drawer.open{transform:none;visibility:visible}
.mr-drawer a{padding:var(--s2) 0;min-height:48px;display:flex;align-items:center}.mr-drawer a.mr-d{font-size:var(--t5)}
.mr-x{position:absolute;top:var(--s3);right:var(--s3);width:48px;height:48px;background:var(--paper);color:var(--ink);border:0;font-size:var(--t5);cursor:pointer}
.mr-scrim{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:55}
/* hero */
.mr-hero{padding:var(--s6) 0 0;position:relative}
.mr-hero-grid{display:grid;gap:var(--s5)}.mr-hero-grid>div:first-child{position:relative;z-index:2}
.mr-hero h1{font-size:clamp(48px,13vw,var(--t8));position:relative;z-index:2}
.mr-hero h1 span{display:block;color:transparent;-webkit-text-stroke:2px var(--ink)}
.mr-hero-img{aspect-ratio:4/3;position:relative;z-index:1;box-shadow:none}
.mr-hero-img .mr-photo{height:100%}
.mr-hero-img img{will-change:transform}
.mr-hero p.lead{font-size:var(--t4);max-width:46ch;margin:var(--s4) 0}
.mr-row{display:flex;flex-wrap:wrap;gap:var(--s3)}
.mr-facts{display:grid;grid-template-columns:1fr 1fr;margin-top:var(--s7);border-top:2px solid var(--ink)}
.mr-facts li{display:flex;gap:var(--s2);align-items:center;padding:var(--s3) var(--s2);border-bottom:1px solid var(--line);font-size:var(--t2);font-weight:700}
/* fleet */
.mr-filters{display:flex;gap:var(--s2);flex-wrap:wrap;margin-bottom:var(--s5)}
.mr-chip{min-height:44px;padding:0 var(--s4);background:var(--paper);border:2px solid var(--ink);font-weight:800;font-size:var(--t1);letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transform:skewX(-12deg);transition:background var(--dur) var(--ease),color var(--dur) var(--ease)}
.mr-chip[aria-pressed=true],.mr-chip:hover{background:var(--ink);color:var(--paper)}
.mr-fleet{display:grid;gap:var(--s4)}
.mr-card{background:var(--paper);border:2px solid var(--ink);display:flex;flex-direction:column;transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
.mr-card:hover{transform:translate(-4px,-4px);box-shadow:var(--sh2)}
.mr-cut{position:relative;aspect-ratio:4/3;background:var(--mist);display:flex;align-items:center;justify-content:center;padding:var(--s3)}
.mr-cut img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply;transition:transform 400ms var(--ease)}
.mr-card:hover .mr-cut img{transform:translateX(8px) scale(1.04)}
.mr-cut::after{content:"";position:absolute;left:12%;right:12%;bottom:var(--s3);height:3px;background:var(--grey);transform:skewX(-30deg)}
.mr-tag{position:absolute;top:var(--s3);left:0;background:var(--ink);color:var(--paper);padding:var(--s1) var(--s4) var(--s1) var(--s3);font-weight:800;font-size:var(--t2);clip-path:polygon(0 0,100% 0,calc(100% - var(--slant)) 100%,0 100%);z-index:2}
.mr-cb{padding:var(--s4);display:flex;flex-direction:column;gap:var(--s2);flex:1}
.mr-cb h3{font-size:var(--t5)}.mr-cat{font-size:var(--t1);font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--slate)}
.mr-spec{display:flex;flex-wrap:wrap;gap:var(--s2) var(--s4);font-size:var(--t2);font-weight:600;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:var(--s2) 0}
.mr-more{font-size:var(--t2);background:var(--mist);padding:var(--s3);border-left:4px solid var(--ink)}
.mr-acts{display:flex;gap:var(--s3);align-items:center;flex-wrap:wrap;margin-top:auto;padding-top:var(--s2)}
/* rate card */
.mr-rate{display:grid;gap:var(--s6)}
.mr-receipt{background:var(--paper);color:var(--ink);padding:var(--s5);position:relative;font-variant-numeric:tabular-nums;--tooth:8px;clip-path:polygon(0 0,100% 0,100% calc(100% - 8px),95% 100%,90% calc(100% - 8px),85% 100%,80% calc(100% - 8px),75% 100%,70% calc(100% - 8px),65% 100%,60% calc(100% - 8px),55% 100%,50% calc(100% - 8px),45% 100%,40% calc(100% - 8px),35% 100%,30% calc(100% - 8px),25% 100%,20% calc(100% - 8px),15% 100%,10% calc(100% - 8px),5% 100%,0 calc(100% - 8px));padding-bottom:var(--s6)}
.mr-receipt h3{font-size:var(--t4);border-bottom:2px dashed var(--ink);padding-bottom:var(--s3);margin-bottom:var(--s3)}
.mr-rt{width:100%;border-collapse:collapse;font-size:var(--t2)}
.mr-rt th{text-align:left;font-size:var(--t1);letter-spacing:.12em;text-transform:uppercase;padding:var(--s2) 0;border-bottom:1px solid var(--ink)}
.mr-rt td{padding:var(--s3) 0;border-bottom:1px dashed var(--grey);font-weight:600}.mr-rt th:not(:first-child),.mr-rt td:not(:first-child){text-align:right}
.mr-incl li,.mr-add li{display:flex;gap:var(--s3);padding:var(--s2) 0;align-items:flex-start;border-bottom:1px solid rgba(181,181,181,.35)}
.mr-add li{justify-content:space-between}.mr-sub{font-size:var(--t1);letter-spacing:.14em;text-transform:uppercase;font-weight:800;margin:var(--s4) 0 var(--s2);color:var(--grey)}
.mr-receipt .mr-sub{color:var(--slate)}.mr-receipt .mr-incl li,.mr-receipt .mr-add li{border-color:var(--line)}
.mr-policy{margin-top:var(--s4);font-size:var(--t2);border:2px dashed var(--ink);padding:var(--s3)}
/* requirements ticket */
.mr-ticket{border:2px solid var(--ink);background:var(--paper);display:grid}
.mr-req{display:grid;grid-template-columns:56px 1fr;gap:var(--s3);padding:var(--s4);border-bottom:2px dashed var(--ink);align-items:start}
.mr-req:last-child{border-bottom:0}.mr-num{font-size:var(--t6);line-height:1}
.mr-req h3{font-size:var(--t4);font-weight:800;line-height:1.2;margin-bottom:var(--s1)}.mr-req p{color:var(--slate);font-size:var(--t2)}
.mr-box{width:20px;height:20px;border:2px solid var(--ink);margin-top:var(--s1)}
/* why */
.mr-why{display:grid;gap:var(--s6)}
.mr-wl li{display:grid;grid-template-columns:var(--s7) 1fr;gap:var(--s3);padding:var(--s4) 0;border-top:2px solid var(--ink);align-items:start}
.mr-wl li:last-child{border-bottom:2px solid var(--ink)}.mr-wl h3{font-size:var(--t5)}.mr-wl p{color:var(--slate);font-size:var(--t2);margin-top:var(--s1)}
.mr-why .mr-photo{aspect-ratio:4/5}
/* how */
.mr-steps{position:relative;display:grid;gap:var(--s6);padding-left:var(--s7)}
.mr-track{position:absolute;left:20px;top:0;bottom:0;width:4px;background:rgba(181,181,181,.35)}
.mr-track i{display:block;width:100%;height:100%;background:var(--paper);transform-origin:top;transform:scaleY(var(--p,0))}
.mr-step{position:relative}.mr-step b{position:absolute;left:calc(-1 * var(--s7) + 4px);top:0;width:36px;height:36px;background:var(--paper);color:var(--ink);display:flex;align-items:center;justify-content:center;font-weight:900;transform:skewX(-12deg)}
.mr-step h3{font-size:var(--t5)}.mr-step p{color:var(--grey);margin-top:var(--s2);max-width:46ch}
/* about */
.mr-about{display:grid;gap:var(--s6)}
.mr-about .mr-photo{aspect-ratio:4/3}
.mr-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--s4);margin-top:var(--s5)}
.mr-stat{border-left:4px solid var(--ink);padding-left:var(--s3)}.mr-stat strong{display:block;font-size:var(--t7);font-family:var(--mr-display),Impact,sans-serif;font-weight:900;font-style:italic;font-stretch:125%;line-height:1}
.mr-stat span{font-size:var(--t2);color:var(--slate);text-transform:uppercase;letter-spacing:.1em}
/* testimonials */
.mr-tst{display:grid;gap:var(--s4)}
.mr-q{border:2px solid var(--ink);padding:var(--s5);background:var(--paper);display:flex;flex-direction:column;gap:var(--s3)}
.mr-q.big{background:var(--ink);color:var(--paper)}.mr-q.big .mr-who span{color:var(--grey)}.mr-q.big p{font-size:var(--t4)}
.mr-stars{display:flex;gap:2px}.mr-stars svg{width:18px;height:18px;fill:currentColor;stroke:none}
.mr-who{display:flex;gap:var(--s3);align-items:center;margin-top:auto}.mr-who img{width:48px;height:48px;object-fit:cover;filter:grayscale(1) contrast(1.1);clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}
.mr-who strong{display:block}.mr-who span{font-size:var(--t2);color:var(--slate)}
/* faq */
.mr-faq{border-top:2px solid var(--ink)}.mr-faq h3{font-size:inherit}
.mr-fq{width:100%;min-height:64px;display:flex;justify-content:space-between;align-items:center;gap:var(--s3);text-align:left;background:none;border:0;border-bottom:2px solid var(--ink);padding:var(--s3) 0;cursor:pointer;font-weight:800;font-size:var(--t4);line-height:1.25}
.mr-fq svg{transition:transform var(--dur) var(--ease)}.mr-fq[aria-expanded=true] svg{transform:rotate(45deg)}
.mr-fa{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur) var(--ease)}.mr-fa.open{grid-template-rows:1fr}
.mr-fa>div{overflow:hidden}.mr-fa p{padding:var(--s3) 0 var(--s4);color:var(--slate);max-width:64ch;border-bottom:1px solid var(--line)}
/* contact */
.mr-contact{display:grid;gap:var(--s6)}
.mr-info li{display:flex;gap:var(--s3);padding:var(--s3) 0;border-bottom:1px solid rgba(181,181,181,.35);align-items:flex-start}
.mr-info a{min-height:24px}.mr-soc{display:flex;gap:var(--s2);margin-top:var(--s4)}
.mr-soc a{width:48px;height:48px;border:2px solid currentColor;display:flex;align-items:center;justify-content:center;transform:skewX(-12deg);transition:background var(--dur) var(--ease),color var(--dur) var(--ease)}
.mr-soc a:hover{background:var(--paper);color:var(--ink)}.mr-soc svg{transform:skewX(12deg)}
.mr-form{display:grid;gap:var(--s3);background:var(--paper);color:var(--ink);padding:var(--s5);border:2px solid var(--paper);box-shadow:8px 8px 0 var(--grey)}
.mr-form label{display:grid;gap:var(--s1);font-size:var(--t1);font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.mr-form input,.mr-form select,.mr-form textarea{min-height:48px;padding:var(--s2) var(--s3);border:2px solid var(--ink);background:var(--paper);border-radius:var(--r1);font-size:var(--t3);letter-spacing:0;text-transform:none;font-weight:400}
.mr-form textarea{min-height:120px;resize:vertical}
.mr-form .mr-btn{background:var(--ink);color:var(--paper);justify-self:start}.mr-form .mr-btn:hover{background:var(--slate)}
.mr-map{height:360px;margin-top:var(--s7);border:2px solid var(--paper);box-shadow:8px 8px 0 var(--grey);border-radius:var(--r1);overflow:hidden}
.mr-map .leaflet-tile{filter:grayscale(1) contrast(1.1)}.mr-map .leaflet-popup-content{font-family:var(--mr-body),sans-serif;color:var(--ink)}
.mr-pin{background:none;border:0}
/* footer */
.mr-foot{background:var(--ink);color:var(--paper);padding:var(--s7) 0 var(--s5);border-top:4px solid var(--grey)}
.mr-foot-grid{display:grid;gap:var(--s5)}.mr-foot .mr-plate{display:inline-block;padding:var(--s2) var(--s5);animation:none}.mr-foot .mr-plate img{width:120px;height:64px;object-fit:cover;object-position:center 58%}
.mr-foot h4{font-size:var(--t1);letter-spacing:.16em;text-transform:uppercase;color:var(--grey);margin-bottom:var(--s2)}
.mr-foot li a{display:inline-flex;min-height:36px;align-items:center;font-size:var(--t2)}.mr-foot li a:hover{text-decoration:underline}
.mr-copy{margin-top:var(--s6);padding-top:var(--s3);border-top:1px solid rgba(181,181,181,.35);font-size:var(--t2);color:var(--grey)}
@media(min-width:768px){
.mr-root{--gut:32px}.mr-sec{padding:var(--s9) 0}
.mr-facts{grid-template-columns:repeat(4,1fr)}.mr-fleet{grid-template-columns:repeat(2,1fr)}
.mr-rate{grid-template-columns:1fr 1fr;align-items:start}.mr-ticket{grid-template-columns:1fr 1fr}
.mr-req{border-right:2px dashed var(--ink)}.mr-req:nth-child(2n){border-right:0}.mr-req:nth-last-child(-n+2){border-bottom:0}
.mr-why{grid-template-columns:5fr 7fr;align-items:center}.mr-about{grid-template-columns:1fr 1fr;align-items:center}
.mr-tst{grid-template-columns:repeat(6,1fr)}.mr-q{grid-column:span 3}.mr-q.big{grid-column:span 6}
.mr-contact{grid-template-columns:5fr 7fr}.mr-foot-grid{grid-template-columns:2fr 1fr 1fr}
}
@media(min-width:1024px){
.mr-links{display:flex}.mr-burger{display:none}.mr-nav .mr-cta{display:inline-flex}
.mr-hero-grid{grid-template-columns:6fr 6fr;align-items:center}.mr-hero-img{margin-left:-96px;aspect-ratio:1/1}
.mr-fleet{grid-template-columns:repeat(3,1fr)}.mr-q.big{grid-column:span 4}.mr-q{grid-column:span 2}
.mr-steps{grid-template-columns:repeat(4,1fr);padding-left:0;padding-top:var(--s7)}
.mr-track{left:0;right:0;top:20px;bottom:auto;width:auto;height:4px}.mr-track i{transform-origin:left;transform:scaleX(var(--p,0))}
.mr-step b{left:0;top:calc(-1 * var(--s7) + 4px)}
}
@media(prefers-reduced-motion:reduce){
.mr-root *,.mr-root *::before,.mr-root *::after{animation-duration:.01ms!important;transition-duration:.01ms!important}
.mr-rv{opacity:1;transform:none}.mr-load.out{clip-path:none;opacity:0}
}
`;

// ===== DATA =====
type Cat = "scooter" | "underbone" | "big bike";
interface Bike { id: string; name: string; cat: Cat; cc: number; trans: string; fuel: string; rate: number; desc: string; more: string }
const BIKES: Bike[] = [
  { id: "b1", name: "Honda Click 125", cat: "scooter", cc: 125, trans: "Automatic", fuel: "Gasoline", rate: 500, desc: "Light, easy and fuel-sipping. The default pick for city errands and first-time renters.", more: "Under-seat storage fits a helmet. Rider plus one passenger. About 45 km per litre." },
  { id: "b2", name: "Yamaha NMAX 155", cat: "scooter", cc: 155, trans: "Automatic", fuel: "Gasoline", rate: 800, desc: "A stable, comfortable scooter with a wide seat for longer rides and two on board.", more: "ABS, large under-seat storage and a USB port. Good for coastal and highway runs." },
  { id: "b3", name: "Honda TMX 155", cat: "underbone", cc: 155, trans: "4-speed manual", fuel: "Gasoline", rate: 600, desc: "A tough, simple manual that handles rough roads and daily commuting without fuss.", more: "Manual clutch, so you need to be comfortable shifting. Rear rack included." },
  { id: "b4", name: "Yamaha Sniper 155", cat: "underbone", cc: 155, trans: "6-speed manual", fuel: "Gasoline", rate: 900, desc: "Quick off the line with a sporty feel. A weekend favorite for riders who shift gears.", more: "Liquid-cooled engine, six gears. Suited to experienced manual riders." },
  { id: "b5", name: "Kawasaki Versys 650", cat: "big bike", cc: 649, trans: "6-speed manual", fuel: "Gasoline", rate: 3500, desc: "A mid-size tourer built for long distance. Upright seat, wind protection, real range.", more: "Requires a motorcycle license with the proper restriction code and a higher deposit." },
  { id: "b6", name: "BMW R 1250 GS", cat: "big bike", cc: 1254, trans: "6-speed manual", fuel: "Gasoline", rate: 6500, desc: "The adventure tourer for multi-day trips with a passenger and luggage.", more: "Includes hard panniers. By reservation only, with a riding experience check at pickup." },
];
const peso = (n: number) => "PHP " + n.toLocaleString("en-PH");
const NAV = [["Home", "#mr-home"], ["Our Motorcycles", "#mr-fleet"], ["Rates & Requirements", "#mr-rates"], ["How It Works", "#mr-how"], ["About Us", "#mr-about"], ["Contact", "#mr-contact"]];
const RATES = [["Scooter", 500, 3150, 12000], ["Underbone", 650, 4000, 15000], ["Big bike", 3500, 21500, 78000]] as const;
const INCL = ["Helmet for rider (DOT approved)", "Basic roadside assistance, Metro Manila and nearby", "150 km per day, then PHP 5 per extra km", "Phone holder and charging cable", "Rain poncho on request", "Full tank at pickup"];
const ADDS: [string, string][] = [["Extra helmet", "PHP 100 / day"], ["Delivery within Las Piñas", "PHP 300"], ["Top box (30L)", "PHP 150 / day"], ["Passenger raincoat", "PHP 50 / day"]];
const REQS: [string, string][] = [
  ["Valid driver's license", "Philippine license or foreign license with an International Driving Permit. Minimum age 21 (big bikes 25). Must be held 1 year or more."],
  ["Government ID", "A second valid ID with photo. We copy it and return it when the bike comes back."],
  ["Passport for foreign guests", "Bring your passport and proof of your local stay (hotel booking or address)."],
  ["Security deposit", "PHP 3,000 scooter or underbone, PHP 20,000 big bike. Refunded in full on return after inspection, same day."],
  ["Payment methods", "Cash, GCash, Maya or bank transfer. Rental fee is paid at pickup."],
  ["Return condition", "Same fuel level, no new damage, helmet and keys returned. Cleaning is on us. Scratches are assessed at return."],
];
const WHY: [string, string][] = [["Affordable, written rates", "Daily, weekly and monthly prices are posted. The price you are quoted is the price you pay."], ["Bikes we maintain ourselves", "Every motorcycle goes through our own service checklist before each rental."], ["A simple process", "Send an inquiry, confirm with us, pick up. No app and no account."], ["Flexible rental periods", "From one day to one month, with easy extensions if you message us ahead."], ["Someone who answers", "Call or message us during riding hours. We pick up."]];
const STEPS: [string, string][] = [["Choose your motorcycle", "Browse the fleet and pick a bike that fits your route and riding experience."], ["Send us an inquiry", "Tell us the bike, your dates and your questions using the contact form."], ["Confirm details with the shop", "We reply with the rate, deposit and documents to bring."], ["Pick up your motorcycle", "Show your papers, check the bike with us, take the keys and ride."]];
const STATS: [number, string, string][] = [[24, "Bikes in the fleet", ""], [1800, "Happy renters", "+"], [6, "Years operating", ""], [4.9, "Average rating", ""]];
interface Review { name: string; bike: string; len: string; text: string; img: { label: string; url: string }; big?: boolean }
const REVIEWS: Review[] = [
  { name: "Marco Villanueva", bike: "Yamaha NMAX 155", len: "5 days", text: "Bike was clean, tank was full and the deposit came back before I left the shop. They also gave me a route to Tagaytay that skipped the worst traffic.", img: SITE_IMAGES.testimonial1, big: true },
  { name: "Hannah Becker", bike: "Honda Click 125", len: "2 weeks", text: "First time on a scooter abroad. They walked me around the bike and answered every message.", img: SITE_IMAGES.testimonial2 },
  { name: "Jun Dela Cruz", bike: "Kawasaki Versys 650", len: "3 days", text: "Well maintained and fairly priced. Brakes and tires were in great shape.", img: SITE_IMAGES.testimonial3 },
];
const FAQS: [string, string][] = [
  ["Can tourists rent a motorcycle?", "Yes. Bring your passport and a valid license. Foreign licenses need an International Driving Permit."],
  ["What happens if the bike breaks down?", "Call us right away. Within our service area we send help or swap the bike. Repairs from normal wear are on us. Damage from misuse is the renter's responsibility."],
  ["Can I take the bike on a ferry?", "Yes, with prior notice. Tell us your route so we can note it. Rides to islands without a service point may need an extra deposit."],
  ["What if I return late?", "A grace period of 1 hour applies. After that, each extra hour is charged at 15% of the daily rate, up to a full day."],
  ["Is there a mileage limit?", "150 km per day. Weekly and monthly rentals pool the allowance. Extra kilometers are PHP 5 each."],
  ["How do I get my deposit back?", "We inspect the bike at return. If there is no new damage and fuel matches, the deposit is returned the same day by cash or GCash."],
  ["What are your pickup and return hours?", "Daily, 8 AM to 7 PM. Early or late returns can be arranged by message."],
];

// ===== HOOKS =====
function useInView<T extends HTMLElement>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}
function useScrollY(): number {
  const [y, setY] = useState(0);
  useEffect(() => {
    const on = () => setY(window.scrollY);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return y;
}
const go = (hash: string) => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
function nav(e: MouseEvent, hash: string, after?: () => void) { e.preventDefault(); go(hash); after?.(); }

// ===== ICONS (24px grid, 1.75 stroke) =====
const I = ({ children }: { children: ReactNode }) => <svg className="mr-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{children}</svg>;
const Helmet = () => <I><path d="M3 15a9 9 0 0 1 18 0v3H9l-3-3z" /><path d="M12 6v5h9" /></I>;
const Key = () => <I><circle cx="8" cy="12" r="4" /><path d="M12 12h9M18 12v4M15 12v3" /></I>;
const Fuel = () => <I><path d="M4 21V4h10v17M3 21h12M14 9h3l2 2v7a1.5 1.5 0 0 0 3 0v-8l-3-3M6 8h6" /></I>;
const License = () => <I><rect x="2.5" y="5" width="19" height="14" /><circle cx="8.5" cy="11" r="2" /><path d="M13 10h5M13 14h5M5.5 16c.5-2 5-2 6 0" /></I>;
const Cal = () => <I><rect x="3.5" y="5" width="17" height="15" /><path d="M3.5 10h17M8 3v4M16 3v4" /></I>;
const Pin = () => <I><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z" /><circle cx="12" cy="10" r="2.500" /></I>;
const Wrench = () => <I><path d="M14.500 6.500a4 4 0 0 0 5 5L11 20a2.500 2.500 0 0 1-3.500-3.500L16 8M14.500 6.500l3 3" /></I>;
const Shield = () => <I><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></I>;
const Phone = () => <I><path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></I>;
const Mail = () => <I><rect x="3" y="5" width="18" height="14" /><path d="M3 6l9 7 9-7" /></I>;
const Clock = () => <I><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.500 2" /></I>;
const Check = () => <I><path d="M4 12.500l5 5L20 6.500" /></I>;
const Plus = () => <I><path d="M12 4v16M4 12h16" /></I>;
const Fb = () => <I><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></I>;
const Ig = () => <I><rect x="3.500" y="3.500" width="17" height="17" rx="4" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></I>;
const Star = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.300 4.700L18.300 22 12 18l-6.300 4 1.600-7.700L2 9.600 9 9z" /></svg>;

// ===== HELPERS =====
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const st: CSSProperties = { transitionDelay: `${delay}ms` };
  return <div ref={ref} style={st} className={`mr-rv ${seen ? "in" : ""} ${className}`}>{children}</div>;
}
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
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
  const shown = Number.isInteger(to) ? Math.round(v).toLocaleString("en-PH") : v.toFixed(1);
  return <strong ref={ref}>{shown}{suffix}</strong>;
}
function SectionHeader({ n, title, intro }: { n: string; title: string; intro: string }) {
  return (
    <Reveal className="mr-head">
      <div className="mr-eyebrow"><i />{n}</div>
      <h2 className="mr-d mr-h2">{title}</h2>
      <p className="mr-intro">{intro}</p>
    </Reveal>
  );
}

// ===== LOADER =====
function Loader({ onGone }: { onGone: () => void }) {
  const [min, setMin] = useState(false);
  const [img, setImg] = useState(false);
  const [win, setWin] = useState(false);
  const [max, setMax] = useState(false);
  const [out, setOut] = useState(false);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const a = setTimeout(() => setMin(true), 1200);
    const b = setTimeout(() => setMax(true), 3000);
    const onLoad = () => setWin(true);
    if (document.readyState === "complete") setWin(true); else window.addEventListener("load", onLoad);
    return () => { document.body.style.overflow = prev; clearTimeout(a); clearTimeout(b); window.removeEventListener("load", onLoad); };
  }, []);
  const ready = (min && img && win) || max;
  useEffect(() => {
    if (!ready) return;
    setOut(true);
    const t = setTimeout(onGone, 420);
    return () => clearTimeout(t);
  }, [ready, onGone]);
  return (
    <div className={`mr-load mr-dark ${out ? "out" : ""}`} role="status" aria-live="polite">
      <span className="mr-sr">Loading MB Moto Lab</span>
      <div className="mr-plate"><img src={LOGO.url} width={220} height={120} alt="MB Moto Lab logo" loading="eager" fetchPriority="high" onLoad={() => setImg(true)} onError={() => setImg(true)} /></div>
      <div className="mr-bar" aria-hidden="true"><i /></div>
      <p aria-hidden="true">Preparing your ride</p>
    </div>
  );
}

// ===== NAVBAR =====
function Navbar() {
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  return (
    <header className={`mr-nav ${y > 40 ? "sm" : ""}`}>
      <div className="mr-wrap">
        <a href="#mr-home" onClick={(e) => nav(e, "#mr-home")} aria-label="MB Moto Lab home"><img className="mr-logo" src={LOGO.url} width={96} height={64} alt="MB Moto Lab logo" decoding="async" /></a>
        <nav aria-label="Primary" className="mr-links">
          {NAV.slice(1).map(([l, h]) => <a key={h} href={h} onClick={(e) => nav(e, h)}>{l}</a>)}
        </nav>
        <a className="mr-btn mr-cta" href="#mr-contact" onClick={(e) => nav(e, "#mr-contact")}>Contact Us</a>
        <button className="mr-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><span /><span /><span /></button>
      </div>
      {open && <div className="mr-scrim" onClick={() => setOpen(false)} />}
      <div className={`mr-drawer ${open ? "open" : ""}`} role="dialog" aria-label="Menu" aria-hidden={!open}>
        <button className="mr-x" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>&times;</button>
        {NAV.map(([l, h]) => <a key={h} className="mr-d" href={h} tabIndex={open ? 0 : -1} onClick={(e) => nav(e, h, () => setOpen(false))}>{l}</a>)}
      </div>
    </header>
  );
}

// ===== HERO =====
function Hero() {
  const y = useScrollY();
  return (
    <section id="mr-home" className="mr-hero">
      <div className="mr-wrap">
        <div className="mr-hero-grid">
          <div>
            <div className="mr-eyebrow"><i />Motorcycle rental, Las Piñas</div>
            <h1 id="mr-h1" className="mr-d">Rent the<span>ride.</span></h1>
            <p className="lead">Pick a bike, send us an inquiry, collect the keys. Daily, weekly and monthly motorcycle rentals with a helmet included and rates posted upfront.</p>
            <div className="mr-row">
              <a className="mr-btn" href="#mr-fleet" onClick={(e) => nav(e, "#mr-fleet")}>View Our Motorcycles</a>
              <a className="mr-btn alt" href="#mr-rates" onClick={(e) => nav(e, "#mr-rates")}>Rates &amp; Requirements</a>
            </div>
          </div>
          <div className="mr-hero-img">
            <div className="mr-photo"><img src={SITE_IMAGES.hero.url} alt="Rider on a rented motorcycle on an open road at sunset" width={1600} height={1200} loading="eager" fetchPriority="high" decoding="async" style={{ transform: `translateY(${Math.min(y, 600) * 0.06}px) scale(1.1)` }} /></div>
          </div>
        </div>
        <ul className="mr-facts">
          <li><Helmet />Helmet included</li><li><Shield />No hidden fees</li><li><Clock />Pickup from 8 AM</li><li><Key />Daily rates from PHP 500</li>
        </ul>
      </div>
    </section>
  );
}

// ===== FLEET =====
function Fleet() {
  const [f, setF] = useState<"all" | Cat>("all");
  const [open, setOpen] = useState<string | null>(null);
  const list = BIKES.filter((b) => f === "all" || b.cat === f);
  return (
    <section id="mr-fleet" className="mr-sec mr-mist">
      <div className="mr-wrap">
        <SectionHeader n="01 / Fleet" title="Our motorcycles" intro="Six bikes from the shop floor. Rates are per day, helmet included. Ask us about weekly and monthly deals." />
        <div className="mr-filters" role="group" aria-label="Filter by category">
          {(["all", "scooter", "underbone", "big bike"] as const).map((c) => <button key={c} className="mr-chip" aria-pressed={f === c} onClick={() => setF(c)}>{c}</button>)}
        </div>
        <div className="mr-fleet">
          {list.map((b, i) => (
            <Reveal key={b.id} delay={i * 60}>
              <article className="mr-card">
                <div className="mr-cut">
                  <span className="mr-tag">{peso(b.rate)} / day</span>
                  <img src={MOTORCYCLE_IMAGES[b.id].url} alt={`${b.name} ${b.cat} available for rent`} width={600} height={450} loading="lazy" decoding="async" />
                </div>
                <div className="mr-cb">
                  <span className="mr-cat">{b.cat}</span>
                  <h3 className="mr-d">{b.name}</h3>
                  <ul className="mr-spec"><li>{b.cc} cc</li><li>{b.trans}</li><li><span className="mr-sr">Fuel: </span>{b.fuel}</li></ul>
                  <p>{b.desc}</p>
                  {open === b.id && <p className="mr-more">{b.more}</p>}
                  <div className="mr-acts">
                    <button className="mr-link" aria-expanded={open === b.id} onClick={() => setOpen(open === b.id ? null : b.id)}>{open === b.id ? "Hide Details" : "View Details"}</button>
                    <a className="mr-btn" href="#mr-contact" onClick={(e) => nav(e, "#mr-contact")}>Ask About This Bike</a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== RATES =====
function Rates() {
  return (
    <section id="mr-rates" className="mr-sec mr-dark">
      <div className="mr-wrap">
        <SectionHeader n="02 / Rates" title="Rate card" intro="Posted prices in pesos. Weekly saves you about 10%, monthly about 20%." />
        <div className="mr-rate">
          <Reveal>
            <div className="mr-receipt">
              <h3 className="mr-d">Rental receipt / Rates</h3>
              <table className="mr-rt">
                <thead><tr><th scope="col">Category</th><th scope="col">Day</th><th scope="col">Week</th><th scope="col">Month</th></tr></thead>
                <tbody>{RATES.map(([c, d, w, m]) => <tr key={c}><td>{c}</td><td>{d.toLocaleString()}</td><td>{w.toLocaleString()}</td><td>{m.toLocaleString()}</td></tr>)}</tbody>
              </table>
              <p className="mr-sub">Add-ons</p>
              <ul className="mr-add">{ADDS.map(([a, p]) => <li key={a}><span>{a}</span><strong>{p}</strong></li>)}</ul>
              <p className="mr-policy"><strong>Fuel:</strong> return with the same level you received. Missing fuel is charged at pump price plus PHP 100. <strong>Late return:</strong> 1 hour grace, then 15% of the daily rate per hour.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="mr-sub">What&apos;s included</p>
            <ul className="mr-incl">{INCL.map((t) => <li key={t}><Check /><span>{t}</span></li>)}</ul>
            <p className="mr-sub">Questions on rates?</p>
            <a className="mr-btn" href="#mr-contact" onClick={(e) => nav(e, "#mr-contact")}>Send an Inquiry</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS =====
function Requirements() {
  return (
    <section className="mr-sec">
      <div className="mr-wrap">
        <SectionHeader n="03 / Requirements" title="Bring this to pickup" intro="Check the list before you come in. Anything missing, message us first." />
        <Reveal>
          <ol className="mr-ticket" style={{ listStyle: "none" }}>
            {REQS.map(([t, d], i) => (
              <li className="mr-req" key={t}>
                <span className="mr-d mr-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

// ===== WHY =====
function Why() {
  const icons = [<Key key="k" />, <Wrench key="w" />, <License key="l" />, <Cal key="c" />, <Phone key="p" />];
  return (
    <section className="mr-sec mr-mist">
      <div className="mr-wrap mr-why">
        <Reveal><div className="mr-photo"><img src={SITE_IMAGES.whyUs.url} alt="Rider getting ready to leave on a rented motorcycle" width={800} height={1000} loading="lazy" decoding="async" /></div></Reveal>
        <div>
          <SectionHeader n="04 / Why us" title="Why riders come back" intro="A small shop that treats its own bikes like its own." />
          <ul className="mr-wl">{WHY.map(([t, d], i) => <li key={t}><span>{icons[i]}</span><div><h3 className="mr-d">{t}</h3><p>{d}</p></div></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

// ===== HOW =====
function How() {
  const ref = useRef<HTMLOListElement | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const h = window.innerHeight;
      setP(Math.max(0, Math.min(1, (h * 0.8 - r.top) / (r.height + h * 0.2))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return (
    <section id="mr-how" className="mr-sec mr-dark">
      <div className="mr-wrap">
        <SectionHeader n="05 / Process" title="How it works" intro="Four steps from browsing to riding away." />
        <ol className="mr-steps" ref={ref} style={{ listStyle: "none", ["--p" as string]: p } as CSSProperties}>
          <div className="mr-track" aria-hidden="true"><i /></div>
          {STEPS.map(([t, d], i) => <li className="mr-step" key={t}><b aria-hidden="true">{i + 1}</b><h3 className="mr-d">{t}</h3><p>{d}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

// ===== ABOUT =====
function About() {
  return (
    <section id="mr-about" className="mr-sec">
      <div className="mr-wrap mr-about">
        <div>
          <SectionHeader n="06 / About" title="Riders who rent bikes" intro="MB Moto Lab started as a weekend garage fixing friends' motorcycles. Today it is a rental outfit run by riders who maintain their own fleet." />
          <Reveal>
            <p>We built the shop around one idea: a rental bike should feel like a friend&apos;s bike, ready, clean and honest. Our mission is to keep rental simple, with clear rates, working machines and a person on the phone. Every bike is serviced in our garage before it goes out.</p>
            <div className="mr-stats">{STATS.map(([n, l, s]) => <div className="mr-stat" key={l}><Counter to={n} suffix={s} /><span>{l}</span></div>)}</div>
          </Reveal>
        </div>
        <Reveal><div className="mr-photo"><img src={SITE_IMAGES.about.url} alt="Rider with a motorcycle outside the MB Moto Lab garage" width={1200} height={900} loading="lazy" decoding="async" /></div></Reveal>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  return (
    <section className="mr-sec mr-mist">
      <div className="mr-wrap">
        <SectionHeader n="07 / Reviews" title="Renters say" intro="Real rentals, from a day trip to a two-week stay." />
        <div className="mr-tst">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 80} className={`mr-q ${r.big ? "big" : ""}`}>
              <div className="mr-stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} />)}</div>
              <p>{r.text}</p>
              <div className="mr-who"><img src={r.img.url} width={48} height={48} alt={`Portrait of ${r.name}`} loading="lazy" decoding="async" /><div><strong>{r.name}</strong><span>{r.bike}, {r.len}</span></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FAQ =====
function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <section className="mr-sec">
      <div className="mr-wrap">
        <SectionHeader n="08 / FAQ" title="Before you ask" intro="The questions we hear most from first-time renters." />
        <div className="mr-faq">
          {FAQS.map(([q, a], i) => (
            <div key={q}>
              <h3><button className="mr-fq" id={`mr-q${i}`} aria-expanded={o === i} aria-controls={`mr-a${i}`} onClick={() => setO(o === i ? null : i)}>{q}<Plus /></button></h3>
              <div className={`mr-fa ${o === i ? "open" : ""}`} id={`mr-a${i}`} role="region" aria-labelledby={`mr-q${i}`}><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== MAP =====
interface LMap { remove(): void; setView(c: [number, number], z: number): LMap; scrollWheelZoom: { disable(): void; enable(): void } }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LTiles { addTo(m: LMap): void }
interface LLib { map(el: HTMLElement, o: object): LMap; tileLayer(u: string, o: object): LTiles; marker(c: [number, number], o: object): LMarker; divIcon(o: object): object }
const ADDRESS = "Alabang-Zapote Road, Almanza Uno, Las Piñas City, Metro Manila";

function ShopMap() {
  const el = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let map: LMap | null = null; let dead = false;
    const init = () => {
      const L = (window as unknown as { L?: LLib }).L;
      if (dead || !L || !el.current) return;
      const m = L.map(el.current, { scrollWheelZoom: false });
      m.setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(m);
      const icon = L.divIcon({ className: "mr-pin", iconSize: [36, 44], iconAnchor: [18, 44], popupAnchor: [0, -40], html: '<svg width="36" height="44" viewBox="0 0 36 44" xmlns="http://www.w3.org/2000/svg"><path d="M18 43S3 29 3 16a15 15 0 0 1 30 0c0 13-15 27-15 27z" fill="#000" stroke="#fff" stroke-width="2"/><circle cx="18" cy="16" r="6" fill="#fff"/></svg>' });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(m).bindPopup(`<strong>MB Moto Lab</strong><br/>${ADDRESS}`);
      map = m;
    };
    if (!document.querySelector('link[data-mr-leaflet]')) {
      const css = document.createElement("link");
      css.rel = "stylesheet"; css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"; css.setAttribute("data-mr-leaflet", "1");
      document.head.appendChild(css);
    }
    const w = window as unknown as { L?: unknown };
    let script = document.querySelector('script[data-mr-leaflet]') as HTMLScriptElement | null;
    if (w.L) init();
    else if (script) script.addEventListener("load", init);
    else {
      script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; script.async = true; script.setAttribute("data-mr-leaflet", "1");
      script.addEventListener("load", init);
      document.body.appendChild(script);
    }
    return () => { dead = true; script?.removeEventListener("load", init); map?.remove(); map = null; };
  }, []);
  return <div className="mr-map" ref={el} role="region" aria-label={`Map showing ${MAP_CONFIG.markerLabel}: ${ADDRESS}`} />;
}

// ===== CONTACT =====
function Contact() {
  return (
    <section id="mr-contact" className="mr-sec mr-dark">
      <div className="mr-wrap">
        <div className="mr-contact">
          <div>
            <SectionHeader n="09 / Contact" title="Ask us anything" intro="Tell us the bike and your dates. We reply with the rate and what to bring." />
            <ul className="mr-info">
              <li><Pin /><span>{ADDRESS}</span></li>
              <li><Phone /><a href="tel:+639171234567">+63 917 123 4567</a></li>
              <li><Mail /><a href="mailto:hello@mbmotolab.ph">hello@mbmotolab.ph</a></li>
              <li><Clock /><span>Daily, 8 AM to 7 PM</span></li>
            </ul>
            <div className="mr-soc"><a href="https://facebook.com" aria-label="MB Moto Lab on Facebook"><Fb /></a><a href="https://instagram.com" aria-label="MB Moto Lab on Instagram"><Ig /></a></div>
            <div className="mr-photo" style={{ aspectRatio: "16/9", marginTop: "var(--s5)" }}><img src={SITE_IMAGES.contact.url} alt="Helmeted rider with a motorcycle near the pickup point" width={1200} height={675} loading="lazy" decoding="async" /></div>
          </div>
          <form className="mr-form" aria-label="Inquiry form" onSubmit={(e) => e.preventDefault()}>
            <label>Full name<input name="name" type="text" placeholder="Juan Dela Cruz" autoComplete="name" /></label>
            <label>Email<input name="email" type="email" placeholder="you@email.com" autoComplete="email" /></label>
            <label>Phone number<input name="phone" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></label>
            <label>Motorcycle of interest<select name="bike" defaultValue="">
              <option value="" disabled>Choose a motorcycle</option>
              {BIKES.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
            </select></label>
            <label>Rental period<input name="period" type="text" placeholder="3 days, starting Dec 12" /></label>
            <label>Message<textarea name="message" placeholder="Questions about rates, route or documents" /></label>
            <button type="button" className="mr-btn">Send Inquiry</button>
          </form>
        </div>
        <ShopMap />
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="mr-foot">
      <div className="mr-wrap">
        <div className="mr-foot-grid">
          <div><div className="mr-plate"><img src={LOGO.url} width={120} height={64} alt="MB Moto Lab logo" loading="lazy" decoding="async" /></div><p style={{ marginTop: "var(--s3)", color: "var(--grey)", maxWidth: "36ch", fontSize: "var(--t2)" }}>Motorcycle rentals in Las Piñas. Posted rates, maintained bikes, helmet included.</p></div>
          <nav aria-label="Footer"><h4>Navigate</h4><ul>{NAV.map(([l, h]) => <li key={h}><a href={h} onClick={(e) => nav(e, h)}>{l}</a></li>)}</ul></nav>
          <div><h4>Contact</h4><ul><li><a href="tel:+639171234567">+63 917 123 4567</a></li><li><a href="mailto:hello@mbmotolab.ph">hello@mbmotolab.ph</a></li><li><span style={{ fontSize: "var(--t2)" }}>Daily, 8 AM to 7 PM</span></li></ul>
            <div className="mr-soc"><a href="https://facebook.com" aria-label="Facebook"><Fb /></a><a href="https://instagram.com" aria-label="Instagram"><Ig /></a></div></div>
        </div>
        <p className="mr-copy">&copy; 2026 MB Moto Lab. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let link = document.querySelector('link[rel="icon"][data-mr]') as HTMLLinkElement | null;
    if (!link) { link = document.createElement("link"); link.rel = "icon"; link.setAttribute("data-mr", "1"); document.head.appendChild(link); }
    link.href = LOGO.url;
  }, []);
  return (
    <div className={`mr-root ${display.variable} ${body.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {loading && <Loader onGone={() => setLoading(false)} />}
      <Navbar />
      <main>
        <Hero /><Fleet /><Rates /><Requirements /><Why /><How /><About /><Testimonials /><Faq /><Contact />
      </main>
      <Footer />
    </div>
  );
}