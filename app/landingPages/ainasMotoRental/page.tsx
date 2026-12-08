"use client";
/* eslint-disable @next/next/no-img-element */
/*
=====================================================================
BRAND BRIEF: Anaia's Motorcycle Rental
- Mark: a speedometer arc (red and black segments) with a needle and speed lines, over heavy italic-feeling
  "ANAIA'S" lettering (ANA in red, IA'S in black), with "MOTORCYCLE RENTAL" in spaced black caps below.
- Colors (sampled from logo):
  Action red  #B50E0E (buttons, links on light; white label ~7.5:1)
  Highlight red #E4262B (needle and arc: tags, markers; white label ~4.6:1)
  Surface ink #141010 (dark bands; on-dark text #FFF6F3 ~17:1)
  Surface light #FFFFFF and tint #F6EFEC (warm neutral tinted toward the red; text #1A1212 ~16:1)
- Personality: fast, bold, dependable. Style: sporty, urban, forward-leaning.
- Shape language: angular and forward-slanted (speed lines, arc segments). Motif: the forward slash (skewX -10deg)
  used in buttons, tags, highlight block, hero stage, list markers, and the loader bar.
- Fonts: Archivo (display, heavy 800/900 to match the logo's wide heavy sans) + Figtree (body, highly legible).
- Avoid: rounded pill shapes, pastel palettes, blue/teal accents, tropical clichés, receipt/ticket looks, gradients on text.

HERO CONCEPT: Full-bleed photo behind a dark veil, centered brand headline ("Anaia's Motorcycle Rental") and two calls to action.

LAYOUT RECIPE
- Navigation: (a) full-width bar, solid white (logo has a white background), hairline fills on scroll
- Hero: (c) full-bleed photo with centered copy
- Fleet: (b) one bike per row, wide horizontal cards with category chips
- Rates and inclusions: (c) spec-sheet table (stacked list on mobile) + asymmetric inclusion / add-on / policy blocks
- Requirements: (d) dark full-bleed band, numerals in their own column, hairline dividers, side-rail header
- Why choose us: (b) two columns on desktop: photo left, reason-by-reason cards right
- How it works: (c) four numbered cards, one row on desktop
- About: (c) full-bleed photo band with overlapping stats panel (overlap desktop only)
- Customer photos: (b) photo wall of real renter snapshots
- FAQ: (b) centered single-column accordion
- Contact: (c) dark pickup card (photo, socials, map) beside the inquiry form
- Footer: (c) logo and contact left, links right
=====================================================================
*/

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, ReactNode, RefObject } from "react";
import { Archivo, Figtree } from "next/font/google";

const fontDisplay = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--mr-font-display",
  display: "swap",
  fallback: ["Arial Black", "Arial", "sans-serif"],
});
const fontBody = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--mr-font-body",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

// ============================================================
// EDIT HERE: change any image URL below to swap it on the site.
// Keep the label so you know what each image is.
// ============================================================

interface ImgRef {
  label: string;
  url: string;
}

// ===== LOGO =====
const LOGO: ImgRef = {
  label: "Brand logo (navbar, footer, loading screen, favicon)",
  url: "https://scontent.fmnl17-6.fna.fbcdn.net/v/t39.30808-6/474010685_618994473966755_3886022936816900213_n.jpg?stp=dst-jpg_tt6&cstp=mx429x429&ctp=s429x429&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGd2n946ysD_mNTdgJARKbYd0eT2RwMJHt3R5PZHAwke-beWqkNl0eisWXEzNNM5xdXbH4GPqEYMlMFU-V4AZwf&_nc_ohc=1h6du86mWi4Q7kNvwFpmJFU&_nc_oc=Adr5T_di6JyqvZOM1W4dnWZlYgdtctKVZWnXWTOS7yEI3gF-RD31l6NNQERqHA-E_4g&_nc_zt=23&_nc_ht=scontent.fmnl17-6.fna&_nc_gid=gdtQVPkFDwYbVErmqPqS6Q&_nc_ss=7b3a8&oh=00_AQXWZ-VtGAoNC_6VupJEblz_FWl7_gTARz0M42WLmKkwDg&oe=6B1C4492",
};

// ===== SITE IMAGES =====
// Unsplash photos use the official /photos/<id>/download URL (real photo IDs from Unsplash search results).
const SITE_IMAGES: Record<"hero" | "about" | "whyUs" | "contact", ImgRef> = {
  hero: { label: "HERO - full-bleed background (rider on a city street at night)", url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/915532588_1156086766924187_1063627814058816527_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEv8vf5f8N1SUQDPCLgc3DsOblgTRU_DAk5uWBNFT8MCfgYqtBTtslGYBPh3jGcvHD2Jvm0HSz9oWoy6XiuV_Vx&_nc_ohc=Kjk3LaLwfdMQ7kNvwHBHW1i&_nc_oc=Adpu3X71r4T55KakBV69MW3M4RO5XWEzd58UjfMemyJn-s3JOcvsT-lGLP_vIapTeM0&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=LxxwbDAnnBTzKLvIFDRnuw&_nc_ss=7b3a8&oh=00_AQVeVjFIW8TvaOpDETpkI3lg_xRAdUKyh2J8uiCrv5SkKg&oe=6B1C5274" },
  about: { label: "ABOUT US - full-bleed photo band (island tricycle and bike riding scene)", url: "https://unsplash.com/photos/g7xozjyG1KE/download?w=1800" },
  whyUs: { label: "WHY CHOOSE US - side image (rider out on the road)", url: "https://unsplash.com/photos/9MSeCJXgQMs/download?w=1200" },
  contact: { label: "CONTACT - pickup area / row of parked motorcycles", url: "https://images.pexels.com/photos/2574527/pexels-photo-2574527.jpeg?auto=compress&cs=tinysrgb&w=1200" },
};

// ===== MOTORCYCLE IMAGES =====
const MOTORCYCLE_IMAGES: Record<string, ImgRef> = {
  "bike-1": { label: "MOTORCYCLE - City Scooter 125 (Scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/7f/ee/24/7fee2446382004d9fb0855590b4a01c8.jpg" },
  "bike-2": { label: "MOTORCYCLE - Touring Scooter 155 (Scooter) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/7b/09/cb/7b09cbdbaf8ceccd5d45a8eb010e1cf8.jpg" },
  "bike-3": { label: "MOTORCYCLE - Underbone 115 (Underbone) - white background (verify model and category)", url: "https://i.pinimg.com/1200x/69/05/79/690579a5e8b92046fba6c341e948853d.jpg" },
  "bike-4": { label: "MOTORCYCLE - Manual Underbone 150 (Underbone) - white background (verify model and category)", url: "https://i.pinimg.com/736x/20/35/64/2035641476ea309df7cbb127e316a90a.jpg" },
  "bike-5": { label: "MOTORCYCLE - Adventure Bike 250 (Big Bike) - white background (verify model and category)", url: "https://i.pinimg.com/736x/a1/8d/6a/a18d6a42c5ac0733001359805b1d6102.jpg" },
  "bike-6": { label: "MOTORCYCLE - Road Bike 400 (Big Bike) - white background (verify model and category)", url: "https://i.pinimg.com/736x/df/17/6a/df176aaf52c5344be2bf67aed17f0809.jpg" },
};

// ===== CUSTOMER PHOTO PROOF =====
const GALLERY: ImgRef[] = [
  { label: "Customer photo - pickup day", url: "https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/935112818_1168890642310466_73070574012553722_n.jpg?stp=dst-jpg_tt6&cstp=mx720x960&ctp=s720x960&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeE84Jz3Tx9cyrBafq0KaMF_xZ3of4mMRsLFneh_iYxGwhioBTQ0ckKPl8FZ4sKKAyBxpU0exyDFLrLpXUiekBgY&_nc_ohc=jgjtWpYTDKIQ7kNvwEg_D2N&_nc_oc=AdqCT_6G3ddPvgRIn8ryQqXeBkeQovukXDXhwqI0AdShyPidbI7D9gaYetOcZLOO1dY&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=kCyhAYg05e_kVwv5fyHo-g&_nc_ss=7b3a8&oh=00_AQW8zPbyWvsmhoPYXbSd0ClFi3fFbR7XUL4V3wLZnnYn3w&oe=6B1C50D4" },
  { label: "Customer photo - rider and helmet", url: "https://scontent.fmnl17-5.fna.fbcdn.net/v/t39.30808-6/933741236_1167738625759001_1724772487084791555_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGknjKYIGp3K35PiUKv3l7WmG6OK8lkEAeYbo4ryWQQB5qWUVqr35XDeDhsQyjzQ0Su7XWB2TQKI1KO5e6yycF8&_nc_ohc=Ti6t317yECwQ7kNvwGodnlh&_nc_oc=AdoKdLODQArO8Q5eg-Tm-SBKWVDSaLkyxIGV5thQWsbxkhwfNziz8oaS4dNEBAMEkLk&_nc_zt=23&_nc_ht=scontent.fmnl17-5.fna&_nc_gid=E3tmQcRQusAtxUMqdtSroA&_nc_ss=7b3a8&oh=00_AQXMKaWaKp7vx8nnfVfz0TI8OzZqItTeKBBRkaDP49agbA&oe=6B1C60E7" },
  { label: "Customer photo - scooter handover", url: "https://scontent.fmnl17-1.fna.fbcdn.net/v/t39.30808-6/667572893_955809126951953_6181992312478259201_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEugeTR3M9ZJg8ROmThcCw89-fTM7CxV9T359MzsLFX1DwILeDeWgLwwBPi7WSnKwJM7dra0sJ0zDEoCk8CY6zR&_nc_ohc=gHCkVGVRnwsQ7kNvwEbuL6r&_nc_oc=AdpxYzsvnG4RXTR4OFREdHfKS23y4UTMLClShQmrnwLga-gouPgKWuXeZnDDENGyXOg&_nc_zt=23&_nc_ht=scontent.fmnl17-1.fna&_nc_gid=xNLElKu6LKW3jTG3OK75KA&_nc_ss=7b3a8&oh=00_AQX_Bsg46hUPop5JLutpxEaxPZbHq8JTr_mLp6HEo_0MSg&oe=6B1C4D22" },
  { label: "Customer photo - group ride", url: "https://scontent.fmnl17-7.fna.fbcdn.net/v/t39.30808-6/618244683_897980819401451_8633969442500511163_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHGMSoifNoy8NxkKt5Qf9dhatro6mexudpq2ujqZ7G52k5OlRG-7lr1W0ZGrB7w98ZnBdQGRvQfcQMWJO1T_xca&_nc_ohc=cNY_MdTeMT8Q7kNvwHOljG6&_nc_oc=AdpAGyMgitLsidcx16Py7Cj8qsXEp1FpopMUH7UnwIKOMsl71xOHIuDpdFIYI11UmQo&_nc_zt=23&_nc_ht=scontent.fmnl17-7.fna&_nc_gid=o2NRotvJirpHbaSVXlCOxA&_nc_ss=7b3a8&oh=00_AQU5msAY4zb0r-81OK1X1r6a-jrxYY1s6h1tXC3UuMrhGQ&oe=6B1C5B17" },
  { label: "Customer photo - bike at the pickup shop", url: "https://scontent.fmnl17-6.fna.fbcdn.net/v/t39.30808-6/619285157_897980859401447_347717997434567041_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGF5ELLy84vq_5XdduP6WcRRsBbZXh9ECxGwFtleH0QLFnxarXbrJ7IpUqf5hu5_Ye6Q7CFtYFzvEA0g0dZKIcZ&_nc_ohc=sKttoJ_ZljkQ7kNvwEXOD3N&_nc_oc=Adp2XbIymzI63YBRNfvuN74ru4AtArT3Dar8KMnPqlsEjPsCUmiDGhcZbl7m9J5vHa4&_nc_zt=23&_nc_ht=scontent.fmnl17-6.fna&_nc_gid=4Mjnd8NNEzcp1bmw35g7Mg&_nc_ss=7b3a8&oh=00_AQXdmHmL9wEwv0pHmmWoZv8BoTWdZxKqZ9eBX0OHQHCHrw&oe=6B1C3CEE" },
  { label: "Customer photo - weekend ride", url: "https://scontent.fmnl17-6.fna.fbcdn.net/v/t39.30808-6/617136012_897980809401452_2163380819403567441_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeH_KbD0CPv90Ds47V_MdEODp4UKSTEVF8KnhQpJMRUXwn2MW5dAKKeJqnL8b3VN1-97yoJgfqggdQs6G0OfFRbU&_nc_ohc=6J8ni6fnvwgQ7kNvwG5h27c&_nc_oc=AdruMIjgTovNLmChP3weZK1ddN3YSQXnLY1xeXpmTCy_SNHiRUl8DA3HK0AKpHjD23M&_nc_zt=23&_nc_ht=scontent.fmnl17-6.fna&_nc_gid=gimFB3-Fxee05Jq-Bu4KFg&_nc_ss=7b3a8&oh=00_AQWMzsUOxRvKKBiC94Pu65FQz1-fEI3ec34bn6wf6_DvOQ&oe=6B1C4DB6" },
];

// ===== MAP =====
const MAP_CONFIG = {
  label: "Pickup location on the map (mock coordinates in the Philippines)",
  lat: 14.4445,
  lng: 120.9939,
  zoom: 15,
  markerLabel: "Pickup shop",
};

// ============================ END OF CONFIG ============================

// ===== TOKENS AND CSS =====
const CSS = `
.mr-root{
  --mr-red:#B50E0E; --mr-on-red:#FFFFFF; --mr-red-hover:#8F0A0A;       /* action: white on red ~7.5:1, on hover ~10.7:1 */
  --mr-hi:#E4262B; --mr-on-hi:#FFFFFF;                                   /* highlight: white on hi ~4.6:1 */
  --mr-ink:#141010; --mr-on-ink:#FFF6F3; --mr-on-ink-mute:#D2C4C0;       /* dark surface: ~17:1 and ~10:1 */
  --mr-red-on-ink:#FF6B66;                                               /* red text on ink ~7:1 */
  --mr-paper:#FFFFFF; --mr-tint:#F6EFEC; --mr-on-light:#1A1212; --mr-mute:#5C4E4B; /* ~17:1, muted ~7:1 on tint */
  --mr-line:#E2D6D2; --mr-line-ink:#3B2F2D; --mr-field:#8A7773;          /* field border ~4.2:1 on white */
  --mr-focus:#1A1212;
  --mr-sp-1:4px; --mr-sp-2:8px; --mr-sp-3:16px; --mr-sp-4:24px; --mr-sp-5:32px; --mr-sp-6:48px; --mr-sp-7:64px; --mr-sp-8:96px; --mr-sp-9:128px;
  --mr-sec:var(--mr-sp-7); --mr-max:1200px; --mr-gut:20px; --mr-nav-h:72px;
  --mr-r-sm:4px; --mr-r-md:10px; --mr-r-lg:18px;
  --mr-sh-1:0 2px 8px rgba(20,16,16,.08); --mr-sh-2:0 18px 40px rgba(20,16,16,.16);
  --mr-z-base:1; --mr-z-raised:5; --mr-z-nav:50; --mr-z-menu:60; --mr-z-loader:100;
  --mr-ease:cubic-bezier(.2,.7,.2,1); --mr-t:250ms;
  --mr-fs-12:.75rem; --mr-fs-14:.875rem; --mr-fs-16:1rem; --mr-fs-20:1.25rem; --mr-fs-28:1.75rem;
  --mr-fs-40:clamp(1.75rem,4.2vw,3.25rem); --mr-fs-64:clamp(2.4rem,5vw,4.5rem);
  font-family:var(--mr-font-body),system-ui,"Segoe UI",Arial,sans-serif; font-size:16px; line-height:1.6;
  background:var(--mr-paper); color:var(--mr-on-light); color-scheme:light;
  overflow-x:clip; position:relative; -webkit-font-smoothing:antialiased; font-variant-numeric:tabular-nums;
}
@media(min-width:768px){.mr-root{--mr-gut:32px;--mr-nav-h:80px}}
@media(min-width:1024px){.mr-root{--mr-sec:var(--mr-sp-8)}}
.mr-root *,.mr-root *::before,.mr-root *::after{box-sizing:border-box}
.mr-root h1,.mr-root h2,.mr-root h3,.mr-root h4,.mr-root p,.mr-root ul,.mr-root ol,.mr-root dl,.mr-root dd,.mr-root figure{margin:0;padding:0}
.mr-root ul,.mr-root ol{list-style:none}
.mr-root img{display:block;max-width:100%;border:0}
.mr-root :where(a){color:var(--mr-red);text-decoration:none;background:none}
.mr-root :where(button,input,select,textarea){font:inherit;letter-spacing:normal;margin:0}
.mr-root :where(button){cursor:pointer;border:0;background:none;color:var(--mr-on-light);padding:0}
.mr-root ::selection{background:var(--mr-red);color:var(--mr-on-red)}
.mr-root :focus-visible{outline:3px solid var(--mr-focus);outline-offset:3px}
.mr-root h1,.mr-root h2,.mr-root h3,.mr-root h4{font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;letter-spacing:-.02em;line-height:1.05;overflow-wrap:anywhere}
.mr-icon{flex:none;display:block}
.mr-wrap{width:100%;max-width:var(--mr-max);margin-inline:auto;padding-inline:var(--mr-gut)}
.mr-sec{padding-block:var(--mr-sec);scroll-margin-top:var(--mr-nav-h);position:relative}
.mr-paper{background:var(--mr-paper);color:var(--mr-on-light)}
.mr-tintbg{background:var(--mr-tint);color:var(--mr-on-light)}
.mr-dark{background:var(--mr-ink);color:var(--mr-on-ink);--mr-focus:#FFF6F3}
.mr-dark a{color:var(--mr-red-on-ink)}
.mr-slash{display:inline-block;width:14px;height:14px;background:var(--mr-red);transform:skewX(-14deg);flex:none}
.mr-dark .mr-slash{background:var(--mr-hi)}
.mr-reveal{transition:opacity 400ms var(--mr-ease),transform 400ms var(--mr-ease);transition-delay:var(--d,0ms)}
.mr-js .mr-reveal:not(.mr-in){opacity:0;transform:translateY(16px)}

/* Section header */
.mr-sh{display:grid;gap:var(--mr-sp-2);margin-bottom:var(--mr-sp-6);min-width:0}
.mr-eyebrow{display:flex;align-items:center;gap:var(--mr-sp-2);font-family:var(--mr-font-display),Arial,sans-serif;font-size:clamp(1rem,2vw,1.25rem);font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:var(--mr-red);line-height:1.1}
.mr-dark .mr-eyebrow{color:var(--mr-red-on-ink)}
.mr-eyebrow .mr-slash{width:16px;height:16px}
.mr-h2{font-size:clamp(1.4rem,2.6vw,2.1rem);max-width:26ch;line-height:1.15}
.mr-intro{font-size:var(--mr-fs-16);color:var(--mr-mute);max-width:62ch}
.mr-dark .mr-intro,.mr-photoband .mr-intro{color:var(--mr-on-ink-mute)}
.mr-sh--stacked{text-align:center;justify-items:center}
.mr-sh--stacked .mr-eyebrow{justify-content:center}
.mr-sh--stacked .mr-h2{max-width:30ch}
@media(min-width:1024px){
  .mr-sh--split{grid-template-columns:minmax(0,6fr) minmax(0,5fr);align-items:end;column-gap:var(--mr-sp-7)}
  .mr-sh--split .mr-eyebrow{grid-column:1/-1}
  .mr-sh--split .mr-h2{max-width:none}
}

/* Buttons: skewed slash motif */
.mr-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 var(--mr-sp-5);border:2px solid transparent;border-radius:2px;font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-14);letter-spacing:.02em;transform:skewX(-10deg);cursor:pointer;text-decoration:none;transition:background-color var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease),border-color var(--mr-t) var(--mr-ease),transform var(--mr-t) var(--mr-ease)}
.mr-btn>span{display:inline-flex;align-items:center;gap:var(--mr-sp-2);transform:skewX(10deg)}
.mr-btn--primary{background:var(--mr-red);color:var(--mr-on-red);border-color:var(--mr-red)}
.mr-root a.mr-btn--primary{color:var(--mr-on-red)}
.mr-btn--primary:hover{background:var(--mr-red-hover);color:var(--mr-on-red);border-color:var(--mr-red-hover);transform:skewX(-10deg) translateY(-2px)}
.mr-btn--primary:active{background:var(--mr-red-hover);transform:skewX(-10deg)}
.mr-btn--secondary,.mr-root a.mr-btn--secondary{background:transparent;color:var(--mr-on-light);border-color:var(--mr-on-light)}
.mr-btn--secondary:hover,.mr-root a.mr-btn--secondary:hover{background:var(--mr-on-light);color:var(--mr-paper);border-color:var(--mr-on-light);transform:skewX(-10deg) translateY(-2px)}
.mr-btn--secondary:active{transform:skewX(-10deg)}
.mr-btn--ghost,.mr-root a.mr-btn--ghost{background:var(--mr-paper);color:var(--mr-red);border-color:var(--mr-red)}
.mr-btn--ghost:hover,.mr-root a.mr-btn--ghost:hover{background:var(--mr-red);color:var(--mr-on-red);border-color:var(--mr-red);transform:skewX(-10deg) translateY(-2px)}
.mr-btn--ghost:active,.mr-root a.mr-btn--ghost:active{background:var(--mr-red-hover);transform:skewX(-10deg)}
.mr-btn:disabled,.mr-btn[aria-disabled="true"]{background:#D8CCC8;color:#4A3D3A;border-color:#D8CCC8;cursor:not-allowed}
.mr-btn--link,.mr-root a.mr-btn--link{background:none;color:var(--mr-red);border:0;min-height:44px;padding:0;transform:none;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
.mr-btn--link>span{transform:none}
.mr-btn--link:hover{color:var(--mr-red-hover);transform:none}
.mr-btn--block{width:100%}
.mr-ctas{display:grid;gap:var(--mr-sp-3)}
@media(min-width:768px){.mr-ctas{display:flex;flex-wrap:wrap}}

/* Images */
.mr-frame{position:relative;overflow:hidden;background:var(--mr-tint)}
.mr-frame img{width:100%;height:100%;object-fit:cover}
.mr-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(181,14,14,.34),rgba(20,16,16,.4));mix-blend-mode:multiply;pointer-events:none}
.mr-photo img{filter:grayscale(.3) contrast(1.05)}
.mr-fleet{position:absolute;inset:0;background:transparent;overflow:visible}
.mr-fleet img{object-fit:contain;padding:8%;transition:transform 400ms var(--mr-ease)}
.mr-fallback{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:var(--mr-sp-2);padding:var(--mr-sp-3);text-align:center;background:var(--mr-tint);color:var(--mr-mute);font-size:var(--mr-fs-12)}
.mr-fleetbox{position:relative;isolation:isolate;background:var(--mr-paper)}
.mr-fleetbox::before{content:"";position:absolute;left:18%;right:18%;bottom:11%;height:7%;background:radial-gradient(ellipse at center,rgba(20,16,16,.34),transparent 70%);z-index:0}

/* Loader */
.mr-loader{position:fixed;inset:0;z-index:var(--mr-z-loader);background:var(--mr-paper);color:var(--mr-on-light);display:grid;place-content:center;justify-items:center;gap:var(--mr-sp-4);transition:opacity 320ms var(--mr-ease)}
.mr-loader[data-out="true"]{opacity:0;pointer-events:none}
.mr-loader img{width:180px;height:180px;object-fit:contain}
.mr-load-bar{width:220px;height:10px;background:var(--mr-line);transform:skewX(-20deg);overflow:hidden}
.mr-load-bar i{display:block;height:100%;width:100%;background:repeating-linear-gradient(90deg,var(--mr-red) 0 14px,var(--mr-ink) 14px 20px);transform-origin:left;animation:mr-bar 1.2s var(--mr-ease) forwards}
.mr-load-txt{font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-14);letter-spacing:.06em}
@keyframes mr-bar{from{transform:scaleX(0)}to{transform:scaleX(1)}}

/* Nav */
.mr-nav{position:sticky;top:0;z-index:var(--mr-z-nav);background:var(--mr-paper);color:var(--mr-on-light);height:var(--mr-nav-h);transition:height var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease)}
.mr-nav[data-scrolled="true"]{--mr-nav-h:64px;box-shadow:var(--mr-sh-1)}
.mr-nav-in{height:100%;display:flex;align-items:center;justify-content:space-between;gap:var(--mr-sp-4)}
.mr-logo-link{display:flex;align-items:center;color:var(--mr-on-light);font-family:var(--mr-font-display),Arial,sans-serif;font-weight:900}
.mr-logo{height:calc(var(--mr-nav-h) - 8px);width:calc(var(--mr-nav-h) - 8px);object-fit:contain;transition:all var(--mr-t) var(--mr-ease)}
.mr-links{display:none}
.mr-links a{color:var(--mr-on-light);font-weight:600;font-size:var(--mr-fs-14);padding:var(--mr-sp-2) var(--mr-sp-3);min-height:44px;display:inline-flex;align-items:center;position:relative;transition:color var(--mr-t) var(--mr-ease)}
.mr-links a::after{content:"";position:absolute;left:var(--mr-sp-3);right:var(--mr-sp-3);bottom:8px;height:3px;background:var(--mr-red);transform:scaleX(0) skewX(-20deg);transform-origin:left;transition:transform var(--mr-t) var(--mr-ease)}
.mr-links a:hover{color:var(--mr-red)}
.mr-links a:hover::after{transform:scaleX(1) skewX(-20deg)}
.mr-nav-cta{display:none}
.mr-burger{width:48px;height:48px;display:grid;place-items:center;background:var(--mr-red);color:var(--mr-on-red);border:2px solid var(--mr-red);border-radius:2px;transition:background-color var(--mr-t) var(--mr-ease)}
.mr-burger:hover{background:var(--mr-red-hover);border-color:var(--mr-red-hover);color:var(--mr-on-red)}
.mr-progress{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--mr-line)}
.mr-progress i{display:block;height:100%;background:var(--mr-red);transform-origin:left;transform:scaleX(var(--mr-p,0))}
@media(min-width:1024px){.mr-links{display:flex;gap:var(--mr-sp-1)}.mr-nav-cta{display:block}.mr-burger{display:none}}
.mr-menu{position:fixed;inset:0;z-index:var(--mr-z-menu);visibility:hidden;transition:visibility 0s linear 300ms}
.mr-menu[data-open="true"]{visibility:visible;transition-delay:0s}
.mr-menu-bg{position:absolute;inset:0;background:rgba(20,16,16,.6);opacity:0;transition:opacity 300ms var(--mr-ease)}
.mr-menu[data-open="true"] .mr-menu-bg{opacity:1}
.mr-panel{position:absolute;top:0;right:0;bottom:0;width:min(86vw,360px);background:var(--mr-ink);color:var(--mr-on-ink);--mr-focus:#FFF6F3;padding:var(--mr-sp-4);display:flex;flex-direction:column;gap:var(--mr-sp-3);transform:translateX(100%);transition:transform 300ms var(--mr-ease);overflow-y:auto}
.mr-menu[data-open="true"] .mr-panel{transform:none}
.mr-panel-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--mr-sp-3)}
.mr-close{width:48px;height:48px;display:grid;place-items:center;color:var(--mr-on-ink);border:2px solid var(--mr-on-ink);border-radius:2px}
.mr-close:hover{background:var(--mr-on-ink);color:var(--mr-ink)}
.mr-panel nav a{display:flex;align-items:center;min-height:52px;color:var(--mr-on-ink);font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-20);border-bottom:1px solid var(--mr-line-ink)}
.mr-panel nav a:hover{color:var(--mr-red-on-ink)}

/* Hero */
.mr-hero{position:relative;isolation:isolate;overflow:hidden;background:var(--mr-ink);color:var(--mr-on-ink);min-height:clamp(640px,calc(100svh - var(--mr-nav-h)),940px);display:flex;flex-direction:column;scroll-margin-top:var(--mr-nav-h)}
.mr-hero-bg{position:absolute;inset:0;z-index:-2;background:var(--mr-ink);border-radius:0}
.mr-hero-bg::after{display:none}
.mr-hero-bg img{width:100%;height:100%;object-fit:cover;object-position:center;filter:saturate(.9) contrast(1.05);transform:scale(1.06) translate3d(0,calc(var(--mr-py,0)*.06px),0)}
.mr-hero-veil{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(120% 85% at 50% 8%,rgba(0,0,0,.5) 0%,rgba(0,0,0,0) 58%),linear-gradient(180deg,rgba(0,0,0,.66) 0%,rgba(0,0,0,.8) 48%,rgba(0,0,0,.95) 100%)}
.mr-hero-main{flex:1;display:grid;align-content:center;justify-items:center;text-align:center;gap:var(--mr-sp-4);padding-block:var(--mr-sp-8) var(--mr-sp-7)}
.mr-hero-copy{display:grid;gap:var(--mr-sp-4);justify-items:center;min-width:0;max-width:60rem}
.mr-hero .mr-eyebrow{justify-content:center;color:#fff;margin-bottom:calc(6px - var(--mr-sp-4))}
.mr-hero .mr-slash{background:var(--mr-hi)}
.mr-h1{font-size:clamp(2.4rem,8.5vw,4.6rem);line-height:.92;font-weight:900;letter-spacing:-.03em;text-wrap:balance;text-shadow:0 2px 30px rgba(20,16,16,.55)}
.mr-h1 .mr-h1-name{font-size:clamp(3.5rem,14vw,7.5rem);line-height:.9;padding-bottom:0}
.mr-line{display:block;overflow:clip;padding:.04em .1em .1em 0}
.mr-line>span{display:inline-block;transition:transform 300ms var(--mr-ease);transition-delay:calc(var(--i,0)*90ms)}
.mr-hl{font-style:normal;display:inline-block;position:relative;padding:0;color:#fff}
.mr-h1-ana{color:var(--mr-red)}
.mr-hero-desc{font-size:clamp(1.05rem,2.4vw,1.25rem);line-height:1.2;margin-top:calc(10px - var(--mr-sp-4));color:var(--mr-on-ink-mute);max-width:52ch;text-shadow:0 1px 18px rgba(20,16,16,.6)}
.mr-hero-sub{font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:clamp(1.1rem,2.6vw,1.5rem);line-height:1.1;margin-top:calc(10px - var(--mr-sp-4));letter-spacing:-.01em;color:var(--mr-on-ink);max-width:42ch;text-shadow:0 1px 18px rgba(20,16,16,.6)}
.mr-mark{color:var(--mr-red);background:linear-gradient(var(--mr-red),var(--mr-red)) 0 96%/100% .09em no-repeat;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.mr-hero .mr-ctas{display:flex;flex-wrap:wrap;justify-content:center;width:100%;margin-top:var(--mr-sp-2)}
.mr-root .mr-hero .mr-btn--secondary,.mr-root a.mr-hero .mr-btn--secondary{background:rgba(255,246,243,.07);color:var(--mr-on-ink);border-color:rgba(255,246,243,.62)}
.mr-root .mr-hero .mr-btn--secondary:hover,.mr-root a.mr-hero .mr-btn--secondary:hover{background:var(--mr-on-ink);color:var(--mr-ink);border-color:var(--mr-on-ink)}
.mr-rate{display:inline-flex;align-items:baseline;gap:var(--mr-sp-2);background:var(--mr-red);color:var(--mr-on-red);padding:10px var(--mr-sp-4);font-family:var(--mr-font-display),Arial,sans-serif;font-weight:900;font-size:var(--mr-fs-20);transform:skewX(-10deg);box-shadow:0 10px 26px rgba(181,14,14,.35)}
.mr-rate>*{transform:skewX(10deg);display:inline-block}
.mr-rate small{font-size:var(--mr-fs-12);font-weight:700;letter-spacing:.02em}
.mr-js:not(.mr-go) .mr-line>span{transform:translateY(110%)}
.mr-hero-a{transition:opacity 400ms var(--mr-ease),transform 400ms var(--mr-ease);transition-delay:var(--d,0ms)}
.mr-js:not(.mr-go) .mr-hero-a{opacity:0;transform:translateY(14px)}

/* Fleet list */
.mr-filters{display:flex;flex-wrap:wrap;gap:var(--mr-sp-2);margin-bottom:var(--mr-sp-4)}
.mr-fchip{min-height:44px;padding:0 var(--mr-sp-4);background:var(--mr-paper);color:var(--mr-on-light);border:2px solid var(--mr-line);font-weight:700;font-size:var(--mr-fs-14);border-radius:2px;transition:all var(--mr-t) var(--mr-ease)}
.mr-fchip:hover{border-color:var(--mr-on-light)}
.mr-fchip[aria-pressed="true"]{background:var(--mr-ink);color:var(--mr-on-ink);border-color:var(--mr-ink)}
.mr-fleet-list{display:grid;gap:var(--mr-sp-4)}
.mr-fleet-more{display:flex;justify-content:center;margin-top:var(--mr-sp-5)}
.mr-card{display:grid;grid-template-columns:minmax(0,1fr);background:var(--mr-paper);color:var(--mr-on-light);border:1px solid var(--mr-line);border-radius:var(--mr-r-md);overflow:hidden;transition:transform var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease),border-color var(--mr-t) var(--mr-ease)}
.mr-card:hover{transform:translateY(-3px);box-shadow:var(--mr-sh-2);border-color:rgba(181,14,14,.35)}
.mr-card:hover .mr-fleet img{transform:scale(1.04)}
.mr-card-stage{position:relative;aspect-ratio:16/10;min-width:0}
.mr-card-stage .mr-rate{position:absolute;left:var(--mr-sp-3);top:var(--mr-sp-3);right:auto;bottom:auto;z-index:var(--mr-z-base);font-size:var(--mr-fs-14);padding:4px 10px}
.mr-card-body{display:flex;flex-direction:column;gap:var(--mr-sp-3);padding:var(--mr-sp-4);min-width:0}
.mr-card-main{display:grid;gap:var(--mr-sp-2);min-width:0}
.mr-card h3{font-size:var(--mr-fs-28);line-height:1.1}
.mr-specs{display:flex;flex-wrap:wrap;gap:var(--mr-sp-2) var(--mr-sp-3);font-size:var(--mr-fs-14);font-weight:600}
.mr-specs li{display:inline-flex;align-items:center;gap:6px;color:var(--mr-on-light)}
.mr-specs .mr-icon{color:var(--mr-red)}
.mr-blurb{color:var(--mr-mute);font-size:var(--mr-fs-14)}
.mr-det{display:grid;grid-template-rows:0fr;margin-block:calc(var(--mr-sp-2) * -1);transition:grid-template-rows var(--mr-t) var(--mr-ease),margin var(--mr-t) var(--mr-ease)}
.mr-det[data-open="true"]{grid-template-rows:1fr;margin-block:0}
.mr-det>div{overflow:hidden;min-height:0}
.mr-det dl{display:grid;gap:0;border-top:1px solid var(--mr-line);margin-top:var(--mr-sp-1)}
.mr-det dl>div{display:flex;justify-content:space-between;gap:var(--mr-sp-3);padding:10px 0;border-bottom:1px solid var(--mr-line);font-size:var(--mr-fs-14)}
.mr-det dt{color:var(--mr-mute)}
.mr-det dd{font-weight:700;text-align:right}
.mr-card-act{display:flex;flex-wrap:wrap;gap:var(--mr-sp-2);margin-top:0;padding-top:0}
.mr-card-act .mr-btn{flex:1 1 auto}
@media(min-width:768px){
  .mr-card{grid-template-columns:minmax(200px,260px) minmax(0,1fr)}
  .mr-card-stage{aspect-ratio:auto;height:100%;min-height:224px}
}
@media(min-width:1024px){
  .mr-card{grid-template-columns:minmax(280px,360px) minmax(0,1fr)}
  .mr-card-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,220px);grid-template-rows:auto auto;gap:var(--mr-sp-2) var(--mr-sp-5);align-content:center;padding:var(--mr-sp-3) var(--mr-sp-5)}
  .mr-card-main{grid-column:1;grid-row:1}
  .mr-det{grid-column:1;grid-row:2}
  .mr-card-act{grid-column:2;grid-row:1 / span 2;display:grid;grid-template-columns:1fr;align-content:center}
}

/* Rates */
.mr-table{display:none;width:100%;border-collapse:collapse;font-size:var(--mr-fs-16)}
.mr-table th{background:var(--mr-ink);color:var(--mr-on-ink);text-align:left;font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-14);padding:var(--mr-sp-3) var(--mr-sp-4)}
.mr-table td{padding:var(--mr-sp-4);border-bottom:1px solid var(--mr-line);vertical-align:top;color:var(--mr-on-light);background:var(--mr-paper)}
.mr-table td b{display:block;font-family:var(--mr-font-display),Arial,sans-serif;font-weight:900;font-size:var(--mr-fs-28);line-height:1.1}
.mr-table td small,.mr-spec-dl small{color:var(--mr-red);font-weight:700;font-size:var(--mr-fs-12)}
.mr-table .mr-models{color:var(--mr-mute);font-size:var(--mr-fs-14)}
.mr-spec-list{display:grid;gap:var(--mr-sp-3)}
.mr-spec-card{border:1px solid var(--mr-line);background:var(--mr-paper);color:var(--mr-on-light)}
.mr-spec-card h3{background:var(--mr-ink);color:var(--mr-on-ink);font-size:var(--mr-fs-20);padding:var(--mr-sp-3)}
.mr-spec-dl{padding:0 var(--mr-sp-3)}
.mr-spec-dl>div{display:flex;justify-content:space-between;align-items:baseline;gap:var(--mr-sp-3);padding:12px 0;border-bottom:1px solid var(--mr-line)}
.mr-spec-dl>div:last-child{border-bottom:0}
.mr-spec-dl dt{color:var(--mr-mute);font-size:var(--mr-fs-14)}
.mr-spec-dl dd{font-weight:800;text-align:right}
.mr-rate-blocks{display:grid;gap:var(--mr-sp-4);margin-top:var(--mr-sp-6)}
.mr-block{background:var(--mr-tint);color:var(--mr-on-light);padding:var(--mr-sp-5);border-radius:var(--mr-r-md);display:grid;gap:var(--mr-sp-3);align-content:start}
.mr-block h3{font-size:var(--mr-fs-28)}
.mr-block-h{display:flex;align-items:center;gap:var(--mr-sp-2)}
.mr-checks{display:grid;gap:var(--mr-sp-3)}
.mr-checks li{display:flex;gap:var(--mr-sp-3);align-items:flex-start}
.mr-checks .mr-icon{color:var(--mr-red);margin-top:3px}
.mr-checks b{display:block;font-size:1.0625rem;line-height:1.3;letter-spacing:-.01em}
.mr-checks span{display:block;color:var(--mr-mute);font-size:var(--mr-fs-16);line-height:1.55;margin-top:2px}
.mr-rows li{display:flex;justify-content:space-between;gap:var(--mr-sp-3);padding:12px 0;border-bottom:1px solid var(--mr-line)}
.mr-rows li:last-child{border-bottom:0}
.mr-rows b{white-space:nowrap}
.mr-pol{display:grid;gap:var(--mr-sp-4)}
.mr-pol li{display:flex;gap:var(--mr-sp-3)}
.mr-pol .mr-icon{color:var(--mr-red)}
.mr-pol p{color:var(--mr-mute);font-size:var(--mr-fs-14)}
.mr-stack{display:grid;gap:var(--mr-sp-4);align-content:start}
.mr-block--ink{background:var(--mr-ink);color:var(--mr-on-ink);--mr-focus:#FFF6F3}
.mr-block--ink .mr-pol p{color:var(--mr-on-ink-mute)}
.mr-block--ink .mr-icon{color:var(--mr-red-on-ink)}
@media(min-width:768px){.mr-table{display:table}.mr-spec-list{display:none}}
@media(min-width:1024px){.mr-rate-blocks{grid-template-columns:minmax(0,7fr) minmax(0,5fr);align-items:stretch}.mr-checks.mr-two{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mr-sp-4) var(--mr-sp-5)}}

/* Requirements */
.mr-req-grid{display:grid;gap:var(--mr-sp-6)}
.mr-req li{display:grid;grid-template-columns:minmax(56px,auto) minmax(0,1fr);gap:var(--mr-sp-4);padding-block:var(--mr-sp-4);border-top:1px solid var(--mr-line-ink)}
.mr-req li:last-child{border-bottom:1px solid var(--mr-line-ink)}
.mr-req-n{font-family:var(--mr-font-display),Arial,sans-serif;font-weight:900;font-size:clamp(2.4rem,7vw,4rem);line-height:1;color:var(--mr-red-on-ink);letter-spacing:-.04em}
.mr-req h3{font-size:var(--mr-fs-20);margin-bottom:var(--mr-sp-2);color:var(--mr-on-ink)}
.mr-req p{color:var(--mr-on-ink-mute);max-width:62ch}
@media(min-width:1024px){.mr-req-grid{grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:var(--mr-sp-7);align-items:start}.mr-req-side{position:sticky;top:calc(var(--mr-nav-h) + var(--mr-sp-4))}.mr-req-side .mr-sh{margin-bottom:0}.mr-req li{grid-template-columns:96px minmax(0,1fr)}}

/* Why */
.mr-why-grid{display:grid;gap:var(--mr-sp-5);align-items:start}
.mr-why-photo{position:relative;min-width:0}
.mr-why-img{aspect-ratio:16/11;border-radius:var(--mr-r-md)}
.mr-why-badge{position:absolute;left:var(--mr-sp-3);bottom:var(--mr-sp-3);display:flex;align-items:center;gap:var(--mr-sp-2);background:var(--mr-paper);color:var(--mr-on-light);padding:10px var(--mr-sp-3);border-left:4px solid var(--mr-red);box-shadow:var(--mr-sh-1);z-index:2}
.mr-why-badge-n{font-family:var(--mr-font-display),Arial,sans-serif;font-weight:900;font-size:1.6rem;line-height:1;color:var(--mr-red);letter-spacing:-.03em}
.mr-why-badge b{display:block;font-family:var(--mr-font-display),Arial,sans-serif;font-size:var(--mr-fs-12);line-height:1.2}
.mr-why-badge div span{font-size:var(--mr-fs-12);color:var(--mr-mute)}
.mr-reasons{display:grid;gap:var(--mr-sp-3)}
.mr-reason{display:grid;gap:var(--mr-sp-2);background:var(--mr-paper);color:var(--mr-on-light);border:1px solid var(--mr-line);border-left:4px solid var(--mr-red);border-radius:var(--mr-r-sm);padding:var(--mr-sp-4);min-width:0;transition:transform var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease)}
.mr-reason:hover{transform:translateY(-2px);box-shadow:var(--mr-sh-1)}
.mr-reason-top{display:flex;align-items:center;gap:var(--mr-sp-2);margin-bottom:var(--mr-sp-1)}
.mr-reason-ico{width:38px;height:38px;display:grid;place-items:center;flex:none;background:rgba(181,14,14,.1);color:var(--mr-red);border-radius:2px}
.mr-reason h3{font-size:var(--mr-fs-20);line-height:1.15}
.mr-reason-good{display:flex;align-items:flex-start;gap:var(--mr-sp-2);font-size:var(--mr-fs-14);font-weight:600;line-height:1.5;color:var(--mr-on-light)}
.mr-reason-good .mr-icon{color:var(--mr-red);flex:none;margin-top:2px}
.mr-reason-bad{display:flex;align-items:flex-start;gap:var(--mr-sp-2);font-size:var(--mr-fs-12);line-height:1.5;color:var(--mr-mute);border-top:1px dashed var(--mr-line);padding-top:var(--mr-sp-2)}
.mr-reason-bad .mr-icon{color:#A99B97;flex:none;margin-top:2px}
.mr-reason-bad b{font-weight:700;color:#6B5C59}
@media(min-width:900px){
  .mr-why-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--mr-sp-6)}
  .mr-why-photo{position:sticky;top:calc(var(--mr-nav-h) + var(--mr-sp-4))}
  .mr-why-img{aspect-ratio:4/5}
}

/* How it works */
.mr-steps{display:grid;gap:var(--mr-sp-4);counter-reset:mr-step}
.mr-step{position:relative;display:flex;flex-direction:column;gap:var(--mr-sp-3);background:var(--mr-paper);border:1px solid var(--mr-line);border-radius:var(--mr-r-md);padding:var(--mr-sp-5);min-width:0;overflow:hidden;transition:border-color var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease),transform var(--mr-t) var(--mr-ease)}
.mr-step::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--mr-line);transition:background-color var(--mr-t) var(--mr-ease)}
.mr-step:hover{border-color:rgba(181,14,14,.4);box-shadow:var(--mr-sh-2);transform:translateY(-4px)}
.mr-step:hover::before{background:var(--mr-red)}
.mr-step-top{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--mr-sp-3)}
.mr-step-n{font-family:var(--mr-font-display),Arial,sans-serif;font-weight:900;font-size:clamp(2.6rem,6vw,3.6rem);line-height:.85;letter-spacing:-.05em;color:var(--mr-red)}
.mr-step-ico{width:48px;height:48px;display:grid;place-items:center;flex:none;background:var(--mr-red);color:var(--mr-on-red);border-radius:2px;transform:skewX(-10deg);box-shadow:0 8px 18px rgba(181,14,14,.28)}
.mr-step-ico .mr-icon{transform:skewX(10deg)}
.mr-step h3{font-size:var(--mr-fs-20);line-height:1.15}
.mr-step p{color:var(--mr-mute);font-size:var(--mr-fs-14);line-height:1.6;max-width:44ch}
.mr-step-foot{display:flex;align-items:center;gap:var(--mr-sp-2);margin-top:auto;padding-top:var(--mr-sp-3);border-top:1px solid var(--mr-line);font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-12);letter-spacing:.12em;text-transform:uppercase;color:var(--mr-red)}
@media(min-width:768px){.mr-steps{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mr-sp-5)}}
@media(min-width:1024px){.mr-steps{grid-template-columns:repeat(4,minmax(0,1fr))}}

/* About */
.mr-about{padding:0;background:var(--mr-paper);color:var(--mr-on-light)}
.mr-photoband{position:relative;isolation:isolate;background:var(--mr-ink);color:var(--mr-on-ink);padding-block:var(--mr-sec)}
.mr-photoband .mr-frame{position:absolute;inset:0;z-index:-2;background:var(--mr-ink)}
.mr-photoband::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(20,16,16,.94) 0%,rgba(20,16,16,.82) 55%,rgba(20,16,16,.6) 100%)}
.mr-about-copy{display:grid;gap:var(--mr-sp-4);max-width:62ch}
.mr-about-copy p{color:var(--mr-on-ink);font-size:var(--mr-fs-16)}
.mr-about-copy h3{font-size:var(--mr-fs-20);color:var(--mr-on-ink)}
.mr-about-pair{display:grid;gap:var(--mr-sp-4);margin-top:var(--mr-sp-2)}
.mr-about-pair div{border-left:4px solid var(--mr-hi);padding-left:var(--mr-sp-3)}
.mr-about-pair p{color:var(--mr-on-ink-mute);font-size:var(--mr-fs-14)}
.mr-stats{background:var(--mr-paper);color:var(--mr-on-light);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));box-shadow:var(--mr-sh-2);border-top:4px solid var(--mr-red)}
.mr-stat{padding:var(--mr-sp-4);border-bottom:1px solid var(--mr-line);display:grid;gap:var(--mr-sp-2);align-content:start}
.mr-stat:nth-child(even){border-left:1px solid var(--mr-line)}
.mr-stat:nth-last-child(-n+2){border-bottom:0}
.mr-stat b{display:block;font-family:var(--mr-font-display),Arial,sans-serif;font-weight:900;font-size:clamp(2.4rem,7vw,3.9rem);line-height:1;color:var(--mr-red);letter-spacing:-.03em}
.mr-stat > span:last-child{font-size:var(--mr-fs-16);font-weight:600;color:var(--mr-mute);line-height:1.35}
.mr-stats-wrap{padding-block:var(--mr-sp-5) var(--mr-sec)}
@media(min-width:1024px){
  .mr-stats-wrap{margin-top:calc(-1 * var(--mr-sp-7));position:relative;z-index:var(--mr-z-raised);padding-block:0 var(--mr-sec)}
  .mr-photoband{padding-bottom:calc(var(--mr-sec) + var(--mr-sp-7))}
  .mr-stats{grid-template-columns:repeat(4,minmax(0,1fr))}
  .mr-stat{border-bottom:0;padding:var(--mr-sp-5)}
  .mr-stat+.mr-stat{border-left:1px solid var(--mr-line)}
  .mr-about-pair{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* Customer photo proof */
.mr-gal{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mr-sp-3)}
.mr-gal-item{position:relative;margin:0;min-width:0;border:1px solid var(--mr-line);border-radius:var(--mr-r-md);overflow:hidden;background:var(--mr-tint);transition:transform var(--mr-t) var(--mr-ease),box-shadow var(--mr-t) var(--mr-ease),border-color var(--mr-t) var(--mr-ease)}
.mr-gal-item .mr-frame{aspect-ratio:3/4;border-radius:0}
.mr-gal-item .mr-photo::after{background:linear-gradient(180deg,rgba(20,16,16,0) 62%,rgba(20,16,16,.5) 100%);mix-blend-mode:normal}
.mr-gal-item .mr-photo img{filter:none}
.mr-gal-item .mr-frame img{transition:transform 500ms var(--mr-ease)}
.mr-gal-item:hover{transform:translateY(-4px);box-shadow:var(--mr-sh-2);border-color:var(--mr-red)}
.mr-gal-item:hover .mr-frame img{transform:scale(1.05)}
.mr-gal-note{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--mr-sp-3);margin-top:var(--mr-sp-5);padding-top:var(--mr-sp-4);border-top:1px solid var(--mr-line)}
.mr-gal-note p{color:var(--mr-mute);font-size:var(--mr-fs-14);max-width:52ch}
@media(min-width:768px){.mr-gal{grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--mr-sp-4)}}

/* FAQ */
.mr-faq{display:grid;justify-items:stretch}
.mr-faq .mr-sh{margin:0 auto var(--mr-sp-6);max-width:62ch}
.mr-acc{width:100%;max-width:880px;margin-inline:auto;border-top:2px solid var(--mr-on-light)}
.mr-acc-item{border-bottom:1px solid var(--mr-line)}
.mr-acc-btn{position:relative;width:100%;display:flex;justify-content:center;align-items:center;min-height:64px;padding:var(--mr-sp-4) 64px;text-align:center;background:var(--mr-paper);color:var(--mr-on-light);font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-20);line-height:1.3;transition:background-color var(--mr-t) var(--mr-ease),color var(--mr-t) var(--mr-ease)}
.mr-acc-btn:hover{background:var(--mr-tint);color:var(--mr-on-light)}
.mr-acc-btn[aria-expanded="true"]{background:var(--mr-tint);color:var(--mr-red)}
.mr-acc-btn .mr-icon{position:absolute;right:var(--mr-sp-4);top:50%;color:var(--mr-red);transform:translateY(-50%);transition:transform var(--mr-t) var(--mr-ease)}
.mr-acc-btn[aria-expanded="true"] .mr-icon{transform:translateY(-50%) rotate(45deg)}
.mr-acc-p{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--mr-t) var(--mr-ease)}
.mr-acc-p[data-open="true"]{grid-template-rows:1fr}
.mr-acc-p>div{overflow:hidden;min-height:0}
.mr-acc-p p{padding:0 var(--mr-sp-4) var(--mr-sp-4);margin-inline:auto;text-align:center;color:var(--mr-mute);max-width:64ch}
.mr-faq-note{margin-top:var(--mr-sp-5);display:flex;justify-content:center}

/* Contact */
.mr-contact{display:grid;gap:var(--mr-sp-5);align-items:stretch}
.mr-form{background:var(--mr-paper);color:var(--mr-on-light);padding:var(--mr-sp-5);border:1px solid var(--mr-line);border-top:4px solid var(--mr-red);display:grid;gap:var(--mr-sp-3);align-content:start;min-width:0}
.mr-form-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--mr-sp-2);padding-bottom:var(--mr-sp-2);border-bottom:1px solid var(--mr-line)}
.mr-form h3{font-size:var(--mr-fs-28);line-height:1.1}
.mr-form-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;background:rgba(181,14,14,.08);border:1px solid rgba(181,14,14,.25);color:var(--mr-red);font-size:var(--mr-fs-12);font-weight:700}
.mr-form-g{display:grid;gap:var(--mr-sp-3)}
.mr-field{display:grid;gap:6px}
.mr-field label{font-weight:700;font-size:var(--mr-fs-14);color:var(--mr-on-light)}
.mr-field input,.mr-field select,.mr-field textarea{width:100%;min-height:48px;padding:10px var(--mr-sp-3);background:var(--mr-paper);color:var(--mr-on-light);border:2px solid var(--mr-field);border-radius:2px;transition:border-color var(--mr-t) var(--mr-ease)}
.mr-field textarea{min-height:128px;resize:vertical}
.mr-field input::placeholder,.mr-field textarea::placeholder{color:#6B5C59;opacity:1}
.mr-field option{background:#FFFFFF;color:#1A1212}
.mr-field input:hover,.mr-field select:hover,.mr-field textarea:hover{border-color:var(--mr-on-light)}
.mr-field input:focus-visible,.mr-field select:focus-visible,.mr-field textarea:focus-visible{outline:3px solid var(--mr-focus);outline-offset:2px;border-color:var(--mr-red)}
.mr-form-info{margin-top:var(--mr-sp-2);padding-top:var(--mr-sp-4);border-top:2px solid var(--mr-line);display:grid;gap:var(--mr-sp-3)}
.mr-form-info-h{display:flex;align-items:center;gap:var(--mr-sp-2);font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-14);letter-spacing:.08em;text-transform:uppercase;color:var(--mr-red)}
.mr-form-info-grid{display:grid;gap:var(--mr-sp-3)}
.mr-form-info-i{display:flex;gap:var(--mr-sp-2);align-items:flex-start;min-width:0}
.mr-form-info-i .mr-icon{color:var(--mr-red);margin-top:3px}
.mr-form-info-i b{display:block;font-family:var(--mr-font-display),Arial,sans-serif;font-size:var(--mr-fs-12);letter-spacing:.06em;text-transform:uppercase;color:var(--mr-mute)}
.mr-form-info-i span,.mr-form-info-i a{color:var(--mr-on-light);font-size:var(--mr-fs-14);font-weight:500;overflow-wrap:anywhere;line-height:1.45;display:block}
.mr-form-info-i a:hover{color:var(--mr-red)}
.mr-side{order:2;display:flex;flex-direction:column;min-width:0;background:var(--mr-ink);color:var(--mr-on-ink);--mr-focus:#FFF6F3;border-radius:var(--mr-r-md);overflow:hidden;box-shadow:var(--mr-sh-2)}
.mr-side-photo{position:relative}
.mr-contact-photo{aspect-ratio:16/10;border-radius:0}
.mr-side-tag{position:absolute;left:var(--mr-sp-3);bottom:var(--mr-sp-3);display:inline-flex;align-items:center;gap:6px;background:var(--mr-red);color:var(--mr-on-red);padding:7px 12px;font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-12);letter-spacing:.08em;text-transform:uppercase}
.mr-side-body{display:grid;gap:var(--mr-sp-2);padding:var(--mr-sp-4) var(--mr-sp-4) 0}
.mr-side-h{display:flex;align-items:center;gap:var(--mr-sp-2);font-family:var(--mr-font-display),Arial,sans-serif;font-weight:800;font-size:var(--mr-fs-14);letter-spacing:.1em;text-transform:uppercase;color:var(--mr-red-on-ink)}
.mr-side-txt{color:var(--mr-on-ink-mute);font-size:var(--mr-fs-14);line-height:1.5}
.mr-side .mr-socials{padding:var(--mr-sp-3) var(--mr-sp-4)}
.mr-side .mr-map{height:auto;flex:1;min-height:280px;margin-top:var(--mr-sp-3);border:0;border-top:1px solid var(--mr-line-ink);border-radius:0;box-shadow:none}
.mr-map{position:relative;isolation:isolate;z-index:var(--mr-z-base);height:360px;border-radius:var(--mr-r-md);overflow:hidden;border:1px solid var(--mr-line);box-shadow:var(--mr-sh-1);background:var(--mr-tint)}
.mr-root .mr-tiles{filter:grayscale(.55) sepia(.2) hue-rotate(-15deg) contrast(1.05)}
.mr-root .leaflet-container{font-family:var(--mr-font-body),system-ui,sans-serif;background:var(--mr-tint)}
.mr-root .leaflet-popup-content-wrapper{background:#FFFFFF;color:#1A1212;border-radius:4px}
.mr-root .leaflet-popup-content{color:#1A1212;margin:12px 14px;font-size:14px}
.mr-root .leaflet-popup-tip{background:#FFFFFF}
.mr-root .mr-pin{background:none;border:0}
.mr-socials{display:flex;gap:var(--mr-sp-2)}
.mr-soc{width:44px;height:44px;display:grid;place-items:center;background:var(--mr-red);color:var(--mr-on-red);border-radius:2px;transition:background-color var(--mr-t) var(--mr-ease),transform var(--mr-t) var(--mr-ease)}
.mr-root a.mr-soc{color:var(--mr-on-red)}
.mr-soc:hover,.mr-root a.mr-soc:hover{background:var(--mr-red-hover);color:var(--mr-on-red);transform:translateY(-2px)}
@media(min-width:560px){.mr-form-info-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:768px){.mr-form-g.two{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:1024px){
  .mr-contact{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}
  .mr-side{order:-1}
  .mr-form{padding:var(--mr-sp-6)}
}

/* Footer */
.mr-footer{background:var(--mr-ink);color:var(--mr-on-ink);padding-block:var(--mr-sp-7) var(--mr-sp-4);--mr-focus:#FFF6F3}
.mr-foot{display:grid;gap:var(--mr-sp-6)}
.mr-foot-l{display:grid;gap:var(--mr-sp-3);justify-items:start}
.mr-foot-logo{background:var(--mr-paper);padding:6px;border-radius:var(--mr-r-sm)}
.mr-foot-logo img{width:96px;height:96px;object-fit:contain}
.mr-foot-l p,.mr-foot-l li{color:var(--mr-on-ink-mute);font-size:var(--mr-fs-14)}
.mr-foot-l li{display:flex;gap:var(--mr-sp-2);align-items:flex-start}
.mr-foot-l .mr-icon{color:var(--mr-red-on-ink);margin-top:3px}
.mr-footer a{color:var(--mr-on-ink-mute);transition:color var(--mr-t) var(--mr-ease)}
.mr-footer a:hover{color:var(--mr-on-ink)}
.mr-foot-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--mr-sp-4)}
.mr-foot-links h4{font-size:var(--mr-fs-14);color:var(--mr-on-ink);margin-bottom:var(--mr-sp-3)}
.mr-foot-links a{display:flex;align-items:center;min-height:36px;font-size:var(--mr-fs-14)}
.mr-copy{margin-top:var(--mr-sp-6);padding-top:var(--mr-sp-4);border-top:1px solid var(--mr-line-ink);display:flex;flex-wrap:wrap;gap:var(--mr-sp-2) var(--mr-sp-4);justify-content:space-between;font-size:var(--mr-fs-12);color:var(--mr-on-ink-mute)}
@media(min-width:1024px){.mr-foot{grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:var(--mr-sp-8)}.mr-foot-links{grid-template-columns:repeat(3,minmax(0,1fr))}}

@media(prefers-reduced-motion:reduce){
  .mr-root *,.mr-root *::before,.mr-root *::after{animation:none!important;transition-duration:1ms!important;transition-delay:0ms!important;scroll-behavior:auto!important}
  .mr-js .mr-reveal:not(.mr-in),.mr-js:not(.mr-go) .mr-hero-a{opacity:1;transform:none}
  .mr-js:not(.mr-go) .mr-line>span{transform:none}
  .mr-load-bar{display:none}
  .mr-card:hover,.mr-btn:hover,.mr-step:hover{transform:none}
  .mr-btn--primary:hover,.mr-btn--secondary:hover{transform:skewX(-10deg)}
}
`;

// ===== DATA =====
type Cat = "Scooter" | "Underbone" | "Big Bike";

interface Rate {
  day: number;
  week: number;
  month: number;
  deposit: number;
}
interface Bike {
  id: string;
  name: string;
  cat: Cat;
  cc: number;
  trans: string;
  fuel: string;
  blurb: string;
  best: string;
  feats: string;
}

const CATS: Record<Cat, Rate> = {
  Scooter: { day: 600, week: 3780, month: 13800, deposit: 3000 },
  Underbone: { day: 500, week: 3150, month: 11500, deposit: 3000 },
  "Big Bike": { day: 1800, week: 11340, month: 41500, deposit: 10000 },
};

const BIKES: Bike[] = [
  { id: "bike-1", name: "City Scooter 125", cat: "Scooter", cc: 125, trans: "Automatic", fuel: "Gasoline", blurb: "Light, easy to park and thrifty on fuel. Made for errands, commutes and short city days.", best: "City commutes", feats: "Under-seat storage, USB charger" },
  { id: "bike-2", name: "Touring Scooter 155", cat: "Scooter", cc: 155, trans: "Automatic", fuel: "Gasoline", blurb: "A bigger engine and a longer seat. Comfortable for two on day trips outside Manila.", best: "Two-up day trips", feats: "ABS, large storage, phone holder" },
  { id: "bike-3", name: "Underbone 115", cat: "Underbone", cc: 115, trans: "4-speed manual", fuel: "Gasoline", blurb: "The classic Philippine all-rounder. Sturdy, simple and easy on the wallet.", best: "Budget weekly rides", feats: "Rear rack, kick and electric start" },
  { id: "bike-4", name: "Manual Underbone 150", cat: "Underbone", cc: 150, trans: "6-speed manual", fuel: "Gasoline", blurb: "More pull on highways and hills while keeping the light, nimble underbone feel.", best: "Provincial roads", feats: "Disc brakes, digital dash" },
  { id: "bike-5", name: "Adventure Bike 250", cat: "Big Bike", cc: 250, trans: "6-speed manual", fuel: "Gasoline", blurb: "Upright seating and long-travel suspension for mountain roads and long weekends.", best: "Weekend road trips", feats: "ABS, windscreen, top box mount" },
  { id: "bike-6", name: "Road Bike 400", cat: "Big Bike", cc: 400, trans: "6-speed manual", fuel: "Gasoline", blurb: "Smooth, stable power for experienced riders who want a big-bike weekend.", best: "Experienced riders", feats: "ABS, slipper clutch, LED lights" },
];

const NAV = [
  { label: "Home", id: "mr-home" },
  { label: "Our Motorcycles", id: "mr-fleet" },
  { label: "Rates & Requirements", id: "mr-rates" },
  { label: "How It Works", id: "mr-how" },
  { label: "About Us", id: "mr-about" },
  { label: "Contact", id: "mr-contact" },
];

const CONTACT = {
  name: "Anaia's Motorcycle Rental",
  address: "Alabang-Zapote Road, Las Piñas City, Metro Manila",
  phone: "+63 917 000 0000",
  email: "hello@anaiasrental.ph",
  hours: "Daily, 8 AM to 8 PM",
};

const INCLUSIONS = [
  { t: "Helmet for every rider", d: "Every rider gets a standard-quality helmet that is cleaned, checked for cracks and fitted before each handover, so you can ride protected from the very first kilometer." },
  { t: "Basic roadside assistance", d: "If a tire goes flat, the battery dies or something small breaks down, just call the shop. We help you sort it out or arrange the nearest trusted mechanic along your route." },
  { t: "200 km per day", d: "Each rental day includes 200 km of riding, plenty for city errands or a Tagaytay day trip. Extra kilometers are only PHP 5 each, and weekly or monthly rentals keep the same daily allowance." },
  { t: "Phone holder", d: "A sturdy phone holder is mounted on the handlebar so you can follow directions, take calls at stoplights and keep both hands on the grips while you explore." },
  { t: "Rain gear", d: "A jacket and pants set is packed in the storage box, ready for sudden afternoon downpours. Slide it on, stay dry and keep going without losing a day of your trip." },
  { t: "OR/CR copy and walkthrough", d: "You get a copy of the official registration and a short walkthrough at pickup covering the controls, lights, fuel level and what to do if you need help on the road." },
];

const ADDONS = [
  { t: "Extra helmet", p: "PHP 100 / day" },
  { t: "Top box", p: "PHP 150 / day" },
  { t: "Delivery or pickup, within Las Piñas, Parañaque and Muntinlupa", p: "PHP 300 / way" },
  { t: "Early pickup before 8 AM", p: "PHP 200" },
];

const REQS = [
  { t: "Valid driver's license", d: "A professional or non-professional license valid for motorcycles, held for at least one year. Renters must be 21 or older for scooters and underbones, and 23 or older for big bikes." },
  { t: "Government-issued ID", d: "Bring one valid ID with your photo and address, such as a UMID, passport, PhilSys ID or postal ID. We take a photo for our records." },
  { t: "Passport for foreign guests", d: "Foreign renters show a passport and a home-country license. An International Driving Permit is needed if your license is not in English." },
  { t: "Security deposit", d: "PHP 3,000 for scooters and underbones, PHP 10,000 for big bikes. It is refunded in full on return after a quick inspection, usually within the same day." },
  { t: "Accepted payments", d: "Cash, GCash, Maya and bank transfer. The rental fee is paid at pickup, along with the deposit." },
  { t: "Return condition", d: "Return the bike on time, with the same fuel level, no new damage and all accessories. Report any drop or scratch right away so we can sort it out." },
];

const COMPARE: { topic: string; a: string; b: string; icon: IconName }[] = [
  { topic: "Affordable rates", a: "Daily, weekly and monthly rates posted up front", b: "Prices change depending on who answers", icon: "card" },
  { topic: "Well-maintained motorcycles", a: "Oil, brakes and tires checked between rentals", b: "Bikes handed over as they are", icon: "wrench" },
  { topic: "Easy process", a: "One inquiry, one confirmation, one pickup", b: "Long forms and endless back-and-forth", icon: "check" },
  { topic: "Flexible rental options", a: "One day to one month, extend by message", b: "Fixed packages only", icon: "calendar" },
  { topic: "Customer support", a: "Call or message the shop while you ride", b: "A ticket queue after hours", icon: "phone" },
];

const STEPS: { t: string; d: string; icon: IconName }[] = [
  { t: "Choose your motorcycle", d: "Browse the fleet and pick a bike that fits your route, your license and your budget.", icon: "gauge" },
  { t: "Send us an inquiry", d: "Tell us the bike and your dates using the inquiry form, or call the shop directly.", icon: "mail" },
  { t: "Confirm details with the shop", d: "We reply with the final rate, add-ons and what to bring. Nothing is charged online.", icon: "phone" },
  { t: "Pick up your motorcycle", d: "Show your license and ID, pay the deposit, do a quick walkthrough and take the keys.", icon: "key" },
];

const STATS: { to: number; dec: number; suf: string; l: string }[] = [
  { to: 14, dec: 0, suf: "", l: "Bikes in the fleet" },
  { to: 2400, dec: 0, suf: "+", l: "Happy renters" },
  { to: 6, dec: 0, suf: "", l: "Years operating" },
  { to: 4.9, dec: 1, suf: "", l: "Average rating" },
];

const FAQS = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Bring your passport and a valid home-country license. If it is not in English, you also need an International Driving Permit." },
  { q: "What happens if the bike breaks down?", a: "Call the shop right away. For breakdowns that are not caused by misuse, we send help within Metro Manila or swap the bike. Outside the metro, we coordinate the nearest mechanic and cover approved repair costs." },
  { q: "Can I take the motorcycle on a ferry?", a: "Short ferry crossings such as Batangas to Mindoro are allowed with prior approval, so message us the route and dates first. Ferry fares and roll-on fees are paid by the renter." },
  { q: "What if I return the bike late?", a: "There is a 30-minute grace period. After that, a late fee of PHP 150 per hour applies, capped at the full daily rate. If you need more time, message us before your return time to extend." },
  { q: "Is there a mileage limit?", a: "Each rental day includes 200 km. Extra kilometers are PHP 5 each, checked against the odometer at return." },
  { q: "How do I get my deposit back?", a: "Return the bike with the same fuel level and no new damage. We inspect it with you, then refund the full deposit in cash or by GCash, usually within the same day." },
  { q: "Do I pay anything online?", a: "No. Inquiries are for information only. You confirm the details with the shop and pay at pickup." },
];

// ===== HELPERS AND HOOKS =====
const fmt = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const php = (n: number): string => `PHP ${fmt(n)}`;
const off = (r: Rate, k: "week" | "month"): number => Math.round(100 - (r[k] / (r.day * (k === "week" ? 7 : 30))) * 100);

function reduced(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function goTo(e: MouseEvent<HTMLAnchorElement>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
}

function useInView<T extends HTMLElement>(ref: RefObject<T | null>): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((x) => x.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

// ===== ICONS =====
type IconName = "helmet" | "key" | "fuel" | "card" | "calendar" | "pin" | "wrench" | "shield" | "phone" | "mail" | "clock" | "check" | "cross" | "arrow" | "menu" | "close" | "star" | "left" | "right" | "plus" | "fb" | "ig" | "gauge";

const ICONS: Record<IconName, ReactNode> = {
  helmet: <path d="M3 14a9 9 0 0 1 18 0v4a1 1 0 0 1-1 1H9a6 6 0 0 1-6-5zM10 11h11" />,
  key: (<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l3 3M14 9l2 2" /></>),
  fuel: <path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3M7 8h4" />,
  card: <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM6 10h5M6 14h3M15 10h3v4h-3z" />,
  calendar: <path d="M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4" />,
  pin: (<><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  wrench: <path d="M20 7.5a4.5 4.5 0 0 1-6 4.2L6.5 19a2 2 0 0 1-3-3l7.3-7.5A4.5 4.5 0 0 1 15 3l-3 3 3 3z" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 7l9 6 9-6" />,
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  check: <path d="M4 12.5l5 5L20 6.5" />,
  cross: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  star: <path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z" fill="currentColor" />,
  left: <path d="M15 5l-7 7 7 7" />,
  right: <path d="M9 5l7 7-7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  fb: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" />,
  ig: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>),
  gauge: <path d="M4 17a8 8 0 1 1 16 0M12 17l4-6M7 17h.01M17 17h.01M12 9v.01" />,
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg className="mr-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

// ===== SMALL HELPERS =====
// Reveal: fades content in once on scroll. Hidden state exists only after JS adds .mr-js to the root.
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return (
    <div ref={ref} className={`mr-reveal ${seen ? "mr-in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

// Counter: animated number that settles on its final value.
function Counter({ to, dec, suf }: { to: number; dec: number; suf: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref);
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!seen || reduced()) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - t0) / 1200, 1);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref}>{dec ? v.toFixed(dec) : fmt(Math.round(v))}{suf}</span>;
}

// Frame: image with aspect frame, palette fallback and labeled error placeholder.
function Frame({ img, alt, kind = "photo", className = "", eager = false }: { img: ImgRef; alt: string; kind?: "photo" | "fleet"; className?: string; eager?: boolean }) {
  const [bad, setBad] = useState(false);
  const extra = eager ? ({ fetchPriority: "high" } as object) : {};
  return (
    <div className={`mr-frame ${kind === "photo" ? "mr-photo" : "mr-fleet"} ${className}`}>
      {bad ? (
        <div className="mr-fallback" role="img" aria-label={alt}>
          <Icon name="pin" />
          <span>{img.label}</span>
        </div>
      ) : (
        <img src={img.url} alt={alt} width={1200} height={900} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setBad(true)} {...extra} />
      )}
    </div>
  );
}

function Logo({ className, size }: { className?: string; size: number }) {
  const [bad, setBad] = useState(false);
  if (bad) return <span className="mr-logo-link">Anaia&rsquo;s</span>;
  return <img className={className} src={LOGO.url} alt="Anaia's Motorcycle Rental logo" width={size} height={size} decoding="async" onError={() => setBad(true)} />;
}

function Btn({ href, v = "primary", children }: { href: string; v?: "primary" | "secondary" | "link"; children: ReactNode }) {
  return (
    <a className={`mr-btn mr-btn--${v}`} href={href} onClick={(e) => goTo(e, href.slice(1))}>
      <span>{children}</span>
    </a>
  );
}

// SectionHeader: one header with four layouts (left, split, stacked) used across sections.
function SectionHeader({ label, title, intro, layout = "left" }: { label: string; title: string; intro?: string; layout?: "left" | "split" | "stacked" }) {
  return (
    <div className={`mr-sh mr-sh--${layout}`}>
      <p className="mr-eyebrow">
        <span className="mr-slash" aria-hidden="true" />
        {label}
      </p>
      <h2 className="mr-h2">{title}</h2>
      {intro ? <p className="mr-intro">{intro}</p> : null}
    </div>
  );
}

// ===== LOADER =====
// Full-viewport brand loader. Min 1.2s, max 3s, fades out and is removed from the DOM.
function Loader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"run" | "out" | "gone">("run");
  useEffect(() => {
    let minDone = false;
    let loaded = false;
    let finished = false;
    const timers: number[] = [];
    const finish = () => {
      if (finished) return;
      finished = true;
      setPhase("out");
      timers.push(
        window.setTimeout(() => {
          setPhase("gone");
          onDone();
        }, 340)
      );
    };
    const check = () => {
      if (minDone && loaded) finish();
    };
    const onLoad = () => {
      loaded = true;
      check();
    };
    timers.push(window.setTimeout(() => { minDone = true; check(); }, 1200));
    timers.push(window.setTimeout(finish, 3000));
    if (document.readyState === "complete") loaded = true;
    else window.addEventListener("load", onLoad);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", onLoad);
    };
  }, [onDone]);
  if (phase === "gone") return null;
  return (
    <div className="mr-loader" data-out={phase === "out"} role="status" aria-live="polite" aria-label="Loading Anaia's Motorcycle Rental">
      <Logo size={180} />
      <div className="mr-load-bar" aria-hidden="true"><i /></div>
      <p className="mr-load-txt">Getting your ride ready</p>
    </div>
  );
}

// ===== NAV =====
// Sticky white bar with compacting height, scroll progress hairline and a slide-out mobile menu.
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barRef.current?.style.setProperty("--mr-p", String(max > 0 ? Math.min(window.scrollY / max, 1) : 0));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a,button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="mr-nav" data-scrolled={scrolled} ref={barRef}>
      <div className="mr-wrap mr-nav-in">
        <a className="mr-logo-link" href="#mr-home" aria-label="Anaia's Motorcycle Rental, back to top" onClick={(e) => goTo(e, "mr-home")}>
          <Logo className="mr-logo" size={72} />
        </a>
        <nav className="mr-links" aria-label="Primary">
          {NAV.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => goTo(e, l.id)}>{l.label}</a>
          ))}
        </nav>
        <div className="mr-nav-cta"><Btn href="#mr-contact">Contact Us</Btn></div>
        <button ref={burgerRef} className="mr-burger" type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Icon name="menu" />
        </button>
      </div>
      <div className="mr-progress" aria-hidden="true"><i /></div>
      <div className="mr-menu" data-open={open}>
        <div className="mr-menu-bg" onClick={() => setOpen(false)} />
        <div className="mr-panel" ref={panelRef} role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mr-panel-top">
            <span className="mr-load-txt">Menu</span>
            <button ref={closeRef} className="mr-close" type="button" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="close" /></button>
          </div>
          <nav aria-label="Mobile">
            {NAV.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => { setOpen(false); goTo(e, l.id); }}>{l.label}</a>
            ))}
          </nav>
          <a className="mr-btn mr-btn--primary" href="#mr-contact" onClick={(e) => { setOpen(false); goTo(e, "mr-contact"); }}><span>Contact Us</span></a>
        </div>
      </div>
    </header>
  );
}

// ===== HERO =====
// Full-bleed photo hero with a dark veil and a centered brand headline.
function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches || reduced()) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--mr-py", String(Math.min(window.scrollY, 700))));
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  const a = (d: number): CSSProperties => ({ "--d": `${d}ms` } as CSSProperties);
  return (
    <section className="mr-hero" id="mr-home" ref={ref} aria-label="Anaia's Motorcycle Rental">
      <Frame img={SITE_IMAGES.hero} className="mr-hero-bg" eager alt="Rider on a motorcycle along a city street at night" />
      <div className="mr-hero-veil" aria-hidden="true" />
      <div className="mr-wrap mr-hero-main">
        <div className="mr-hero-copy">
          <p className="mr-eyebrow mr-hero-a" style={a(0)}><span className="mr-slash" aria-hidden="true" />Motorcycle rental in Las Piñas</p>
          <h1 className="mr-h1">
            <span className="mr-line mr-h1-name" style={{ "--i": 0 } as CSSProperties}><span><span className="mr-h1-ana">ANA</span>IA&rsquo;S</span></span>
            <span className="mr-line" style={{ "--i": 1 } as CSSProperties}><span><em className="mr-hl">Motorcycle Rental</em></span></span>
          </h1>
          <p className="mr-hero-sub mr-hero-a" style={a(220)}>Clean bikes. Fair rates. <mark className="mr-mark">Keys at 8 AM.</mark></p>
          <p className="mr-hero-desc mr-hero-a" style={a(260)}>Self-drive and with-driver rentals for tourists, families, and business travelers. Insurance included, deposit refunded at return, and a bike ready when you arrive.</p>
          <div className="mr-ctas mr-hero-a" style={a(350)}>
            <Btn href="#mr-fleet">View Our Motorcycles <Icon name="arrow" size={20} /></Btn>
            <Btn href="#mr-rates" v="secondary">Rates &amp; Requirements</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== FLEET =====
// One bike per row: wide, short cards with the photo on the left and details on the right.
function BikeCard({ bike }: { bike: Bike }) {
  const [open, setOpen] = useState(false);
  const r = CATS[bike.cat];
  const id = `mr-det-${bike.id}`;
  return (
    <article className="mr-card">
      <div className="mr-fleetbox mr-card-stage">
        <Frame img={MOTORCYCLE_IMAGES[bike.id]} kind="fleet" alt={`${bike.name}, ${bike.cat.toLowerCase()} for rent`} />
        <span className="mr-rate"><span>{php(r.day)}</span><small>/ day</small></span>
      </div>
      <div className="mr-card-body">
        <div className="mr-card-main">
          <h3>{bike.name}</h3>
          <ul className="mr-specs">
            <li><Icon name="gauge" size={18} />{bike.cc} cc</li>
            <li><Icon name="wrench" size={18} />{bike.trans}</li>
            <li><Icon name="fuel" size={18} />{bike.fuel}</li>
          </ul>
          <p className="mr-blurb">{bike.blurb}</p>
        </div>
        <div className="mr-det" id={id} data-open={open}>
          <div>
            <dl>
              <div><dt>Weekly rate</dt><dd>{php(r.week)}</dd></div>
              <div><dt>Monthly rate</dt><dd>{php(r.month)}</dd></div>
              <div><dt>Security deposit</dt><dd>{php(r.deposit)}</dd></div>
              <div><dt>Best for</dt><dd>{bike.best}</dd></div>
              <div><dt>Features</dt><dd>{bike.feats}</dd></div>
            </dl>
          </div>
        </div>
        <div className="mr-card-act">
          <button type="button" className="mr-btn mr-btn--ghost" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            <span>{open ? "Hide Details" : "View Details"}</span>
          </button>
          <Btn href="#mr-contact" v="primary">Ask About This Bike</Btn>
        </div>
      </div>
    </article>
  );
}

function Fleet() {
  const cats: string[] = ["All", ...Array.from(new Set(BIKES.map((b) => b.cat)))];
  const [cat, setCat] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const filtered = BIKES.filter((b) => cat === "All" || b.cat === cat);
  const LIMIT = 3;
  const shown = expanded ? filtered : filtered.slice(0, LIMIT);
  const remaining = filtered.length - LIMIT;
  return (
    <section className="mr-sec mr-tintbg" id="mr-fleet" aria-labelledby="mr-fleet-h">
      <div className="mr-wrap">
        <Reveal>
          <div className="mr-sh">
            <p className="mr-eyebrow"><span className="mr-slash" aria-hidden="true" />Our motorcycles</p>
            <h2 className="mr-h2" id="mr-fleet-h">Pick the bike that fits your route</h2>
            <p className="mr-intro">Six rental-ready bikes, from city scooters to weekend big bikes. Every rate includes a helmet, and every bike is checked between rentals.</p>
          </div>
        </Reveal>
        <div className="mr-filters" role="group" aria-label="Filter motorcycles by category">
          {cats.map((c) => (
            <button key={c} type="button" className="mr-fchip" aria-pressed={cat === c} onClick={() => { setCat(c); setExpanded(false); }}>{c}</button>
          ))}
        </div>
        <div className="mr-fleet-list" id="mr-fleet-list">
          {shown.map((b) => <BikeCard key={b.id} bike={b} />)}
        </div>
        {remaining > 0 ? (
          <div className="mr-fleet-more">
            <button
              type="button"
              className="mr-btn mr-btn--ghost"
              aria-expanded={expanded}
              aria-controls="mr-fleet-list"
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? "Show less" : `View more (${remaining})`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// ===== RATES =====
// Spec-sheet table (stacked list on mobile) plus inclusion, add-on and policy blocks.
function Rates() {
  const entries = Object.entries(CATS) as [Cat, Rate][];
  return (
    <section className="mr-sec mr-paper" id="mr-rates" aria-labelledby="mr-rates-h">
      <div className="mr-wrap">
        <Reveal>
          <div className="mr-sh mr-sh--left">
            <p className="mr-eyebrow"><span className="mr-slash" aria-hidden="true" />Rates and inclusions</p>
            <h2 className="mr-h2" id="mr-rates-h">Clear rates, posted up front</h2>
            <p className="mr-intro">Rates are per bike category, in Philippine pesos. Rent for a week and save about 10 percent, or for a month and save over 20 percent.</p>
          </div>
        </Reveal>
        <table className="mr-table">
          <caption className="mr-sr" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Rental rates by motorcycle category</caption>
          <thead>
            <tr><th scope="col">Category</th><th scope="col">Models</th><th scope="col">Daily</th><th scope="col">Weekly</th><th scope="col">Monthly</th><th scope="col">Deposit</th></tr>
          </thead>
          <tbody>
            {entries.map(([c, r]) => (
              <tr key={c}>
                <td><b style={{ fontSize: "1.25rem" }}>{c}</b></td>
                <td className="mr-models">{BIKES.filter((b) => b.cat === c).map((b) => b.name).join(", ")}</td>
                <td><b>{php(r.day)}</b></td>
                <td><b>{php(r.week)}</b><small>Save {off(r, "week")}%</small></td>
                <td><b>{php(r.month)}</b><small>Save {off(r, "month")}%</small></td>
                <td><b style={{ fontSize: "1.25rem" }}>{php(r.deposit)}</b></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mr-spec-list">
          {entries.map(([c, r]) => (
            <div className="mr-spec-card" key={c}>
              <h3>{c}</h3>
              <dl className="mr-spec-dl">
                <div><dt>Daily</dt><dd>{php(r.day)}</dd></div>
                <div><dt>Weekly <small>Save {off(r, "week")}%</small></dt><dd>{php(r.week)}</dd></div>
                <div><dt>Monthly <small>Save {off(r, "month")}%</small></dt><dd>{php(r.month)}</dd></div>
                <div><dt>Deposit</dt><dd>{php(r.deposit)}</dd></div>
              </dl>
            </div>
          ))}
        </div>
        <div className="mr-rate-blocks">
          <Reveal className="mr-block">
            <div className="mr-block-h"><Icon name="check" /><h3>What&rsquo;s included</h3></div>
            <ul className="mr-checks mr-two">
              {INCLUSIONS.map((i) => (
                <li key={i.t}><Icon name="check" size={20} /><div><b>{i.t}</b><span>{i.d}</span></div></li>
              ))}
            </ul>
          </Reveal>
          <div className="mr-stack">
            <Reveal className="mr-block" delay={80}>
              <div className="mr-block-h"><Icon name="key" /><h3>Optional add-ons</h3></div>
              <ul className="mr-rows">
                {ADDONS.map((a) => (
                  <li key={a.t}><span>{a.t}</span><b>{a.p}</b></li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="mr-block mr-block--ink" delay={160}>
              <div className="mr-block-h"><Icon name="fuel" /><h3>Fuel and late returns</h3></div>
              <ul className="mr-pol">
                <li><Icon name="fuel" size={22} /><div><b>Fuel</b><p>Bikes leave with a set fuel level and come back the same. If not, we refuel at pump price plus a PHP 100 service fee.</p></div></li>
                <li><Icon name="clock" size={22} /><div><b>Late return</b><p>30-minute grace period, then PHP 150 per hour, capped at the full daily rate. Message us to extend.</p></div></li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== REQUIREMENTS =====
// Dark full-bleed band: numerals in their own column, hairline dividers, side-rail header.
function Requirements() {
  return (
    <section className="mr-sec mr-dark" id="mr-requirements" aria-labelledby="mr-req-h">
      <div className="mr-wrap mr-req-grid">
        <div className="mr-req-side">
          <div className="mr-sh mr-sh--left">
            <p className="mr-eyebrow"><span className="mr-slash" aria-hidden="true" />Requirements and terms</p>
            <h2 className="mr-h2" id="mr-req-h">Bring these and you&rsquo;re ready to ride</h2>
            <p className="mr-intro">Six simple things to know before pickup. Questions about any of them? Send an inquiry and we will walk you through it.</p>
          </div>
        </div>
        <ol className="mr-req">
          {REQS.map((r, i) => (
            <li key={r.t}>
              <span className="mr-req-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div><h3>{r.t}</h3><p>{r.d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ===== WHY CHOOSE US =====
// Two columns on desktop: photo left, reason-by-reason comparison right.
function WhyUs() {
  return (
    <section className="mr-sec mr-tintbg" id="mr-why" aria-labelledby="mr-why-h">
      <div className="mr-wrap">
        <Reveal>
          <SectionHeader label="Why choose us" title="A rental that rides like it should" intro="Five simple reasons riders pick Anaia's over a typical rental counter." />
        </Reveal>
        <div className="mr-why-grid">
          <Reveal className="mr-why-photo" delay={80}>
            <Frame img={SITE_IMAGES.whyUs} className="mr-why-img" alt="Rider out on a motorcycle" />
            <div className="mr-why-badge">
              <span className="mr-why-badge-n">4.9</span>
              <div><b>Average rating</b><span>From 2,400+ renters</span></div>
            </div>
          </Reveal>
          <div className="mr-reasons">
            {COMPARE.map((c, i) => (
              <Reveal className="mr-reason" key={c.topic} delay={i * 60}>
                <div className="mr-reason-top">
                  <span className="mr-reason-ico"><Icon name={c.icon} size={20} /></span>
                  <h3>{c.topic}</h3>
                </div>
                <p className="mr-reason-good"><Icon name="check" size={18} /><span>{c.a}</span></p>
                <p className="mr-reason-bad"><Icon name="cross" size={16} /><span><b>Typical rental:</b> {c.b}</span></p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
// Four numbered cards with icons: quick to scan on mobile, a clean row on desktop.
function How() {
  return (
    <section className="mr-sec mr-paper" id="mr-how" aria-labelledby="mr-how-h">
      <div className="mr-wrap">
        <Reveal>
          <div className="mr-sh mr-sh--stacked">
            <p className="mr-eyebrow"><span className="mr-slash" aria-hidden="true" />How it works</p>
            <h2 className="mr-h2" id="mr-how-h">From inquiry to keys in four steps</h2>
            <p className="mr-intro">No online booking and no surprise charges. You talk to the shop, confirm the details and pick up.</p>
          </div>
        </Reveal>
        <ol className="mr-steps">
          {STEPS.map((s, i) => (
            <li className="mr-step" key={s.t}>
              <div className="mr-step-top">
                <span className="mr-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="mr-step-ico"><Icon name={s.icon} size={22} /></span>
              </div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <span className="mr-step-foot"><span className="mr-slash" aria-hidden="true" />Step {i + 1} of {STEPS.length}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ===== ABOUT =====
// Full-bleed photo band; stats panel overlaps the bottom edge on desktop only.
function About() {
  return (
    <section className="mr-sec mr-about" id="mr-about" aria-labelledby="mr-about-h">
      <div className="mr-photoband">
        <Frame img={SITE_IMAGES.about} alt="Riders and bikes on an island road in the Philippines" />
        <div className="mr-wrap">
          <Reveal>
            <div className="mr-sh mr-sh--left">
              <p className="mr-eyebrow" style={{ color: "var(--mr-red-on-ink)" }}><span className="mr-slash" aria-hidden="true" style={{ background: "var(--mr-hi)" }} />About us</p>
              <h2 className="mr-h2" id="mr-about-h" style={{ color: "var(--mr-on-ink)" }}>A local rental built around riders</h2>
            </div>
            <div className="mr-about-copy">
              <p>Anaia&rsquo;s is a neighborhood motorcycle rental in Las Piñas. We started with a few scooters and a simple idea: renting a bike should be as easy as borrowing one from a friend who keeps it in great shape.</p>
              <p>Today we serve tourists exploring the south of Metro Manila, commuters who need wheels for a month, and weekend riders chasing the road to Tagaytay and beyond.</p>
              <div className="mr-about-pair">
                <div><h3>Our mission</h3><p>Put every renter on a safe, well-kept bike at a fair, honest price.</p></div>
                <div><h3>Our commitment</h3><p>Clear terms, quick answers and a real person on the phone while you ride.</p></div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mr-wrap mr-stats-wrap">
        <div className="mr-stats">
          {STATS.map((s) => (
            <div className="mr-stat" key={s.l}>
              <b><Counter to={s.to} dec={s.dec} suf={s.suf} /></b>
              <span>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== CUSTOMER PHOTOS =====
// A wall of real photos shared by renters as proof of pickups and rides.
function Gallery() {
  return (
    <section className="mr-sec mr-tintbg" id="mr-reviews" aria-labelledby="mr-gal-h">
      <div className="mr-wrap">
        <Reveal>
          <div className="mr-sh mr-sh--split">
            <p className="mr-eyebrow"><span className="mr-slash" aria-hidden="true" />Customer photos</p>
            <h2 className="mr-h2" id="mr-gal-h">Proof from renters, straight off the road</h2>
            <p className="mr-intro">Real snapshots shared by guests after pickup and along their routes. No stock shots, just the bikes and the people who rode them.</p>
          </div>
        </Reveal>
        <div className="mr-gal">
          {GALLERY.map((g) => (
            <figure className="mr-gal-item" key={g.url}>
              <Frame img={g} alt={g.label} />
            </figure>
          ))}
        </div>
        <div className="mr-gal-note">
          <p>Rode with us and took a photo? Send it to the shop and we may add it to the wall.</p>
          <Btn href="#mr-contact" v="link">Share your ride <Icon name="arrow" size={18} /></Btn>
        </div>
      </div>
    </section>
  );
}

// ===== FAQ =====
// Two columns: sticky heading left, accessible accordion right.
function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="mr-sec mr-paper" id="mr-faq" aria-labelledby="mr-faq-h">
      <div className="mr-wrap mr-faq">
        <Reveal>
          <div className="mr-sh mr-sh--stacked">
            <p className="mr-eyebrow"><span className="mr-slash" aria-hidden="true" />FAQ</p>
            <h2 className="mr-h2" id="mr-faq-h">Questions renters ask first</h2>
            <p className="mr-intro">Can&rsquo;t find your answer? Ask the shop and we will reply the same day.</p>
          </div>
        </Reveal>
        <div className="mr-acc">
          {FAQS.map((f, n) => {
            const isOpen = open === n;
            return (
              <div className="mr-acc-item" key={f.q}>
                <h3>
                  <button type="button" className="mr-acc-btn" id={`mr-q-${n}`} aria-expanded={isOpen} aria-controls={`mr-a-${n}`} onClick={() => setOpen(isOpen ? null : n)}>
                    <span>{f.q}</span>
                    <Icon name="plus" />
                  </button>
                </h3>
                <div className="mr-acc-p" id={`mr-a-${n}`} role="region" aria-labelledby={`mr-q-${n}`} data-open={isOpen}>
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mr-faq-note"><Btn href="#mr-contact" v="link">Send an inquiry <Icon name="arrow" size={18} /></Btn></div>
      </div>
    </section>
  );
}

// ===== CONTACT =====
// Leaflet map loaded from the CDN inside an effect (never touches window during render).
interface LMap { setView(c: [number, number], z: number): LMap; remove(): void; invalidateSize(): void }
interface LMarker { addTo(m: LMap): LMarker; bindPopup(h: string): LMarker; openPopup(): LMarker }
interface LLib {
  map(el: HTMLElement, o: { scrollWheelZoom: boolean }): LMap;
  tileLayer(u: string, o: { attribution: string; maxZoom: number; className: string }): { addTo(m: LMap): unknown };
  marker(c: [number, number], o: { icon: unknown }): LMarker;
  divIcon(o: { className: string; html: string; iconSize: [number, number]; iconAnchor: [number, number]; popupAnchor: [number, number] }): unknown;
}

const PIN_SVG = `<svg width="40" height="48" viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 46S4 31 4 18a16 16 0 0 1 32 0c0 13-16 28-16 28z" fill="#B50E0E" stroke="#141010" stroke-width="2"/><circle cx="20" cy="18" r="6" fill="#FFFFFF"/></svg>`;

function MapBox() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const holder: { map: LMap | null } = { map: null };
    let dead = false;
    if (!document.getElementById("mr-leaflet-css")) {
      const l = document.createElement("link");
      l.id = "mr-leaflet-css";
      l.rel = "stylesheet";
      l.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(l);
    }
    const init = () => {
      const L = (window as unknown as { L?: LLib }).L;
      if (!L || dead || holder.map) return;
      const m = L.map(host, { scrollWheelZoom: false }).setView([MAP_CONFIG.lat, MAP_CONFIG.lng], MAP_CONFIG.zoom);
      holder.map = m;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19, className: "mr-tiles" }).addTo(m);
      const icon = L.divIcon({ className: "mr-pin", html: PIN_SVG, iconSize: [40, 48], iconAnchor: [20, 46], popupAnchor: [0, -40] });
      L.marker([MAP_CONFIG.lat, MAP_CONFIG.lng], { icon })
        .addTo(m)
        .bindPopup(`<strong style="color:#1A1212">${CONTACT.name}</strong><br/><span style="color:#1A1212">${MAP_CONFIG.markerLabel}: ${CONTACT.address}</span>`);
      window.setTimeout(() => holder.map?.invalidateSize(), 200);
    };
    let script = document.getElementById("mr-leaflet-js") as HTMLScriptElement | null;
    if ((window as unknown as { L?: LLib }).L) init();
    else if (script) script.addEventListener("load", init);
    else {
      script = document.createElement("script");
      script.id = "mr-leaflet-js";
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.addEventListener("load", init);
      document.head.appendChild(script);
    }
    return () => {
      dead = true;
      script?.removeEventListener("load", init);
      holder.map?.remove();
      holder.map = null;
    };
  }, []);
  return <div className="mr-map" ref={ref} role="region" aria-label={`Map showing ${CONTACT.name} pickup location at ${CONTACT.address}`} />;
}

function Contact() {
  const info: { icon: IconName; t: string; v: ReactNode }[] = [
    { icon: "pin", t: "Pickup address", v: <span>{CONTACT.address}</span> },
    { icon: "phone", t: "Phone", v: <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a> },
    { icon: "mail", t: "Email", v: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> },
    { icon: "clock", t: "Opening hours", v: <span>{CONTACT.hours}</span> },
  ];
  return (
    <section className="mr-sec mr-tintbg" id="mr-contact" aria-labelledby="mr-contact-h">
      <div className="mr-wrap">
        <Reveal>
          <div className="mr-sh mr-sh--split">
            <p className="mr-eyebrow"><span className="mr-slash" aria-hidden="true" />Contact and pickup</p>
            <h2 className="mr-h2" id="mr-contact-h">Tell us when you want to ride</h2>
            <p className="mr-intro">Send an inquiry with your bike and dates. We reply with the final rate and what to bring. Nothing is booked or charged online.</p>
          </div>
        </Reveal>
        <div className="mr-contact">
          <form className="mr-form" aria-label="Inquiry form" noValidate>
            <div className="mr-form-head">
              <h3>Send an inquiry</h3>
              <span className="mr-form-badge"><Icon name="clock" size={14} />Same-day reply</span>
            </div>
            <div className="mr-form-g two">
              <div className="mr-field"><label htmlFor="mr-f-name">Full name</label><input id="mr-f-name" name="name" type="text" placeholder="Juan Dela Cruz" autoComplete="name" /></div>
              <div className="mr-field"><label htmlFor="mr-f-mail">Email</label><input id="mr-f-mail" name="email" type="email" placeholder="you@example.com" autoComplete="email" /></div>
              <div className="mr-field"><label htmlFor="mr-f-tel">Phone number</label><input id="mr-f-tel" name="phone" type="tel" placeholder="+63 9XX XXX XXXX" autoComplete="tel" /></div>
              <div className="mr-field">
                <label htmlFor="mr-f-bike">Motorcycle of interest</label>
                <select id="mr-f-bike" name="bike" defaultValue="">
                  <option value="" disabled>Choose a motorcycle</option>
                  {BIKES.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
            </div>
            <div className="mr-field"><label htmlFor="mr-f-per">Rental period</label><input id="mr-f-per" name="period" type="text" placeholder="3 days, starting Dec 12" /></div>
            <div className="mr-field"><label htmlFor="mr-f-msg">Message</label><textarea id="mr-f-msg" name="message" placeholder="Tell us about your route, riders and any add-ons you need." /></div>
            <button type="button" className="mr-btn mr-btn--primary mr-btn--block"><span>Send Inquiry <Icon name="arrow" size={20} /></span></button>
            <div className="mr-form-info">
              <p className="mr-form-info-h"><span className="mr-slash" aria-hidden="true" />Pickup and contact</p>
              <div className="mr-form-info-grid">
                {info.map((x) => (
                  <div className="mr-form-info-i" key={x.t}>
                    <Icon name={x.icon} size={18} />
                    <div><b>{x.t}</b>{x.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </form>
          <div className="mr-side">
            <div className="mr-side-photo">
              <Frame img={SITE_IMAGES.contact} className="mr-contact-photo" alt="Parked vehicles near the pickup area" />
              <span className="mr-side-tag"><Icon name="pin" size={15} />Pickup point</span>
            </div>
            <div className="mr-side-body">
              <p className="mr-side-h"><span className="mr-slash" aria-hidden="true" />Find the shop</p>
              <p className="mr-side-txt">{CONTACT.address}</p>
            </div>
            <div className="mr-socials">
              <a className="mr-soc" href="https://www.facebook.com/" aria-label="Anaia's on Facebook"><Icon name="fb" /></a>
              <a className="mr-soc" href="https://www.instagram.com/" aria-label="Anaia's on Instagram"><Icon name="ig" /></a>
              <a className="mr-soc" href={`mailto:${CONTACT.email}`} aria-label="Email Anaia's"><Icon name="mail" /></a>
            </div>
            <MapBox />
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
// Standard footer: logo and contact left, link columns right.
function Footer() {
  return (
    <footer className="mr-footer">
      <div className="mr-wrap">
        <div className="mr-foot">
          <div className="mr-foot-l">
            <span className="mr-foot-logo"><Logo size={96} /></span>
            <p>Motorcycle rentals by the day, week and month in Las Piñas, Metro Manila.</p>
            <ul>
              <li><Icon name="pin" size={18} />{CONTACT.address}</li>
              <li><Icon name="phone" size={18} /><a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a></li>
              <li><Icon name="mail" size={18} /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            </ul>
          </div>
          <div className="mr-foot-links">
            <nav aria-label="Footer navigation">
              <h4>Explore</h4>
              {NAV.slice(0, 3).map((l) => <a key={l.id} href={`#${l.id}`} onClick={(e) => goTo(e, l.id)}>{l.label}</a>)}
            </nav>
            <nav aria-label="More">
              <h4>Company</h4>
              {NAV.slice(3).map((l) => <a key={l.id} href={`#${l.id}`} onClick={(e) => goTo(e, l.id)}>{l.label}</a>)}
            </nav>
            <div>
              <h4>Follow</h4>
              <div className="mr-socials">
                <a className="mr-soc" href="https://www.facebook.com/" aria-label="Anaia's on Facebook"><Icon name="fb" /></a>
                <a className="mr-soc" href="https://www.instagram.com/" aria-label="Anaia's on Instagram"><Icon name="ig" /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="mr-copy">
          <span>&copy; 2026 Anaia&rsquo;s Motorcycle Rental. All rights reserved.</span>
          <span>Open {CONTACT.hours.toLowerCase()}</span>
        </div>
      </div>
    </footer>
  );
}

// ===== PAGE =====
export default function Page() {
  const [js, setJs] = useState(false);
  const [go, setGo] = useState(false);
  const done = useCallback(() => setGo(true), []);

  useEffect(() => {
    setJs(true);
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = LOGO.url;
  }, []);

  return (
    <div className={`mr-root ${fontDisplay.variable} ${fontBody.variable} ${js ? "mr-js" : ""} ${go ? "mr-go" : ""}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Loader onDone={done} />
      <Nav />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <Requirements />
        <WhyUs />
        <How />
        <About />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}