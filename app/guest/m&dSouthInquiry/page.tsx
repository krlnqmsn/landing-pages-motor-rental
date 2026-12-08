"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { CSS, displayFont, bodyFont } from "../../landingPages/m&dSouth/page";

const InquiryMap = dynamic(() => import("./InquiryMap"), {
  ssr: false,
  loading: () => <p className="rb-map__loading">Loading map…</p>,
});

const BUSINESS = {
  lat: 14.47709814876531,
  lng: 120.97684602701192,
  name: "M&D South MotoRental",
  address: "FXGG+RPP Visda Apartment, Las Piñas, Metro Manila",
};

const CONTACT = {
  phone: "09682556584",
  tel: "+639682556584",
  email: "mdsouthmotorental@gmail.com",
  site: "/landingPages/m&dSouth",
};

/* Reuse the landing page photography for the hero backdrop. */
const HERO_PHOTO =
  "https://images.pexels.com/photos/2887804/pexels-photo-2887804.jpeg?auto=compress&cs=tinysrgb&w=1600";

/* =====================================================================
   ICONS  (same 24px grid and stroke weight as the landing page)
   ===================================================================== */
type IconName =
  | "user" | "mail" | "phone" | "calendar" | "clock" | "pin"
  | "helmet" | "key" | "message" | "route" | "check" | "arrow"
  | "download" | "link" | "back" | "whatsapp" | "viber";

const ICON_PATHS: Record<IconName, ReactNode> = {
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.500-6 8-6s8 2 8 6" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" /><path d="m3 7 9 6 9-6" /></>),
  phone: (<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />),
  calendar: (<><rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  pin: (<><path d="M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></>),
  helmet: (<><path d="M3 14c0-5 4-9 9-9s9 4 9 9v3H9a6 6 0 0 1-6-3Z" /><path d="M11 14h10" /></>),
  key: (<><circle cx="7.5" cy="15.5" r="3.5" /><path d="M10 13 20 3M16 7l3 3M13 10l2 2" /></>),
  message: (<><path d="M4 4h16v12H9l-5 4V4Z" /><path d="M8 9h8M8 12h5" /></>),
  route: (<><circle cx="5" cy="19" r="2" /><circle cx="19" cy="5" r="2" /><path d="M7 19h5a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h6" /></>),
  check: (<path d="m5 12.500 4.500 4.500L19 7.500" />),
  arrow: (<path d="M4 12h15M13 6l6 6-6 6" />),
  download: (<><path d="M12 4v10M8 10l4 4 4-4" /><path d="M4 18v2h16v-2" /></>),
  link: (<><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1" /></>),
  back: (<path d="M20 12H5M11 18l-6-6 6-6" />),
  whatsapp: (<><path d="M20 11.500A8 8 0 0 1 7.200 18.400L3 20l1.600-4.100A8 8 0 1 1 20 11.500Z" /><path d="M9 8.500h2l1 2-1.200.800a6 6 0 0 0 2.900 2.900l.800-1.200 2 1v2a1 1 0 0 1-1 1A9 9 0 0 1 8 9.500a1 1 0 0 1 1-1Z" /></>),
  viber: (<><path d="M20 11.500A8 8 0 0 1 7.200 18.400L3 20l1.600-4.100A8 8 0 1 1 20 11.500Z" /><path d="M9 9h2l1 2-1 .800a5 5 0 0 0 2.200 2.200l.800-1 2 1v1.500A1.500 1.500 0 0 1 14.500 17A8 8 0 0 1 7.500 10.500 1.500 1.500 0 0 1 9 9Z" /></>),
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg className="rb-ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.75} strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" focusable="false">
      {ICON_PATHS[name]}
    </svg>
  );
}

/* =====================================================================
   PAGE-SPECIFIC CSS  (built on the landing page tokens)
   ===================================================================== */
const RBI_CSS = `
/* nav */
.rbi-nav__right{display:flex;align-items:center;gap:var(--rb-s3)}
.rbi-nav .rb-btn{min-height:44px;padding-inline:var(--rb-s3)}
.rbi-nav .rb-btn .rb-ic{transition:transform .2s var(--rb-ease)}
.rbi-nav .rb-btn:hover .rb-ic{transform:translateX(-3px)}

/* hero */
.rbi-hero{position:relative;background:var(--rb-black);color:#fff;overflow:hidden;border-bottom:4px solid var(--rb-red)}
.rbi-hero__bg{position:absolute;inset:0;background:url("${HERO_PHOTO}") center/cover no-repeat;opacity:.32;filter:grayscale(.5) contrast(1.05);transform:scale(1.02)}
.rbi-hero__scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(12,7,7,.97) 0%,rgba(12,7,7,.88) 42%,rgba(12,7,7,.52) 100%)}
.rbi-hero__in{position:relative;z-index:2;padding-block:var(--rb-s7) var(--rb-s6)}
.rbi-hero .rb-eyebrow{color:#fff}
.rbi-hero h1{font-size:var(--rb-t64);margin-bottom:var(--rb-s3)}
.rbi-hero__lead{color:var(--rb-mute-dark);font-size:var(--rb-t20);line-height:1.5;max-width:40em}
.rbi-hero__meta{display:flex;flex-wrap:wrap;align-items:center;gap:var(--rb-s2);margin-top:var(--rb-s4)}
.rbi-pill{display:inline-flex;align-items:center;gap:var(--rb-s2);min-height:40px;padding:0 var(--rb-s3);border:1px solid rgba(255,255,255,.26);background:rgba(255,255,255,.07);color:#fff;font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t12);line-height:1.2;white-space:nowrap}
.rbi-pill b{font-weight:700}
.rbi-pill .rb-ic{color:var(--rb-red-hi)}
.rbi-pill--red{background:var(--rb-red);border-color:var(--rb-red)}
.rbi-pill--red .rb-ic{color:#fff}
.rbi-pill--btn{cursor:pointer;transition:background-color .2s var(--rb-ease),border-color .2s var(--rb-ease)}
.rbi-pill--btn:hover{background:rgba(255,255,255,.16);border-color:#fff}
@media (max-width:479px){
  .rbi-pill{white-space:normal;padding-block:var(--rb-s2)}
}

/* trust strip: owner-facing, so the values stay white and legible */
.rb-trust__item b{color:#fff;font-size:var(--rb-t16);line-height:1.35}
.rb-trust__item span{color:#fff;font-size:var(--rb-t14);line-height:1.45;opacity:.92}

/* main */
.rbi-main{padding-block:var(--rb-s6) var(--rb-s8);background:var(--rb-paper)}
.rbi-cols{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--rb-s4)}
.rbi-col{display:grid;gap:var(--rb-s4);align-content:start;min-width:0}
@media (min-width:1024px){
  .rbi-main{padding-block:var(--rb-s8)}
  .rbi-cols{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:var(--rb-s5);align-items:start}
  .rbi-cols--single{grid-template-columns:minmax(0,1fr);max-width:860px;margin-inline:auto}
}

/* cards */
.rbi-card{position:relative;background:#fff;border:1px solid var(--rb-line);box-shadow:var(--rb-shadow-1);
  clip-path:polygon(0 0,100% 0,100% calc(100% - 16px),calc(100% - 16px) 100%,0 100%)}
.rbi-card__head{display:flex;align-items:center;justify-content:space-between;gap:var(--rb-s3);padding:var(--rb-s3) var(--rb-s4);border-bottom:2px solid var(--rb-ink)}
.rbi-card__title{display:flex;align-items:center;gap:var(--rb-s2);min-width:0}
.rbi-card__n{display:inline-grid;place-items:center;min-width:34px;height:24px;padding-inline:var(--rb-s2);background:var(--rb-red);color:#fff;font-family:var(--rb-fd);font-size:var(--rb-t12);font-weight:700;letter-spacing:.02em;clip-path:polygon(0 0,100% 0,100% 60%,calc(100% - 8px) 100%,0 100%)}
.rbi-card__head h2{font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1.1}
.rbi-card__head>.rb-ic{color:var(--rb-red);flex:none}
.rbi-card__body{padding:var(--rb-s2) var(--rb-s4) var(--rb-s4)}

/* rows */
.rbi-rows{display:grid}
.rbi-row{display:grid;gap:2px;padding-block:var(--rb-s2);border-bottom:1px dashed var(--rb-line)}
.rbi-row:last-child{border-bottom:0}
.rbi-row dt{font-size:var(--rb-t12);font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--rb-red-deep);padding-top:2px}
.rbi-row dd{font-size:var(--rb-t16);font-weight:600;line-height:1.45;color:var(--rb-ink);overflow-wrap:anywhere;white-space:pre-wrap}
.rbi-row dd a{color:var(--rb-ink);text-decoration:underline;text-decoration-color:var(--rb-line);text-underline-offset:4px}
.rbi-row dd a:hover{color:var(--rb-red);text-decoration-color:var(--rb-red)}
@media (min-width:560px){.rbi-row{grid-template-columns:170px minmax(0,1fr);gap:var(--rb-s4)}}

/* message */
.rbi-quote{position:relative;margin:0;padding:var(--rb-s3) var(--rb-s4) var(--rb-s3) var(--rb-s6);background:var(--rb-paper);border-left:4px solid var(--rb-red);font-size:var(--rb-t16);line-height:1.6;color:var(--rb-ink);white-space:pre-wrap;overflow-wrap:anywhere}
.rbi-quote::before{content:"\\201C";position:absolute;left:12px;top:0;font-family:var(--rb-fd);font-weight:800;font-size:48px;line-height:1;color:var(--rb-red);opacity:.45}
.rbi-note{margin-top:var(--rb-s3);font-size:var(--rb-t12);color:var(--rb-mute);line-height:1.45}
.rbi-stat+.rbi-note{margin-top:var(--rb-s4)}

/* distance stat */
.rbi-stat{display:flex;align-items:flex-end;justify-content:space-between;gap:var(--rb-s3);margin-top:var(--rb-s4);padding:var(--rb-s3) var(--rb-s4);background:var(--rb-black);color:#fff;
  clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}
.rbi-stat span{display:block;font-size:var(--rb-t12);letter-spacing:.04em;text-transform:uppercase;color:var(--rb-mute-dark)}
.rbi-stat b{display:block;margin-top:2px;font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t28);letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}
.rbi-stat .rb-ic{color:var(--rb-red-hi);flex:none}

/* map */
.rbi-card__body .rb-map{margin-top:var(--rb-s3)}
.rbi-legend{display:flex;flex-wrap:wrap;gap:var(--rb-s2) var(--rb-s4);margin-top:var(--rb-s3);font-size:var(--rb-t12);color:var(--rb-mute)}
.rbi-dot{display:inline-flex;align-items:center;gap:var(--rb-s2)}
.rbi-dot i{display:block;width:12px;height:12px;border-radius:999px;flex:none}
.rbi-dot--a i{background:var(--rb-ink)}
.rbi-dot--b i{background:var(--rb-red)}
.rbi-mapfade{display:grid;place-items:center;gap:var(--rb-s2);margin-top:var(--rb-s3);padding:var(--rb-s5) var(--rb-s3);text-align:center;background:var(--rb-paper);border:2px dashed var(--rb-line);color:var(--rb-mute)}
.rbi-mapfade .rb-ic{color:var(--rb-red)}
.rbi-mapfade p{font-size:var(--rb-t14);max-width:26em}
.rbi-mapfade b{display:block;font-family:var(--rb-fd);font-weight:700;color:var(--rb-ink);margin-bottom:2px}

/* next steps */
.rbi-cta{background:var(--rb-black);color:#fff;padding:var(--rb-s4);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rbi-cta .rb-eyebrow{color:#fff;margin-bottom:var(--rb-s2)}
.rbi-cta .rb-h3{margin-bottom:var(--rb-s2)}
.rbi-cta p{font-size:var(--rb-t14);line-height:1.5;color:var(--rb-mute-dark)}
.rbi-cta__acts{display:flex;flex-wrap:wrap;gap:var(--rb-s2);margin-top:var(--rb-s3)}
.rbi-cta__acts .rb-btn{min-height:44px;padding-inline:var(--rb-s3)}
.rbi-cta__acts .rb-btn:disabled{opacity:.6;cursor:progress}
.rbi-cta__acts .rbi-iconbtn{width:46px;min-height:46px;padding-inline:0}
.rbi-iconbtn:hover .rb-ic{transform:none}
.rbi-tip{position:relative;display:inline-flex}
.rbi-tip::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 10px);z-index:6;padding:8px 10px;background:#fff;color:var(--rb-ink);font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t12);line-height:1;white-space:nowrap;box-shadow:var(--rb-shadow-2);opacity:0;visibility:hidden;pointer-events:none;transform:translate(-50%,4px);transition:opacity .15s var(--rb-ease),transform .15s var(--rb-ease),visibility .15s}
.rbi-tip:hover::after,.rbi-tip:focus-within::after{opacity:1;visibility:visible;transform:translate(-50%,0)}
.rbi-cta__acts .rbi-tip:first-child::after{left:0;transform:translate(0,4px)}
.rbi-cta__acts .rbi-tip:first-child:hover::after,.rbi-cta__acts .rbi-tip:first-child:focus-within::after{transform:translate(0,0)}
.rbi-cta__note{margin-top:var(--rb-s3);padding-top:var(--rb-s3);border-top:1px solid rgba(255,255,255,.16);font-size:var(--rb-t12);color:var(--rb-mute-dark)}

/* empty state */
.rbi-empty{display:grid;justify-items:center;gap:var(--rb-s3);padding:var(--rb-s6) var(--rb-s4);text-align:center;background:#fff;border:1px solid var(--rb-line);
  clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rbi-empty__icon{display:grid;place-items:center;width:64px;height:64px;background:var(--rb-red);color:#fff;
  clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}
.rbi-empty p{color:var(--rb-mute);max-width:34em}
.rbi-empty__acts{display:flex;flex-wrap:wrap;gap:var(--rb-s3);justify-content:center;margin-top:var(--rb-s2)}

/* footer extras */
.rb-footer li span{font-size:var(--rb-t14);color:var(--rb-mute-dark)}
.rb-footer li{color:var(--rb-mute-dark);font-size:var(--rb-t14)}

/* print */
@media print{
  .rb-root{background:#fff}
  .rb-nav,.rb-footer,.rb-skip,.rbi-cta,.rbi-hero__bg,.rbi-hero__scrim,.rbi-hero__meta .rbi-pill--btn{display:none!important}
  .rbi-hero{background:#fff;color:#000;border-bottom:2px solid #000}
  .rbi-hero__in{padding-block:0 12px}
  .rbi-hero h1{font-size:26pt;color:#000}
  .rbi-hero .rb-eyebrow,.rbi-hero__lead{color:#333}
  .rbi-pill{border-color:#999;background:none;color:#000}
  .rbi-main{padding-block:16px}
  .rb-trust{background:#fff;color:#000;border-top:1px solid #999;padding-block:12px}
  .rb-trust__item b{color:#000}
  .rb-trust__item span{color:#333}
  .rbi-card,.rbi-quote,.rbi-empty{box-shadow:none}
  .rbi-cols{grid-template-columns:1fr 1fr;gap:12px}
  .rbi-row{grid-template-columns:130px 1fr}
  .rb-map{break-inside:avoid}
}
`;

/* =====================================================================
   HELPERS
   ===================================================================== */
function fmtDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

function fmtTime(value: string): string {
  const [h, m] = value.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return value;
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${`${m}`.padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

/** Stable short reference derived from the inquiry link, so the same link always shows the same id. */
function makeRef(input: string): string {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) h = (Math.imul(h, 31) + input.charCodeAt(i)) >>> 0;
  return `MD-${h.toString(36).toUpperCase().padStart(6, "0").slice(-6)}`;
}

/** Normalize a PH mobile number to the 63XXXXXXXXXX form used by WhatsApp, Viber and tel links. */
function toIntlPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("63")) return digits;
  if (digits.startsWith("0")) return `63${digits.slice(1)}`;
  if (digits.length === 10 && digits.startsWith("9")) return `63${digits}`;
  return digits;
}

/* =====================================================================
   DOWNLOADABLE SNAPSHOT
   Drawn by hand on a canvas so the saved image is a clean, single-column
   summary instead of a screenshot of the whole page.
   ===================================================================== */
interface SnapshotData {
  refId: string;
  name: string;
  email: string;
  phone: string;
  bike: string;
  pickup: string;
  period: string;
  destination: string;
  handover: string;
  address: string;
  pin: string;
  distance: string;
  message: string;
}

const SNAP_FONT = '"Segoe UI", system-ui, -apple-system, Arial, sans-serif';

function wrapCanvasText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split(/\r?\n/)) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }
    let line = "";
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
  }
  return lines.length ? lines : [""];
}

async function downloadSnapshot(data: SnapshotData): Promise<boolean> {
  if (typeof document === "undefined") return false;

  const W = 900;
  const PAD = 48;
  const CONTENT = W - PAD * 2;
  const LABEL_W = 168;
  const DPR = 2;
  const RED = "#C40306";
  const RED_DEEP = "#8F0205";
  const INK = "#1B1212";
  const MUTE = "#5C4B4B";
  const LINE = "#E2D3D2";
  const PAPER = "#F7F2F1";

  const measureCanvas = document.createElement("canvas");
  const measure = measureCanvas.getContext("2d");
  if (!measure) return false;

  type Step = { height: number; draw: (ctx: CanvasRenderingContext2D, y: number) => void };
  const steps: Step[] = [];

  const addSection = (title: string): void => {
    steps.push({
      height: 52,
      draw: (ctx, y) => {
        ctx.fillStyle = RED;
        ctx.fillRect(PAD, y + 18, 4, 15);
        ctx.font = `800 13px ${SNAP_FONT}`;
        ctx.fillStyle = RED_DEEP;
        ctx.fillText(title.toUpperCase(), PAD + 14, y + 31);
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(PAD, y + 44.5);
        ctx.lineTo(W - PAD, y + 44.5);
        ctx.stroke();
      },
    });
  };

  const addRow = (label: string, value: string): void => {
    if (!value.trim()) return;
    measure.font = `500 16px ${SNAP_FONT}`;
    const valueX = PAD + LABEL_W;
    const lines = wrapCanvasText(measure, value, CONTENT - LABEL_W);
    const height = Math.max(lines.length, 1) * 22 + 18;
    steps.push({
      height,
      draw: (ctx, y) => {
        ctx.font = `700 11px ${SNAP_FONT}`;
        ctx.fillStyle = RED_DEEP;
        ctx.fillText(label.toUpperCase(), PAD, y + 17);
        ctx.font = `500 16px ${SNAP_FONT}`;
        ctx.fillStyle = INK;
        lines.forEach((line, i) => ctx.fillText(line, valueX, y + 17 + i * 22));
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(PAD, y + height - 0.5);
        ctx.lineTo(W - PAD, y + height - 0.5);
        ctx.stroke();
      },
    });
  };

  const addMessage = (text: string): void => {
    if (!text.trim()) return;
    measure.font = `400 15px ${SNAP_FONT}`;
    const lines = wrapCanvasText(measure, text, CONTENT - 44);
    const height = lines.length * 23 + 34;
    steps.push({
      height,
      draw: (ctx, y) => {
        ctx.fillStyle = PAPER;
        ctx.fillRect(PAD, y, CONTENT, height - 10);
        ctx.fillStyle = RED;
        ctx.fillRect(PAD, y, 4, height - 10);
        ctx.font = `400 15px ${SNAP_FONT}`;
        ctx.fillStyle = INK;
        lines.forEach((line, i) => ctx.fillText(line, PAD + 24, y + 24 + i * 23));
      },
    });
  };

  addSection("Customer");
  addRow("Name", data.name || "Not provided");
  addRow("Email", data.email || "Not provided");
  addRow("Phone", data.phone || "Not provided");

  addSection("Rental");
  addRow("Motorcycle", data.bike || "Not sure yet");
  addRow("Pickup", data.pickup || "Not provided");
  addRow("Rental period", data.period || "Not provided");
  addRow("Destination", data.destination);
  addRow("Handover", data.handover);

  if (data.address || data.pin) {
    addSection("Delivery");
    addRow("Address", data.address);
    addRow("Pinned location", data.pin);
    addRow("Route distance", data.distance);
  }

  if (data.message) {
    addSection("Message");
    addMessage(data.message);
  }

  const HEADER_H = 216;
  measure.font = `400 12px ${SNAP_FONT}`;
  const addressLines = wrapCanvasText(measure, BUSINESS.address, CONTENT);
  const footerHeight = 44 + addressLines.length * 17 + 18 + 36 + 20;
  const bodyHeight = steps.reduce((sum, step) => sum + step.height, 0);
  const totalHeight = HEADER_H + bodyHeight + footerHeight;

  const canvas = document.createElement("canvas");
  canvas.width = W * DPR;
  canvas.height = Math.ceil(totalHeight) * DPR;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  ctx.scale(DPR, DPR);
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, totalHeight);

  /* header */
  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, W, 132);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 34px ${SNAP_FONT}`;
  ctx.fillText("M&D South", PAD, 60);
  ctx.font = `700 12px ${SNAP_FONT}`;
  ctx.globalAlpha = 0.88;
  ctx.fillText("MOTORCYCLE RENTAL", PAD, 84);
  ctx.globalAlpha = 1;
  ctx.font = `700 11px ${SNAP_FONT}`;
  ctx.textAlign = "right";
  ctx.fillText("INQUIRY REFERENCE", W - PAD, 50);
  ctx.font = `800 20px ${SNAP_FONT}`;
  ctx.fillText(data.refId, W - PAD, 78);
  ctx.textAlign = "left";

  ctx.fillStyle = INK;
  ctx.font = `800 30px ${SNAP_FONT}`;
  ctx.fillText("Inquiry Details", PAD, HEADER_H - 50);
  ctx.fillStyle = MUTE;
  ctx.font = `400 14px ${SNAP_FONT}`;
  ctx.fillText("Read-only copy for the M&D South team", PAD, HEADER_H - 26);

  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD, HEADER_H - 0.5);
  ctx.lineTo(W - PAD, HEADER_H - 0.5);
  ctx.stroke();

  /* body */
  let y = HEADER_H;
  for (const step of steps) {
    step.draw(ctx, y);
    y += step.height;
  }

  /* footer */
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD, y + 0.5);
  ctx.lineTo(W - PAD, y + 0.5);
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = `700 12px ${SNAP_FONT}`;
  ctx.fillText("M&D South MotoRental", PAD, y + 26);

  ctx.fillStyle = MUTE;
  ctx.font = `400 12px ${SNAP_FONT}`;
  addressLines.forEach((line, i) => ctx.fillText(line, PAD, y + 44 + i * 17));

  const contactY = y + 44 + addressLines.length * 17;
  ctx.fillText(`${CONTACT.phone}  ·  ${CONTACT.email}`, PAD, contactY + 18);
  ctx.fillText(`${data.refId}  ·  Downloaded ${new Date().toLocaleString("en-PH")}`, PAD, contactY + 36);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) return false;

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `MDSouth-Inquiry-${data.refId}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

function Logo({ width }: { width: number }) {
  return (
    <span className="rb-logo" style={{ "--lw": `${width}px` } as CSSProperties}>
      <span className="rb-logo__mark">M&amp;D South</span>
      <span className="rb-logo__sub">Motorcycle Rental</span>
    </span>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  if (!value) return null;
  return (
    <div className="rbi-row">
      <dt>{label}</dt>
      <dd>{href ? <a href={href}>{value}</a> : value}</dd>
    </div>
  );
}

function Card({
  num, title, icon, children,
}: { num: string; title: string; icon: IconName; children: ReactNode }) {
  return (
    <section className="rbi-card">
      <header className="rbi-card__head">
        <div className="rbi-card__title">
          <span className="rbi-card__n">{num}</span>
          <h2>{title}</h2>
        </div>
        <Icon name={icon} size={22} />
      </header>
      <div className="rbi-card__body">{children}</div>
    </section>
  );
}

/* =====================================================================
   VIEW
   ===================================================================== */
function InquiryView() {
  const params = useSearchParams();
  const [roadDistance, setRoadDistance] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);

  const query = params.toString();

  const name = params.get("name") ?? "";
  const email = params.get("email") ?? "";
  const phone = params.get("phone") ?? "";
  const bike = params.get("bike") ?? "";
  const pickupDate = params.get("pickupDate") ?? "";
  const pickupTime = params.get("pickupTime") ?? "";
  const period = params.get("period") ?? "";
  const handover = params.get("handover") ?? "";
  const address = params.get("address") ?? "";
  const destination = params.get("destination") ?? "";
  const message = params.get("message") ?? "";
  const latRaw = params.get("lat");
  const lngRaw = params.get("lng");
  const lat = latRaw !== null ? parseFloat(latRaw) : NaN;
  const lng = lngRaw !== null ? parseFloat(lngRaw) : NaN;
  const hasPin = !Number.isNaN(lat) && !Number.isNaN(lng);

  const hasAny = Boolean(
    name || email || phone || bike || pickupDate || pickupTime || period || handover || address || destination || message
  );

  const isDelivery = /deliver/i.test(handover) || Boolean(address || hasPin);
  const hasDeliveryInfo = Boolean(address.trim() || hasPin);
  const handoverLabel = handover || (isDelivery ? "Delivery" : "Self pickup at the shop");

  const straightKm = hasPin ? haversineKm(BUSINESS.lat, BUSINESS.lng, lat, lng) : null;
  const shownKm = roadDistance ?? straightKm;
  const pickupLabel = pickupDate
    ? `${fmtDate(pickupDate)}${pickupTime ? ` · ${fmtTime(pickupTime)}` : ""}`
    : pickupTime
      ? fmtTime(pickupTime)
      : "";

  const refId = useMemo(() => makeRef(query), [query]);
  const firstName = name.trim().split(/\s+/)[0] ?? "";

  useEffect(() => {
    document.title = hasAny ? `Inquiry ${refId} — M&D South MotoRental` : "Inquiry — M&D South MotoRental";
  }, [hasAny, refId]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyLink = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      /* Clipboard can be blocked; the address bar still has the link. */
    }
  };

  const downloadImage = async (): Promise<void> => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadSnapshot({
        refId,
        name,
        email,
        phone,
        bike,
        pickup: pickupLabel || "Not provided",
        period: period || "Not provided",
        destination,
        handover: handoverLabel,
        address,
        pin: hasPin ? `${lat.toFixed(5)}, ${lng.toFixed(5)}` : "",
        distance: shownKm !== null ? `${shownKm.toFixed(2)} km (${roadDistance !== null ? "by road" : "straight line"})` : "",
        message,
      });
    } finally {
      setDownloading(false);
    }
  };

  const replyHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(`Re: your M&D South inquiry ${refId}`)}`
    : "";

  const intlPhone = toIntlPhone(phone);
  const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "";
  const waText = encodeURIComponent(
    `Hi ${firstName || "there"}, this is M&D South MotoRental about your inquiry ${refId}.`
  );
  const whatsappHref = intlPhone ? `https://wa.me/${intlPhone}?text=${waText}` : "";
  const viberHref = intlPhone ? `viber://chat?number=${encodeURIComponent(`+${intlPhone}`)}` : "";

  const summary = [
    { icon: "user" as IconName, title: "Customer", text: name || "Not provided" },
    { icon: "helmet" as IconName, title: "Motorcycle", text: bike || "Not sure yet" },
    { icon: "calendar" as IconName, title: "Pickup", text: pickupLabel || "Not provided" },
    { icon: "pin" as IconName, title: "Handover", text: handoverLabel },
  ];

  const nextStepNum = !hasDeliveryInfo ? (message ? "04" : "03") : hasPin ? "06" : "05";

  const nextSteps = (
    <div className="rbi-cta">
      <p className="rb-eyebrow"><span className="rb-eyebrow__n">{nextStepNum}</span>Next steps</p>
      <h2 className="rb-h3">Reply while it is fresh.</h2>
      <p>
        {firstName ? `${firstName} sent this through the website form.` : "This inquiry came through the website form."}{" "}
        Nothing was charged online — confirm the rate, deposit and pickup time before the rental.
      </p>
      <div className="rbi-cta__acts">
        {replyHref ? (
          <span className="rbi-tip" data-tip="Reply by email">
            <a
              className="rb-btn rb-btn--primary rbi-iconbtn"
              href={replyHref}
              aria-label="Reply by email"
            >
              <Icon name="mail" size={20} />
            </a>
          </span>
        ) : null}
        {phone ? (
          <>
            <span className="rbi-tip" data-tip={`Call ${firstName || "customer"}`}>
              <a
                className="rb-btn rb-btn--secondary rbi-iconbtn"
                href={telHref}
                aria-label={`Call ${firstName || "customer"}`}
              >
                <Icon name="phone" size={20} />
              </a>
            </span>
            {whatsappHref ? (
              <span className="rbi-tip" data-tip="WhatsApp">
                <a
                  className="rb-btn rb-btn--secondary rbi-iconbtn"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                >
                  <Icon name="whatsapp" size={20} />
                </a>
              </span>
            ) : null}
            {viberHref ? (
              <span className="rbi-tip" data-tip="Viber">
                <a
                  className="rb-btn rb-btn--secondary rbi-iconbtn"
                  href={viberHref}
                  rel="noopener noreferrer"
                  aria-label="Message on Viber"
                >
                  <Icon name="viber" size={20} />
                </a>
              </span>
            ) : null}
          </>
        ) : null}
        <span className="rbi-tip" data-tip={downloading ? "Preparing…" : "Download"}>
          <button
            type="button"
            className="rb-btn rb-btn--secondary rbi-iconbtn"
            onClick={downloadImage}
            disabled={downloading}
            aria-label={downloading ? "Preparing download" : "Download"}
          >
            <Icon name="download" size={20} />
          </button>
        </span>
      </div>
      <br aria-hidden="true" />
      <p className="rbi-cta__note">Read-only view of the submitted inquiry. The customer cannot see this page.</p>
    </div>
  );

  return (
    <div className={`rb-root ${displayFont.variable} ${bodyFont.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS + RBI_CSS }} />

      <header className="rb-nav">
        <div className="rb-wrap rb-nav__in">
          <a href={CONTACT.site} aria-label="M&D South MotoRental, back to the site">
            <Logo width={190} />
          </a>
          <div className="rbi-nav__right">
            <a className="rb-btn rb-btn--primary" href={CONTACT.site}>
              <Icon name="back" size={18} />
              Back to site
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="rbi-hero" aria-labelledby="rbi-title">
          <div className="rbi-hero__bg" aria-hidden="true" />
          <div className="rbi-hero__scrim" aria-hidden="true" />
          <div className="rb-wrap rbi-hero__in">
            <p className="rb-eyebrow"><span className="rb-eyebrow__n">M&amp;D</span>Inquiry details</p>
            <h1 id="rbi-title" className="rb-display">
              {hasAny ? "Inquiry Details" : "No Inquiry Data"}
            </h1>
            <p className="rbi-hero__lead">
              {hasAny
                ? "A read-only copy of the inquiry sent through the M&amp;D South form. Confirm the rate, deposit and pickup time with the customer before the rental."
                : "This link does not carry any inquiry fields. Open the link from the email we sent, or message the shop for a fresh copy."}
            </p>

            <div className="rbi-hero__meta">
              {hasAny ? (
                <>
                  <span className="rbi-pill rbi-pill--red"><Icon name="key" size={16} />Reference <b>{refId}</b></span>
                  {name ? <span className="rbi-pill"><Icon name="user" size={16} />{name}</span> : null}
                  {bike ? <span className="rbi-pill"><Icon name="helmet" size={16} />{bike}</span> : null}
                  {pickupDate ? (
                    <span className="rbi-pill">
                      <Icon name="calendar" size={16} />
                      {fmtDate(pickupDate)}{pickupTime ? ` · ${fmtTime(pickupTime)}` : ""}
                    </span>
                  ) : null}
                  {handover ? <span className="rbi-pill"><Icon name="pin" size={16} />{handover}</span> : null}
                  <button type="button" className="rbi-pill rbi-pill--btn" onClick={copyLink}>
                    <Icon name={copied ? "check" : "link"} size={16} />
                    {copied ? "Link copied" : "Copy link"}
                  </button>
                </>
              ) : (
                <a className="rb-btn rb-btn--primary" href={`${CONTACT.site}#contact`}>
                  Send an inquiry
                  <Icon name="arrow" size={18} />
                </a>
              )}
            </div>
          </div>
        </section>

        {hasAny ? (
          <div className="rb-trust">
            <div className="rb-wrap">
              <ul className="rb-trust__row">
                {summary.map((item) => (
                  <li key={item.title} className="rb-trust__item">
                    <Icon name={item.icon} size={28} />
                    <b>{item.title}</b>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        <div className="rbi-main">
          <div className="rb-wrap">
            {!hasAny ? (
              <div className="rbi-empty">
                <span className="rbi-empty__icon"><Icon name="mail" size={30} /></span>
                <h2 className="rb-h2">No inquiry data found</h2>
                <p>
                  This link does not contain inquiry details, so there is nothing to show here. Please open the
                  full link from the notification email, or ask the customer to send the form again.
                </p>
                <div className="rbi-empty__acts">
                  <a className="rb-btn rb-btn--primary" href={`${CONTACT.site}#contact`}>
                    Send an inquiry
                    <Icon name="arrow" size={18} />
                  </a>
                  <a className="rb-btn rb-btn--secondary" href={CONTACT.site}>Back to the site</a>
                </div>
              </div>
            ) : (
              <div className={`rbi-cols ${hasDeliveryInfo ? "" : "rbi-cols--single"}`.trim()}>
                <div className="rbi-col">
                  <Card num="01" title="Customer" icon="user">
                    <dl className="rbi-rows">
                      <Row label="Name" value={name} />
                      <Row label="Email" value={email} href={email ? `mailto:${email}` : undefined} />
                      <Row label="Phone" value={phone} href={telHref || undefined} />
                    </dl>
                  </Card>

                  <Card num="02" title="Rental" icon="helmet">
                    <dl className="rbi-rows">
                      <Row label="Motorcycle" value={bike} />
                      <Row label="Pickup date" value={pickupDate ? fmtDate(pickupDate) : ""} />
                      <Row label="Pickup time" value={pickupTime ? fmtTime(pickupTime) : ""} />
                      <Row label="Rental period" value={period} />
                      <Row label="Destination" value={destination} />
                      <Row label="Handover" value={handoverLabel} />
                    </dl>
                  </Card>

                  {message ? (
                    <Card num="03" title="Message" icon="message">
                      <blockquote className="rbi-quote">{message}</blockquote>
                      <p className="rbi-note">Sent inline with the form. Reply to the customer at {email || "the email on file"}.</p>
                    </Card>
                  ) : null}

                  {!hasDeliveryInfo ? nextSteps : null}
                </div>

                {hasDeliveryInfo ? (
                  <div className="rbi-col">
                    <Card num="04" title="Handover" icon="pin">
                      <dl className="rbi-rows">
                        <Row label="Method" value={handoverLabel} />
                        <Row label="Address" value={address} />
                        {hasPin ? <Row label="Pinned location" value={`${lat.toFixed(5)}, ${lng.toFixed(5)}`} /> : null}
                      </dl>

                      {shownKm !== null ? (
                        <>
                          <div className="rbi-stat">
                            <div>
                              <span>Route distance</span>
                              <b>{shownKm.toFixed(2)} km</b>
                            </div>
                            <Icon name="route" size={28} />
                          </div>
                          <p className="rbi-note">
                            {roadDistance !== null
                              ? "Driving distance from the shop to the delivery pin."
                              : "Straight-line distance from the shop to the delivery pin."}
                          </p>
                        </>
                      ) : null}

                      {!hasPin ? (
                        <p className="rbi-note">No map pin was attached to this inquiry, so no route line is available.</p>
                      ) : null}
                    </Card>

                    {hasPin ? (
                      <Card num="05" title="Route map" icon="route">
                        <InquiryMap deliveryLat={lat} deliveryLng={lng} onDistance={setRoadDistance} />
                        <div className="rbi-legend">
                          <span className="rbi-dot rbi-dot--a"><i aria-hidden="true" />Point A — {BUSINESS.name}</span>
                          <span className="rbi-dot rbi-dot--b"><i aria-hidden="true" />Point B — Delivery location</span>
                        </div>
                      </Card>
                    ) : null}

                    {nextSteps}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="rb-footer">
        <div className="rb-wrap">
          <div className="rb-footer__grid">
            <div>
              <Logo width={190} />
              <p>Motorbike rentals in Las Piñas City. This page is a private copy of one customer inquiry.</p>
            </div>
            <nav aria-label="Footer">
              <h3>On the site</h3>
              <ul>
                <li><a href={`${CONTACT.site}#fleet`}>Our motorcycles</a></li>
                <li><a href={`${CONTACT.site}#rates`}>Rates</a></li>
                <li><a href={`${CONTACT.site}#requirements`}>Requirements</a></li>
                <li><a href={`${CONTACT.site}#contact`}>Send another inquiry</a></li>
              </ul>
            </nav>
            <div>
              <h3>Visit or call</h3>
              <ul>
                <li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
                <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
                <li><span>{BUSINESS.address}</span></li>
                <li><span>Mon–Fri 7 AM–10 PM · Sat–Sun 5 AM–11:59 PM</span></li>
              </ul>
            </div>
          </div>
          <p className="rb-copy">© 2026 M&amp;D South MotoRental. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7F2F1] py-8 px-4">
          <p className="text-sm text-[#5C4B4B]">Loading inquiry…</p>
        </main>
      }
    >
      <InquiryView />
    </Suspense>
  );
}
