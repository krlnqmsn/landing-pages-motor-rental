"use client";
/* eslint-disable @next/next/no-img-element */
/*
BRAND BRIEF - Moonstrider Garage
Mark: angular M+S monogram in one continuous stroke, wide geometric wordmark, ~32deg diagonal cuts.
Colors (sampled from logo): Surface #000000 | Action + highlight #FFFFFF | Raised surface #0E0E0E |
Muted text #A6A6A6 | Border #2B2B2B. No other hues.
Personality: rugged, precise, nocturnal. Fonts: Archivo (expanded, display) + Inter (body).
Avoid: color accents, gradients, pill shapes, soft glows, rounded cards.
*/
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Archivo, Inter } from "next/font/google";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--mr-f-display", fallback: ["Arial Black", "Impact", "sans-serif"] });
const body = Inter({ subsets: ["latin"], variable: "--mr-f-body", fallback: ["system-ui", "Arial", "sans-serif"] });

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// An empty url shows a striped placeholder. Paste direct
// images.unsplash.com / images.pexels.com image links.
// ============================================================
// ===== LOGO =====
const LOGO = { label: "Brand logo (navbar, footer, loader, favicon)", url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/686987916_122242867994266807_3574797655575365399_n.jpg?stp=dst-jpg_tt6&cstp=mx1254x1254&ctp=s1254x1254&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeH0CrzSyWvfMf46zrd4WgAahEdQ-B4iNOKER1D4HiI04jPGAad0pkevK_4_iiTmoQQthcJUYmgM_mxL8uWs1eCx&_nc_ohc=JnFPnmDlI6QQ7kNvwGiJ4dM&_nc_oc=AdoJzlmrccfCVhRgUR6txi2gfewEYeYER9Qafb4FJXMBxY5FF7MTssDWxy0cxtr6iYw&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=zh3tC34i8g4COVPmnArx-w&_nc_ss=7b3a8&oh=00_AQW7VVo1nxv0XhCtC3prmkOu5rvuVMOD3Mv4iUf4yzAVpQ&oe=6B137E41" /* PLACEHOLDER: paste logo URL */ };
// ===== SITE IMAGES =====
const SITE_IMAGES = {
  hero: { label: "HERO - rental scooter parked and ready for pickup", url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/686987916_122242867994266807_3574797655575365399_n.jpg?stp=dst-jpg_tt6&cstp=mx1254x1254&ctp=s1254x1254&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeH0CrzSyWvfMf46zrd4WgAahEdQ-B4iNOKER1D4HiI04jPGAad0pkevK_4_iiTmoQQthcJUYmgM_mxL8uWs1eCx&_nc_ohc=JnFPnmDlI6QQ7kNvwGiJ4dM&_nc_oc=AdoJzlmrccfCVhRgUR6txi2gfewEYeYER9Qafb4FJXMBxY5FF7MTssDWxy0cxtr6iYw&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=zh3tC34i8g4COVPmnArx-w&_nc_ss=7b3a8&oh=00_AQW7VVo1nxv0XhCtC3prmkOu5rvuVMOD3Mv4iUf4yzAVpQ&oe=6B137E41" },
  about: { label: "ABOUT US - shop/garage photo", url: "https://i.pinimg.com/736x/6a/e5/3f/6ae53f6b32241ef8ad478849898bfa71.jpg" },
  whyUs: { label: "WHY CHOOSE US - side image", url: "https://i.pinimg.com/736x/a5/f0/3a/a5f03a7cf32d8caa32dddc8d56bdc649.jpg" },
  contact: { label: "CONTACT - pickup location/shop front photo", url: "https://i.pinimg.com/736x/7c/ac/d2/7cacd2ad25f6e99aaf968611206980a9.jpg" },
  testimonial1: { label: "TESTIMONIAL 1 - customer: Mika R.", url: "https://i.pinimg.com/736x/bb/bf/11/bbbf11f5f0e462b76febf4d2e530e05c.jpg" },
  testimonial2: { label: "TESTIMONIAL 2 - customer: Daniel K.", url: "https://i.pinimg.com/736x/d1/c9/f6/d1c9f615e0db7518afe76607e1f8b7eb.jpg" },
  testimonial3: { label: "TESTIMONIAL 3 - customer: Aira S.", url: "https://i.pinimg.com/736x/09/a0/75/09a075952b25e92d740017e2adba7c01.jpg" },
};
// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, { label: string; url: string }> = {
  click: { label: "MOTORCYCLE - Honda Click 160 (scooter)", url: "https://i.pinimg.com/736x/d9/ef/2c/d9ef2cd873ed9bb8bcffdc09a430126f.jpg" },
  click2: { label: "MOTORCYCLE - Honda Click 160 (scooter)", url: "https://i.pinimg.com/736x/d9/ef/2c/d9ef2cd873ed9bb8bcffdc09a430126f.jpg" },
  adv: { label: "MOTORCYCLE - Honda ADV 160 (scooter)", url: "https://i.pinimg.com/736x/fc/5f/b2/fc5fb23fd5feccfa7c9e6e13a39a5b03.jpg" },
  sniper: { label: "MOTORCYCLE - Yamaha Sniper 155 (underbone)", url: "https://i.pinimg.com/736x/a7/9e/3f/a79e3f1669296d66a6d0a43c25ac94e6.jpg" },
  xrm: { label: "MOTORCYCLE - Honda XRM 125 (underbone)", url: "https://i.pinimg.com/1200x/55/4c/3c/554c3ca8a50027a314f42c675a76a800.jpg" },
  himalayan: { label: "MOTORCYCLE - Royal Enfield Himalayan 411 (big bike)", url: "https://i.pinimg.com/1200x/bd/ce/ee/bdceee223f34855dbdf198786fbbe42f.jpg" },
};
// ===== MAP =====
const MAP_CONFIG = { label: "Pickup location on the map (mock coordinates in the Philippines)", lat: 14.4445, lng: 120.9939, zoom: 15, markerLabel: "Pickup shop" };

// ===== TOKENS / CSS =====
const CSS = `
.mr-root{--action:#FFFFFF;--action-text:#000000;--surface:#000000;--surface-2:#0E0E0E;--highlight:#FFFFFF;--text:#FFFFFF;--muted:#A6A6A6;--border:#2B2B2B;
--s1:4px;--s2:8px;--s3:16px;--s4:24px;--s5:32px;--s6:48px;--s7:64px;--s8:96px;
--t12:.75rem;--t14:.875rem;--t16:1rem;--t20:1.25rem;--t28:1.75rem;--t40:2.5rem;--t64:4rem;--t96:6rem;
--container:1200px;--gutter:var(--s4);--cut:14px;--r:2px;--ease:cubic-bezier(.2,.7,.2,1);--dur:250ms;--shadow:0 8px 24px rgba(0,0,0,.6);
background:var(--surface);color:var(--text);color-scheme:dark;font:var(--t16)/1.6 var(--mr-f-body),system-ui,sans-serif;position:relative}
.mr-root *{box-sizing:border-box;margin:0}.mr-root img{max-width:100%;display:block}.mr-logo{filter:grayscale(1) contrast(1.05)}.mr-root a{color:inherit}
.mr-root h1,.mr-root h2,.mr-root h3{font-family:var(--mr-f-display),Impact,sans-serif;font-stretch:125%;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;line-height:1}
.mr-root h1{font-size:clamp(var(--t40),9vw,var(--t96))}.mr-root h2{font-size:clamp(var(--t28),5vw,var(--t64))}.mr-root h3{font-size:var(--t20)}
.mr-root :focus-visible{outline:2px solid var(--highlight);outline-offset:3px}
.mr-wrap{max-width:var(--container);margin:0 auto;padding:0 var(--gutter)}
.mr-sec{padding:var(--s8) 0;border-top:1px solid var(--border)}
.mr-head{max-width:640px;margin-bottom:var(--s6)}.mr-head p{color:var(--muted);margin-top:var(--s3)}
.mr-eyebrow{display:block;font-size:var(--t12);letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:var(--s3)}
.mr-cut,.mr-btn{clip-path:polygon(var(--cut) 0,100% 0,100% calc(100% - var(--cut)),calc(100% - var(--cut)) 100%,0 100%,0 var(--cut))}
.mr-root .mr-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 var(--s5);font:700 var(--t14)/1 var(--mr-f-body),sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;border:0;cursor:pointer;background:var(--action);color:var(--action-text);transition:transform var(--dur) var(--ease),background var(--dur) var(--ease)}
.mr-btn:hover{transform:translateX(3px);background:#D6D6D6}.mr-btn.mr-sec{background:var(--border);color:var(--text)}.mr-btn.mr-sec:hover{background:#3A3A3A}
.mr-row{display:flex;gap:var(--s3);flex-wrap:wrap}
.mr-photo{position:relative;overflow:hidden;background:var(--surface-2);border-radius:var(--r);aspect-ratio:4/3}
.mr-photo img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.1) brightness(.85);transition:transform 400ms var(--ease)}
.mr-ph{display:grid;place-items:center;height:100%;color:var(--muted);font-size:var(--t12);letter-spacing:.14em;text-transform:uppercase;text-align:center;padding:var(--s3);background:repeating-linear-gradient(-32deg,var(--surface-2) 0 12px,#151515 12px 24px)}
.mr-rv{opacity:0;transform:translateY(var(--s4));transition:opacity 400ms var(--ease),transform 400ms var(--ease)}.mr-rv.mr-in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.mr-root *{transition-duration:1ms!important;animation-duration:1ms!important}.mr-rv{opacity:1;transform:none}}
.mr-load{position:fixed;inset:0;z-index:100;background:var(--surface);display:grid;place-items:center;transition:opacity 400ms var(--ease),visibility 400ms}.mr-load.mr-done{opacity:0;visibility:hidden}
.mr-load div{text-align:center}.mr-bar{width:160px;height:2px;background:var(--border);margin:var(--s4) auto 0;overflow:hidden}.mr-bar i{display:block;height:100%;background:var(--highlight);animation:mr-fill 1.2s var(--ease) forwards}
@keyframes mr-fill{from{width:0}to{width:100%}}
.mr-nav{position:sticky;top:0;z-index:50;background:rgba(0,0,0,.92);border-bottom:1px solid var(--border)}
.mr-nav .mr-wrap{display:flex;align-items:center;justify-content:space-between;height:88px;transition:height var(--dur) var(--ease)}.mr-nav.mr-small .mr-wrap{height:60px}
.mr-nav ul{display:none;list-style:none;padding:0;gap:var(--s4)}.mr-nav a.mr-l{text-decoration:none;font-size:var(--t14);color:var(--muted);padding:var(--s3) 0;display:inline-block}.mr-nav a.mr-l:hover{color:var(--text)}
.mr-cta{display:none}.mr-burger{display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:0;background:none;border:1px solid var(--border);color:var(--text);width:48px;height:48px;cursor:pointer}
.mr-drawer{position:fixed;inset:0 0 0 30%;background:var(--surface-2);padding:var(--s8) var(--s4);display:flex;flex-direction:column;gap:var(--s2);transform:translateX(100%);visibility:hidden;transition:transform var(--dur) var(--ease);z-index:60}.mr-drawer.mr-open{transform:none;visibility:visible}
.mr-drawer a{font:700 var(--t20) var(--mr-f-display),sans-serif;text-decoration:none;padding:var(--s3) 0;border-bottom:1px solid var(--border)}
@media(min-width:960px){.mr-nav ul{display:flex}.mr-cta{display:inline-flex}.mr-burger,.mr-drawer{display:none}}
@media(max-width:959px){.mr-root .mr-cta{display:none}}
.mr-hero{position:relative;overflow:hidden;padding:var(--s4) 0 var(--s7)}
.mr-hero .mr-wrap{position:relative;z-index:1}.mr-hero h1{max-width:760px}.mr-hero h1 span{display:block;color:transparent;-webkit-text-stroke:2px #FFFFFF}
.mr-hero p.mr-lead{max-width:520px;color:var(--muted);margin:var(--s4) 0 var(--s5);font-size:var(--t20)}
.mr-hero-mark{position:absolute;top:50%;right:-10%;width:min(62vw,760px);max-width:none;height:auto;opacity:1;pointer-events:none;user-select:none;transform:translateY(-50%);filter:grayscale(1) contrast(1.2);z-index:-1}
@media(max-width:959px){.mr-root .mr-hero-mark{display:none}}
.mr-facts{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--s3);margin-top:var(--s5);list-style:none;padding:0;font-size:var(--t14);color:var(--muted)}@media(min-width:768px){.mr-facts{grid-template-columns:repeat(4,1fr)}}
.mr-filters{display:flex;gap:var(--s2);margin-bottom:var(--s5);flex-wrap:wrap}.mr-chip{min-height:44px;padding:0 var(--s4);background:none;color:var(--text);border:1px solid var(--border);cursor:pointer;font-size:var(--t14);text-transform:uppercase;letter-spacing:.08em}.mr-chip[aria-pressed=true]{background:var(--action);color:var(--action-text)}
.mr-strip{display:grid;gap:var(--s4);grid-template-columns:1fr;align-items:stretch}@media(min-width:768px){.mr-strip{grid-template-columns:repeat(2,1fr)}}@media(min-width:1100px){.mr-strip{grid-template-columns:repeat(3,1fr)}}
.mr-card{display:flex;flex-direction:column;height:100%;background:var(--surface-2);padding:var(--s3);transition:opacity 400ms var(--ease),transform var(--dur) var(--ease)}.mr-card:hover{transform:translateY(-4px)}.mr-card:hover .mr-photo img{transform:scale(1.05)}.mr-card .mr-row{margin-top:auto;padding-top:var(--s3)}
.mr-top{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--s3);margin:var(--s3) 0 var(--s2)}
.mr-tag{background:var(--action);color:var(--action-text);padding:var(--s1) var(--s3);font-weight:700;font-size:var(--t14);white-space:nowrap}
.mr-spec{color:var(--muted);font-size:var(--t14);margin-bottom:var(--s2)}.mr-detail{border-top:1px dashed var(--border);margin-top:var(--s3);padding-top:var(--s3);font-size:var(--t14);color:var(--muted)}
.mr-two{display:grid;gap:var(--s6)}@media(min-width:960px){.mr-two{grid-template-columns:1fr 1fr;align-items:start}}
.mr-receipt{background:#000;color:#FFFFFF;padding:var(--s6) var(--s5);font-family:ui-monospace,Menlo,monospace;font-size:var(--t14)}
.mr-receipt h3{margin-bottom:var(--s4)}.mr-receipt h4{margin:var(--s5) 0 var(--s2);text-transform:uppercase;font-size:var(--t14)}.mr-receipt table{width:100%;border-collapse:collapse}.mr-receipt th,.mr-receipt td{text-align:left;padding:var(--s2) var(--s2) var(--s2) 0;border-bottom:1px dashed var(--muted)}.mr-receipt ul{padding-left:var(--s4)}
.mr-ticket{list-style:none;padding:0;counter-reset:n;border:1px dashed #FFFFFF}.mr-ticket li{counter-increment:n;padding:var(--s4);border-bottom:1px dashed var(--border);display:flex;gap:var(--s4)}.mr-ticket li:last-child{border:0}.mr-ticket li:before{content:counter(n,decimal-leading-zero);font:800 var(--t28) var(--mr-f-display),sans-serif;color:#FFFFFF}
#mr-why .mr-head{max-width:none;margin-bottom:var(--s5)}#mr-why .mr-head h2{font-size:clamp(var(--t28),4vw,var(--t40))}@media(min-width:600px){#mr-why .mr-head h2{white-space:nowrap}}
.mr-why{display:grid;gap:var(--s5)}@media(min-width:960px){.mr-why{grid-template-columns:1fr 1.2fr}}.mr-why dl{display:grid;gap:var(--s4)}.mr-why dt{font:800 var(--t28) var(--mr-f-display),sans-serif;text-transform:uppercase;font-stretch:125%}.mr-why dd{color:var(--muted);max-width:480px}.mr-why dl>div{border-left:2px solid var(--highlight);padding-left:var(--s4)}
.mr-steps{position:relative;display:grid;gap:var(--s6);padding-left:var(--s6);list-style:none}.mr-line{position:absolute;left:6px;top:0;width:2px;height:100%;background:var(--border)}.mr-line i{display:block;width:100%;background:var(--highlight);height:calc(var(--p,0)*100%)}
.mr-step{position:relative}.mr-step:before{content:"";position:absolute;left:calc(var(--s6)*-1);top:6px;width:14px;height:14px;background:var(--highlight);clip-path:polygon(0 0,100% 0,100% 60%,60% 100%,0 100%)}.mr-step p{color:var(--muted);margin-top:var(--s2);max-width:480px}
.mr-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--s5);margin-top:var(--s6)}@media(min-width:768px){.mr-stats{grid-template-columns:repeat(4,1fr)}}.mr-stats b{display:block;font:800 var(--t40) var(--mr-f-display),sans-serif}.mr-stats span{color:var(--muted);font-size:var(--t14)}
.mr-quotes{display:grid;gap:var(--s4)}@media(min-width:768px){.mr-quotes{grid-template-columns:2fr 1fr 1fr}.mr-quotes>:first-child{grid-row:span 2}}.mr-quote{background:var(--surface-2);padding:var(--s4)}.mr-quote .mr-photo{width:64px;aspect-ratio:1;margin-bottom:var(--s3)}.mr-stars{display:flex;gap:2px;margin-bottom:var(--s2)}.mr-quote small{color:var(--muted);display:block;margin-top:var(--s3)}
.mr-faq details{border-bottom:1px solid var(--border);max-width:760px}.mr-faq summary{cursor:pointer;min-height:56px;display:flex;align-items:center;font-weight:600;list-style:none}.mr-faq summary::after{content:"+";margin-left:auto;font-size:var(--t28)}.mr-faq details[open] summary::after{content:"\\2013"}.mr-faq details p{color:var(--muted);padding-bottom:var(--s4)}
.mr-root form{display:grid;gap:var(--s3)}.mr-root label{font-size:var(--t14);color:var(--text);display:grid;gap:var(--s2)}
.mr-root input,.mr-root select,.mr-root textarea{min-height:48px;background:var(--surface-2);border:1px solid var(--border);color:var(--text);padding:var(--s2) var(--s3);font:inherit;border-radius:var(--r)}
.mr-map{height:320px;border:1px solid var(--border);border-radius:var(--r);box-shadow:var(--shadow);margin:var(--s5) 0 0;overflow:hidden}.mr-map .leaflet-tile{filter:grayscale(1) contrast(1.1)}.mr-map .leaflet-control-attribution{background:var(--surface-2);color:var(--muted)}.mr-map .leaflet-control-attribution a{color:var(--text)}.mr-map .leaflet-popup-content-wrapper,.mr-map .leaflet-popup-tip{background:var(--surface-2);color:var(--text)}
.mr-info{list-style:none;padding:0;display:grid;gap:var(--s3)}.mr-info li{display:flex;gap:var(--s3);align-items:flex-start}
.mr-foot{border-top:1px solid var(--border);padding:var(--s7) 0 var(--s5);font-size:var(--t14);color:var(--muted)}.mr-foot .mr-wrap{display:grid;gap:var(--s5)}@media(min-width:768px){.mr-foot .mr-wrap{grid-template-columns:1.2fr 1fr 1fr}}.mr-foot a{display:flex;align-items:center;gap:var(--s2);padding:var(--s2) 0;text-decoration:none;min-height:44px}.mr-foot a:hover{color:var(--text)}
`;

// ===== DATA =====
interface Bike { id: string; name: string; cat: "scooter" | "underbone" | "big bike"; cc: number; trans: string; fuel: string; rate: number; desc: string }
const BIKES: Bike[] = [
  { id: "click", name: "Honda Click 160", cat: "scooter", cc: 160, trans: "Automatic", fuel: "Gasoline", rate: 700, desc: "Easy first rental for city streets and short island hops. Under-seat storage fits a helmet and a small bag." },
  { id: "adv", name: "Honda ADV 160", cat: "scooter", cc: 160, trans: "Automatic", fuel: "Gasoline", rate: 1100, desc: "Taller stance and longer suspension travel for rougher roads, with room for a passenger." },
  { id: "sniper", name: "Yamaha Sniper 155", cat: "underbone", cc: 155, trans: "6-speed manual", fuel: "Gasoline", rate: 900, desc: "Light, quick and easy on fuel. Manual clutch, so you should already be comfortable with gears." },
  { id: "xrm", name: "Honda XRM 125", cat: "underbone", cc: 125, trans: "4-speed manual", fuel: "Gasoline", rate: 600, desc: "Our cheapest daily ride. Simple, durable and good for commuters on a long stay." },
  { id: "himalayan", name: "Royal Enfield Himalayan 411", cat: "big bike", cc: 411, trans: "5-speed manual", fuel: "Gasoline", rate: 3200, desc: "For long road trips with luggage. Needs the motorcycle license code and riding experience." },
{ id: "click2", name: "Honda Click 160", cat: "scooter", cc: 160, trans: "Automatic", fuel: "Gasoline", rate: 700, desc: "Easy first rental for city streets and short island hops. Under-seat storage fits a helmet and a small bag." },
];
const RATES = [["Scooter (125-160cc)", "700", "4,200", "15,000"], ["Underbone (125-155cc)", "600-900", "3,600-5,400", "13,000-19,000"], ["Big bike (400cc+)", "3,200", "19,000", "70,000"]];
const INCLUDED = ["Helmet for the rider", "Basic roadside assistance", "150 km per day (PHP 5/km after)", "Phone holder", "Rain poncho"];
const ADDONS = [["Extra helmet", "PHP 100/day"], ["Top box", "PHP 150/day"], ["Delivery within Las Pinas", "PHP 300"]];
const REQS = ["Valid driver's license, rider aged 18 or older. Big bikes need the motorcycle license code and 1 year of riding.", "One original government-issued ID. Foreign guests: passport plus an international driving permit or home license.", "Security deposit of PHP 3,000 (scooter, underbone) or PHP 10,000 (big bike), refunded after inspection, usually the same day.", "Payment by cash or GCash. The rental fee is paid at pickup.", "Return the bike clean enough to inspect, with all accessories. Damage is charged against the deposit."];
const WHY: [string, string][] = [["Affordable rates", "Flat daily rates in pesos. Weekly and monthly rentals cost less per day."], ["Well-maintained bikes", "Every motorcycle is checked before each pickup."], ["Easy process", "Send an inquiry, confirm with the shop, bring your documents."], ["Flexible rentals", "Daily, weekly or monthly, with delivery within Las Pinas."], ["Real support", "Call the number on your key tag and a person answers."]];
const STEPS: [string, string][] = [["Choose your motorcycle", "Pick a bike that fits your license and your route."], ["Send us an inquiry", "Tell us the bike, your dates and how many riders."], ["Confirm with the shop", "We reply with availability, the total and what to bring. Nothing is charged online."], ["Pick up your motorcycle", "Bring your documents. We walk around the bike with you, hand over the key and you ride."]];
const STATS: [number, string, string][] = [[18, "", "Bikes in the fleet"], [2400, "+", "Happy renters"], [6, "", "Years operating"], [4.8, "", "Average rating"]];
const FAQ: [string, string][] = [["Can tourists rent?", "Yes. Bring your passport and a valid license from your home country. An international driving permit is recommended."], ["What if the bike breaks down?", "Call the number on your key tag. We send help or swap the bike, free unless the cause is misuse."], ["Can I take it on a ferry?", "Yes, on most routes. Tell us beforehand so we can note the trip."], ["What if I return late?", "PHP 100 per hour, up to one extra day. Message us if you need more time."], ["Is there a mileage limit?", "150 km per day. Extra kilometers are PHP 5 each."], ["How do I get my deposit back?", "After a short inspection on return. Cash deposits are returned on the spot, GCash within the day."], ["Is a helmet included?", "Yes, one for the rider. An extra helmet is PHP 100 per day."]];
interface Review { name: string; bike: string; length: string; stars: number; text: string; img: { label: string; url: string } }
const REVIEWS: Review[] = [
  { name: "Mika R.", bike: "Honda Click 160", length: "5 days", stars: 5, text: "Pickup took ten minutes. The bike was clean, the helmet fit, and the deposit came back the same afternoon.", img: SITE_IMAGES.testimonial1 },
  { name: "Daniel K.", bike: "Himalayan 411", length: "2 weeks", stars: 5, text: "Rode south with luggage and had no issues. They answered when I had a question about the ferry.", img: SITE_IMAGES.testimonial2 },
  { name: "Aira S.", bike: "Yamaha Sniper 155", length: "1 month", stars: 4, text: "Good monthly rate for commuting. Service interval was handled when I dropped by.", img: SITE_IMAGES.testimonial3 },
];
const NAV: [string, string][] = [["Home", "home"], ["Our Motorcycles", "motorcycles"], ["Rates & Requirements", "rates"], ["How It Works", "how"], ["About Us", "about"], ["Contact", "contact"]];
const SHOP = { name: "Moonstrider Garage", address: "Real Street, Pamplona Dos, Las Pinas City, Metro Manila", phone: "+63 900 000 0000", email: "hello@moonstridergarage.ph", hours: "Open daily, 8 AM to 7 PM" };

// ===== AUTO SCROLL =====
// Press "R" to ride the page from top to bottom in one continuous scroll.
const AUTO_SCROLL = { duration: 25000, holdSpeed: 400 };

// ===== HOOKS =====
function useInView<T extends HTMLElement>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); o.disconnect(); } }, { threshold: 0.15 });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return [ref, seen];
}
function useScrollProgress<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height)));
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return [ref, p];
}
const go = (id: string) => document.getElementById(`mr-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

// ===== ICONS (24px grid, 1.75 stroke) =====
const PATHS: Record<string, string> = {
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7", clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", menu: "M4 7h16M4 12h16M4 17h16", close: "M6 6l12 12M18 6L6 18",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z", fb: "M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z", ig: "M4 4h16v16H4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
};
function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true"><path d={PATHS[name]} /></svg>;
}

// ===== HELPERS =====
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={`mr-rv ${seen ? "mr-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [ref, seen] = useInView<HTMLElement>();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1200); setV(to * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  const shown = to % 1 ? v.toFixed(1) : Math.round(v).toLocaleString();
  return <b ref={ref}>{shown}{suffix}</b>;
}
// Single image treatment lives in CSS (.mr-photo). Empty url shows a labeled placeholder.
function Photo({ img, alt, eager = false, ratio, style }: { img: { label: string; url: string }; alt: string; eager?: boolean; ratio?: string; style?: React.CSSProperties }) {
  return (
    <div className="mr-photo mr-cut" style={{ ...style, ...(ratio ? { aspectRatio: ratio } : {}) }}>
      {img.url ? <img src={img.url} alt={alt} width={1200} height={900} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} /> : <div className="mr-ph" role="img" aria-label={alt}>{img.label}</div>}
    </div>
  );
}
function Logo({ size }: { size: number }) {
  return LOGO.url ? <img className="mr-logo" src={LOGO.url} alt="Moonstrider Garage logo" width={size} height={size} decoding="async" style={{ width: size, height: size, transition: "all var(--dur) var(--ease)" }} /> : <div className="mr-ph mr-cut mr-logo" style={{ width: size, height: size, padding: 0 }} role="img" aria-label="Moonstrider Garage logo placeholder">LOGO</div>;
}
function SectionHeader({ n, title, intro }: { n: string; title: string; intro?: string }) {
  return <div className="mr-head"><span className="mr-eyebrow">{n}</span><h2>{title}</h2>{intro && <p>{intro}</p>}</div>;
}

// ===== SECTIONS =====
// Loader: logo + progress bar on first load.
function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDone(true), 1300); return () => clearTimeout(t); }, []);
  return <div className={`mr-load ${done ? "mr-done" : ""}`} role="status" aria-label="Loading"><div><Logo size={120} /><div className="mr-bar"><i /></div></div></div>;
}
// Navbar: sticky, compacts on scroll, slide-out drawer on mobile.
function Navbar() {
  const [small, setSmall] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSmall(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  const nav = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); go(id); };
  return (
    <header className={`mr-nav ${small ? "mr-small" : ""}`}>
      <div className="mr-wrap">
        <a href="#mr-home" onClick={nav("home")} aria-label="Moonstrider Garage home"><Logo size={small ? 52 : 76} /></a>
        <nav aria-label="Main"><ul>{NAV.map(([t, id]) => <li key={id}><a className="mr-l" href={`#mr-${id}`} onClick={nav(id)}>{t}</a></li>)}</ul></nav>
        <a className="mr-btn mr-cta" href="#mr-contact" onClick={nav("contact")}>Contact Us</a>
        <button className="mr-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button>
      </div>
      <div className={`mr-drawer ${open ? "mr-open" : ""}`}>
        {NAV.map(([t, id]) => <a key={id} href={`#mr-${id}`} onClick={nav(id)}>{t}</a>)}
        <a className="mr-btn" href="#mr-contact" onClick={nav("contact")}>Contact Us</a>
      </div>
    </header>
  );
}
// Hero: oversized headline with a faint logo watermark, right on desktop and behind the copy on mobile.
function Hero() {
  return (
    <section id="mr-home" className="mr-hero"><div className="mr-wrap">
      {LOGO.url && <img className="mr-logo mr-hero-mark" src={LOGO.url} alt="" aria-hidden="true" decoding="async" />}
      <h1>Rent a bike.<span>Ride your route.</span></h1>
      <p className="mr-lead">Scooters, underbones and big bikes for daily, weekly and monthly rental, with helmet included and flat rates in pesos.</p>
      <div className="mr-row"><a className="mr-btn" href="#mr-motorcycles" onClick={(e) => { e.preventDefault(); go("motorcycles"); }}>View Our Motorcycles</a><a className="mr-btn mr-sec" href="#mr-rates" onClick={(e) => { e.preventDefault(); go("rates"); }}>Rates &amp; Requirements</a></div>
      <ul className="mr-facts"><li>Helmet included</li><li>No hidden fees</li><li>Pickup from 8 AM</li><li>Daily rates from PHP 600</li></ul>
    </div></section>
  );
}
// Fleet: category filter, uniform card grid, expandable details.
function Fleet() {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="mr-motorcycles" className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="01 / Fleet" title="Our motorcycles" intro="Every bike is serviced between rentals. Rates are per day." />
      <div className="mr-filters" role="group" aria-label="Filter by category">{["all", "scooter", "underbone", "big bike"].map((c) => <button key={c} className="mr-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="mr-strip">{BIKES.filter((b) => cat === "all" || b.cat === cat).map((b, i) => (
        <Reveal key={b.id} delay={i * 60} className="mr-card">
          <Photo img={MOTORCYCLE_IMAGES[b.id]} alt={`${b.name} ${b.cat} available for rent`} />
          <div className="mr-top"><h3>{b.name}</h3><span className="mr-tag">PHP {b.rate.toLocaleString()}/day</span></div>
          <p className="mr-spec">{b.cc}cc · {b.trans} · {b.fuel}</p><p>{b.desc}</p>
          {open === b.id && <div className="mr-detail">Category: {b.cat}. Includes helmet, phone holder and rain poncho. Deposit and documents are listed under Rates &amp; Requirements.</div>}
          <div className="mr-row">
            <button className="mr-btn mr-sec" aria-expanded={open === b.id} onClick={() => setOpen(open === b.id ? null : b.id)}>View Details</button>
            <a className="mr-btn" href="#mr-contact" onClick={(e) => { e.preventDefault(); go("contact"); }}>Ask About This Bike</a>
          </div>
        </Reveal>))}</div>
    </div></section>
  );
}
// Rates + Requirements: receipt-style rate card beside a ticket-style checklist.
function Rates() {
  return (
    <section id="mr-rates" className="mr-sec"><div className="mr-wrap mr-two">
      <div>
        <SectionHeader n="02 / Rates" title="Rate card" intro="Weekly and monthly rentals cost less per day. All prices in Philippine pesos." />
        <Reveal className="mr-receipt mr-cut">
          <h3>{SHOP.name}</h3>
          <table><thead><tr><th>Category</th><th>Day</th><th>Week</th><th>Month</th></tr></thead><tbody>{RATES.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table>
          <h4>Included</h4><ul>{INCLUDED.map((i) => <li key={i}>{i}</li>)}</ul>
          <h4>Add-ons</h4><table><tbody>{ADDONS.map(([a, p]) => <tr key={a}><td>{a}</td><td>{p}</td></tr>)}</tbody></table>
          <h4>Fuel &amp; late return</h4><p>Return with the same fuel level you picked up with. Late returns: PHP 100 per hour, then one full day after 5 hours.</p>
        </Reveal>
      </div>
      <div>
        <SectionHeader n="03 / Requirements" title="What to bring" intro="Have these ready at pickup." />
        <Reveal><ol className="mr-ticket">{REQS.map((r) => <li key={r}>{r}</li>)}</ol></Reveal>
      </div>
    </div></section>
  );
}
// Why us: full-width heading with the image beside a ruled definition list.
function WhyUs() {
  return (
    <section id="mr-why" className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="04 / Why us" title="Why renters come back" />
      <div className="mr-why">
        <Photo img={SITE_IMAGES.whyUs} alt="Rider with helmet beside a rental motorcycle" />
        <Reveal><dl>{WHY.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></Reveal>
      </div>
    </div></section>
  );
}
// How it works: four steps joined by a line that draws with scroll.
function HowItWorks() {
  const [ref, p] = useScrollProgress<HTMLOListElement>();
  return (
    <section id="mr-how" className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="05 / Process" title="How it works" />
      <ol className="mr-steps" ref={ref} style={{ "--p": p } as React.CSSProperties}><div className="mr-line"><i /></div>{STEPS.map(([t, d], i) => <li className="mr-step" key={t}><h3>{i + 1}. {t}</h3><p>{d}</p></li>)}</ol>
    </div></section>
  );
}
// About: story, commitment and animated stats.
function About() {
  return (
    <section id="mr-about" className="mr-sec"><div className="mr-wrap mr-two">
      <div><SectionHeader n="06 / About us" title="A garage that rides" />
        <Reveal><p style={{ color: "var(--muted)" }}>Moonstrider Garage started with a few secondhand scooters and one rule: rent out only what we would ride ourselves. Every bike is checked before each pickup, and you deal with the people who service it. Our commitment is fair rates, clear terms and a real person to call when something goes wrong.</p></Reveal></div>
      <Photo img={SITE_IMAGES.about} alt="Moonstrider Garage workshop with rental motorcycles" />
      <div className="mr-stats" style={{ gridColumn: "1 / -1" }}>{STATS.map(([n, s, l]) => <div key={l}><Counter to={n} suffix={s} /><span>{l}</span></div>)}</div>
    </div></section>
  );
}
// Testimonials: one large card and two smaller ones.
function Testimonials() {
  return (
    <section id="mr-reviews" className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="07 / Reviews" title="From our renters" />
      <div className="mr-quotes">{REVIEWS.map((r, i) => (
        <Reveal key={r.name} delay={i * 80} className="mr-quote"><Photo img={r.img} alt={`Portrait of ${r.name}`} ratio="1/1" />
          <div className="mr-stars" role="img" aria-label={`${r.stars} out of 5 stars`}>{Array.from({ length: 5 }, (_, k) => <span key={k} style={{ opacity: k < r.stars ? 1 : 0.25 }}><Icon name="star" size={16} /></span>)}</div>
          <p>{r.text}</p><small>{r.name} · {r.bike} · {r.length}</small></Reveal>))}</div>
    </div></section>
  );
}
// FAQ: native details/summary accordion (keyboard and screen reader friendly).
function Faq() {
  return <section id="mr-faq" className="mr-sec"><div className="mr-wrap"><SectionHeader n="08 / FAQ" title="Renter questions" /><div className="mr-faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>;
}
// Leaflet types kept minimal so no `any` is needed.
interface LMap { remove(): void; setView(c: [number, number], z: number): LMap }
interface LNS {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap;
  tileLayer(u: string, o: { attribution: string; maxZoom: number }): { addTo(m: LMap): void };
  divIcon(o: { html: string; className: string; iconSize: [number, number]; iconAnchor: [number, number] }): unknown;
  marker(c: [number, number], o: { icon: unknown }): { addTo(m: LMap): { bindPopup(h: string): { openPopup(): void } } };
}
// Contact: image/info beside the form, with a full-width Leaflet map below.
function Contact() {
  const mapEl = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const base = "https://unpkg.com/leaflet@1.9.4/dist/";
    if (!document.getElementById("mr-leaflet-css")) {
      const l = document.createElement("link"); l.id = "mr-leaflet-css"; l.rel = "stylesheet"; l.href = base + "leaflet.css"; document.head.appendChild(l);
    }
    let map: LMap | null = null; let dead = false;
    const init = () => {
      const L = (window as unknown as { L?: LNS }).L;
      if (dead || !L || !mapEl.current) return;
      map = L.map(mapEl.current, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }).addTo(map);
      const icon = L.divIcon({ className: "", iconSize: [36, 44], iconAnchor: [18, 44], html: '<svg width="36" height="44" viewBox="0 0 24 24" fill="#fff" stroke="#000" stroke-width="1.5"><path d="M12 22s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="11" r="2.5" fill="#000"/></svg>' });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon }).addTo(map).bindPopup(`<strong>${SHOP.name}</strong><br/>${SHOP.address}`);
    };
    let s = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if ((window as unknown as { L?: LNS }).L) init();
    else {
      if (!s) { s = document.createElement("script"); s.id = "mr-leaflet-js"; s.src = base + "leaflet.js"; document.body.appendChild(s); }
      s.addEventListener("load", init);
    }
    return () => { dead = true; s?.removeEventListener("load", init); map?.remove(); };
  }, []);
  return (
    <section id="mr-contact" className="mr-sec"><div className="mr-wrap">
      <SectionHeader n="09 / Contact" title="Pickup & inquiry" intro="Send your dates and the bike you want. We reply with availability and the total." />
      <div className="mr-two">
        <div>
          <Photo img={SITE_IMAGES.contact} alt="Moonstrider Garage shop front" ratio="16/9" style={{ marginBottom: "var(--s4)" }} />
          <ul className="mr-info"><li><Icon name="pin" />{SHOP.address}</li><li><Icon name="phone" />{SHOP.phone}</li><li><Icon name="mail" />{SHOP.email}</li><li><Icon name="clock" />{SHOP.hours}</li></ul>
        </div>
        <form aria-label="Inquiry form" onSubmit={(e) => e.preventDefault()}>
          <label>Full name<input type="text" placeholder="Juan Dela Cruz" /></label>
          <label>Email<input type="email" placeholder="you@email.com" /></label>
          <label>Phone number<input type="tel" placeholder="+63 9XX XXX XXXX" /></label>
          <label>Motorcycle of interest<select defaultValue=""><option value="" disabled>Select a motorcycle</option>{BIKES.map((b) => <option key={b.id}>{b.name}</option>)}</select></label>
          <label>Rental period<input type="text" placeholder="3 days, starting Dec 12" /></label>
          <label>Message<textarea rows={4} placeholder="Questions about the bike, delivery or documents" /></label>
          <button className="mr-btn" type="button">Send Inquiry</button>
        </form>
      </div>
      <div ref={mapEl} className="mr-map" role="region" aria-label={`Map showing ${MAP_CONFIG.markerLabel}`} />
    </div></section>
  );
}
// Footer: standard footer, regular logo size.
function Footer() {
  return (
    <footer className="mr-foot"><div className="mr-wrap">
      <div><Logo size={72} /><p style={{ marginTop: "var(--s3)" }}>Motorcycle rentals in Las Pinas.<br />{SHOP.phone} · {SHOP.email}</p></div>
      <nav aria-label="Footer">{NAV.map(([t, id]) => <a key={id} href={`#mr-${id}`} onClick={(e) => { e.preventDefault(); go(id); }}>{t}</a>)}</nav>
      <div><a href="#mr-home" onClick={(e) => e.preventDefault()}><Icon name="fb" size={20} />Facebook</a><a href="#mr-home" onClick={(e) => e.preventDefault()}><Icon name="ig" size={20} />Instagram</a><p style={{ marginTop: "var(--s3)" }}>&copy; 2026 Moonstrider Garage</p></div>
    </div></footer>
  );
}

// ===== PAGE =====
export default function Page() {
  // Favicon injected from LOGO.url because layout.tsx is not editable.
  useEffect(() => {
    if (!LOGO.url) return;
    const l = document.createElement("link"); l.rel = "icon"; l.href = LOGO.url; document.head.appendChild(l);
    return () => { l.remove(); };
  }, []);
  // Press "R" to auto-scroll the whole page in one continuous pass.
  useEffect(() => {
    let raf = 0;
    let finish: (() => void) | null = null;
    let running = false;

    const ride = async () => {
      running = true;
      const maxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, 0);
      // Linear time mapping: one constant speed from top to bottom, no easing pauses.
      await new Promise<void>((resolve) => {
        finish = resolve;
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / AUTO_SCROLL.duration);
          window.scrollTo(0, maxY() * p);
          if (p < 1) raf = requestAnimationFrame(step);
          else { finish = null; resolve(); }
        };
        raf = requestAnimationFrame(step);
      });
      running = false;
    };

    // Any manual scroll or tap hands control back to the visitor.
    const stop = () => { cancelAnimationFrame(raf); finish?.(); };

    // Hold "P" to keep scrolling at a fixed speed; release and the page stops where it is.
    let holdRaf = 0;
    let holding = false;
    let lastT = 0;
    const endHold = () => { holding = false; cancelAnimationFrame(holdRaf); };
    const holdStep = (t: number) => {
      if (!holding) return;
      const dt = lastT ? Math.min(80, t - lastT) : 0;
      lastT = t;
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.min(window.scrollY + (AUTO_SCROLL.holdSpeed * dt) / 1000, max);
      window.scrollTo(0, y);
      if (y >= max) { holding = false; return; }
      holdRaf = requestAnimationFrame(holdStep);
    };
    const beginHold = () => {
      if (holding) return;
      stop();
      holding = true;
      lastT = 0;
      holdRaf = requestAnimationFrame(holdStep);
    };

    const isTyping = () => {
      const el = document.activeElement;
      return el instanceof HTMLElement && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const key = e.key.toLowerCase();
      if (key !== "r" && key !== "p") return;
      if (isTyping()) return;
      e.preventDefault();
      if (key === "r") { endHold(); if (!running) void ride(); }
      else beginHold();
    };
    const onKeyUp = (e: KeyboardEvent) => { if (e.key.toLowerCase() === "p") endHold(); };
    const stopAll = () => { stop(); endHold(); };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", endHold);
    window.addEventListener("wheel", stopAll, { passive: true });
    window.addEventListener("touchstart", stopAll, { passive: true });
    return () => {
      stopAll();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", endHold);
      window.removeEventListener("wheel", stopAll);
      window.removeEventListener("touchstart", stopAll);
    };
  }, []);
  return (
    <div className={`mr-root ${display.variable} ${body.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader /><Navbar />
      <main><Hero /><Fleet /><Rates /><WhyUs /><HowItWorks /><About /><Testimonials /><Faq /><Contact /></main>
      <Footer />
    </div>
  );
}