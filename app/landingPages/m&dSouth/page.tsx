"use client";

/* =====================================================================
   1. IMPORTS + FONTS
   ===================================================================== */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, FormEvent, ReactNode, RefObject } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import emailjs from "@emailjs/browser";
import { DM_Sans, Poppins } from "next/font/google";
import type { DeliveryPoint } from "./DeliveryMap";

export const displayFont = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--rb-font-display",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});
export const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--rb-font-body",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

/* Leaflet needs the browser, so the maps are loaded after hydration. */
const ContactMap = dynamic(() => import("./ContactMap"), {
  ssr: false,
  loading: () => <p className="rb-map__loading">Loading map…</p>,
});
const DeliveryMap = dynamic(() => import("./DeliveryMap"), {
  ssr: false,
  loading: () => <p className="rb-map__loading">Loading map…</p>,
});

/* =====================================================================
   2. TYPES
   ===================================================================== */
type Category =
  | "daily-scooter" | "comfort-scooter" | "sport-scooter" | "adventure-scooter" | "big-bike" | "manual-scooter" | "car";
type Filter = "all" | Category;
type IconName =
  | "helmet" | "key" | "fuel" | "license" | "calendar" | "pin" | "wrench"
  | "shield" | "phone" | "mail" | "clock" | "check" | "star" | "arrow"
  | "menu" | "close" | "facebook" | "instagram" | "plus";

interface Motorcycle {
  id: string;
  name: string;
  category: Category;
  cc: number;
  transmission: string;
  fuel: string;
  rate?: number;
  status?: "coming-soon";
  desc: string;
  details: string[];
  img: string;
  alt: string;
}
interface QuickRate {
  label: string;
  h12: number;
  h24: number;
}
interface DepositTier {
  period: string;
  amount: number;
  note: string;
}
interface RateRow {
  label: string;
  daily: number;
  discount: string;
  deposits: DepositTier[];
}
interface Addon { name: string; price: string }
interface Policy { title: string; text: string }
interface Faq { q: string; a: string }
interface Testimonial {
  name: string;
  bike: string;
  length: string;
  rating: number;
  quote: string;
  span: "lg" | "md" | "sm";
}
interface Step { title: string; text: string; icon: IconName }
interface Stat { id: string; value: number; decimals: number; suffix: string; label: string }
interface Requirement { title: string; text: string }
interface WhyItem { title: string; text: string; icon: IconName }
interface NavItem { label: string; href: string }

interface InquiryFields {
  name: string;
  email: string;
  phone: string;
  bike: string;
  period: string;
  destination: string;
  address: string;
  message: string;
}
type Fulfillment = "pickup" | "delivery";
type FormStatus = "idle" | "sending" | "sent" | "error";

/* =====================================================================
   3. DATA  (all image URLs live here)
   ===================================================================== */
const px = (id: number, w = 1200): string =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const pin = (path: string): string => `https://i.pinimg.com/${path}`;

const IMAGES = {
  hero: px(2887804, 1600), // motorcycle parked on open road, water view
  about: "/m&dSouth/aboutUs.jpg", // brand poster with the three scooters
  inclusion: "/m&dSouth/inclusion.jpg", // helmets, raincoats, phone cover and holder
  why: px(5661487, 1000), // parked Motorcycle with helmet
  click: pin("736x/8e/af/db/8eafdb52cf5eb81317bc54864a1060fa.jpg"),
  pcx: pin("736x/b1/21/95/b121952373d56053d3aac8c4433e48a5.jpg"),
  aerox: pin("736x/99/75/d3/9975d3dd9a0a5f52733a8576bd4b1e5b.jpg"),
  fazzio: pin("736x/18/2d/a3/182da3e81e10da32f73ec38f60f805f3.jpg"),
  adv: pin("736x/dd/d6/e7/ddd6e76269cc347fffce4f237c36a912.jpg"),
  nmax: pin("1200x/b9/41/d3/b941d315ee7287af9bcfca077cb80fda.jpg"),
  lexi: pin("736x/cd/11/d6/cd11d6f2043b6d3caadfd1edf2249e1b.jpg"),
  sniper: pin("1200x/02/b7/df/02b7df6f50af7583762f04628db9e29b.jpg"),
  giorno: pin("736x/52/40/ef/5240ef74898fb7ef4d4b133bba71b98c.jpg"),
  click160: pin("1200x/31/1b/73/311b7318b8ddd75c58afd45f95f84ba4.jpg"),
  ninja: pin("736x/fa/44/48/fa44485359e992702393ed0ac176f40b.jpg"),
};

const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_PUBLIC_ID;
const CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const NAV: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Our Motorcycles", href: "#fleet" },
  { label: "Rates", href: "#rates" },
  { label: "Requirements", href: "#requirements" },
  { label: "How to Rent", href: "#how" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "helmet", title: "Helmet included", text: "Helmet included : For both rider and backride" },
  { icon: "shield", title: "No hidden fees", text: "Deposit and rate told upfront" },
  { icon: "clock", title: "Pickup from 7 AM", text: "Open until 10 PM on weekdays" },
  { icon: "calendar", title: "Daily rates from ₱500", text: "Weekly and monthly discounts" },
];

const CATEGORY_LABEL: Record<Category, string> = {
  "daily-scooter": "Daily Scooter",
  "comfort-scooter": "Comfort Scooter",
  "sport-scooter": "Sport Scooter",
  "adventure-scooter": "Adventure Scooter",
  "big-bike": "Big Bike",
  "manual-scooter": "Manual Scooter",
  car: "Car",
};

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "daily-scooter", label: "Daily Scooters" },
  { id: "comfort-scooter", label: "Comfort Scooters" },
  { id: "sport-scooter", label: "Sport Scooters" },
  { id: "adventure-scooter", label: "Adventure Scooters" },
  { id: "big-bike", label: "Big Bikes" },
  { id: "manual-scooter", label: "Manual Scooters" },
  { id: "car", label: "Cars" },
];

const MOTORCYCLES: Motorcycle[] = [
  {
    id: "click125",
    name: "Honda Click 125 V3 Black",
    category: "daily-scooter",
    cc: 125,
    transmission: "Automatic",
    fuel: "Gasoline",
    rate: 500,
    desc: "Lightweight, fuel-efficient, and easy to maneuver. Perfect for daily commutes, quick errands, and exploring the city.",
    details: ["Under-seat storage fits a helmet","Unli Mileage within NCR","Deposit ₱250, refunded on return","3 days rent 10% off only for daily rate."],
    img: IMAGES.click,
    alt: "Honda Click 125 V3 in black, parked on a city street",
  },
  {
    id: "pcx160",
    name: "Honda PCX 160 White",
    category: "comfort-scooter",
    cc: 157,
    transmission: "Automatic",
    fuel: "Gasoline",
    rate: 700,
    desc: "A premium scooter offering a comfortable ride, spacious storage, and smooth performance. Ideal for city cruising and longer journeys.",
    details: ["30-liter under-seat storage","Unli Mileage within NCR","Deposit ₱250, refunded on return","3 days rent 10% off only for daily rate."],
    img: IMAGES.pcx,
    alt: "Honda PCX 160 in white, parked outdoors",
  },
  {
    id: "aerox155",
    name: "Yamaha Aerox 155 Black Blue",
    category: "sport-scooter",
    cc: 155,
    transmission: "Automatic",
    fuel: "Gasoline",
    rate: 700,
    desc: "Sporty styling meets powerful performance. Perfect for riders who want a more aggressive look and an exciting riding experience.",
    details: ["Spacious under-seat storage","Unli Mileage within NCR","Deposit ₱250, refunded on return","3 days rent 10% off only for daily rate."],
    img: IMAGES.aerox,
    alt: "Yamaha Aerox 155 in black and blue",
  },
  {
    id: "fazzio",
    name: "Yamaha Mio Fazzio",
    category: "daily-scooter",
    cc: 125,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "Stylish, lightweight, and easy to ride. A great choice for casual city rides, quick errands, and everyday adventures.",
    details: [],
    img: IMAGES.fazzio,
    alt: "Yamaha Mio Fazzio scooter",
  },
  {
    id: "adv160",
    name: "Honda ADV 160",
    category: "adventure-scooter",
    cc: 157,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "Built for comfort and versatility, with an adventure-inspired design. Great for city commutes and exploring different roads.",
    details: [],
    img: IMAGES.adv,
    alt: "Honda ADV 160 adventure scooter",
  },
  {
    id: "nmax155",
    name: "Yamaha NMAX",
    category: "comfort-scooter",
    cc: 155,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A comfortable maxi-scooter with smooth performance and spacious seating. Ideal for longer rides, daily commutes, and weekend trips.",
    details: [],
    img: IMAGES.nmax,
    alt: "Yamaha NMAX maxi scooter",
  },
  {
    id: "lexi155",
    name: "Yamaha Lexi 155",
    category: "comfort-scooter",
    cc: 155,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A sleek maxi-scooter with a 155cc Blue Core VVA engine, built for smooth, efficient rides around the city and beyond.",
    details: [],
    img: IMAGES.lexi,
    alt: "Yamaha Lexi 155 scooter",
  },
  {
    id: "sniper155",
    name: "Yamaha Sniper 155",
    category: "manual-scooter",
    cc: 155,
    transmission: "6-speed manual",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A sporty underbone with sharp handling and punchy performance, great for riders who want a more engaging city ride.",
    details: [],
    img: IMAGES.sniper,
    alt: "Yamaha Sniper 155 underbone motorcycle",
  },
  {
    id: "giorno",
    name: "Honda Giorno",
    category: "daily-scooter",
    cc: 125,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A stylish retro-modern scooter that’s compact, fuel-efficient, and easy to ride for everyday city trips.",
    details: [],
    img: IMAGES.giorno,
    alt: "Honda Giorno scooter",
  },
  {
    id: "click160",
    name: "Honda Click 160",
    category: "daily-scooter",
    cc: 157,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A sporty, powerful scooter with a 157cc eSP+ engine for confident daily rides and weekend trips around town.",
    details: [],
    img: IMAGES.click160,
    alt: "Honda Click 160 scooter",
  },
  {
    id: "ninja400",
    name: "Kawasaki Ninja 400",
    category: "big-bike",
    cc: 399,
    transmission: "6-speed manual",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A lightweight sport bike with thrilling twin-cylinder power, built for confident rides on open roads.",
    details: [],
    img: IMAGES.ninja,
    alt: "Kawasaki Ninja 400 sport bike",
  },
];

const QUICK_RATES: QuickRate[] = [
  { label: "Click", h12: 500, h24: 700 },
  { label: "PCX and Aerox", h12: 800, h24: 1000 },
  { label: "Peek Season / In demand", h12: 900, h24: 1200 },
];

const RATES: RateRow[] = [
  {
    label: "Click 125",
    daily: 700,
    discount: "Weekly and Monthly — 10% off discount",
    deposits: [
      { period: "Daily", amount: 250, note: "No down payment needed" },
      { period: "Weekly", amount: 500, note: "50% down payment" },
      { period: "Monthly", amount: 1000, note: "50% down payment" },
    ],
  },
  {
    label: "PCX and Aerox",
    daily: 1000,
    discount: "Weekly and Monthly — 10% off discount",
    deposits: [
      { period: "Daily", amount: 250, note: "No down payment needed" },
      { period: "Weekly", amount: 1000, note: "50% down payment" },
      { period: "Monthly", amount: 1500, note: "50% down payment" },
    ],
  },
];

const INCLUSIONS: string[] = [
  "1–2 helmets (depending on unit availability)",
  "Motorcycle key",
  "OR/CR copy",
  "Basic motorcycle safety inspection",
  "Free phone holder",
  "Free 2 disposable raincoats",
  "Free phone plastic cover for rainy weather",
];

const ADDONS: Addon[] = [
  { name: "Couple Waterproof Raincoat Jacket and Pants", price: "₱180" },
  { name: "Couple Waterproof Thickened Poncho Raincoat", price: "₱200" },
];

const POLICIES: Policy[] = [
  { title: "Fuel", text: "Fuel is not included in the rental fee. All motorcycles must be returned with the same fuel level as upon pickup. A fixed charge of ₱100 per missing fuel bar will apply upon return." },
  { title: "Late return", text: "Late returns are subject to a charge of ₱150 per hour beyond the agreed return time. Approved rental extensions are subject to an additional ₱200 extension fee, plus the applicable rental rate. All extensions must be approved by M&D South Motorental and are subject to availability." },
  { title: "Provincial charge", text: "Provincial charges apply to destinations outside our standard service area. Rates depend on the destination, distance, motorcycle type, and rental duration. All provincial trips and destinations must be declared and approved before pickup. Additional charges may apply for unapproved destination changes." },
  { title: "Relocation", text: "Unauthorized relocation or destination changes without prior approval are subject to a charge of ₱5 per kilometer, calculated from the originally approved destination to the unauthorized destination. All destination changes must be reported to and approved by M&D South Motorental." },
];

const REQUIREMENTS: Requirement[] = [
  { title: "Valid Driver’s License", text: "Must have a valid Philippine or international driver’s license with a motorcycle restriction. Minimum age 18 above." },
  { title: "One Government ID", text: "Submit one valid government-issued ID in addition to your driver’s license. Please refer below for acceptable IDs." },
  { title: "Passport for Foreign Guests", text: "Foreign renters must provide a valid passport and their accommodation details. See below Foreign Nationals Section." },
  { title: "Security Deposit", text: "A refundable security deposit is required and will be returned after the unit passes inspection." },
  { title: "Rental Payment", text: "Full rental payment is required upon pickup. We accept Cash, GCash, Maya, and Bank transfer." },
  { title: "Return Condition", text: "Return the motorcycle on time, with the same fuel level and no new damage. All keys and accessories must be returned." },
];

const ACCEPTABLE_IDS: string[] = [
  "National ID",
  "SSS ID",
  "Passport",
  "Company ID",
  "Valid Student ID",
  "NBI Clearance",
  "Postal ID",
  "UMID",
];

const FOREIGN_REQUIREMENTS: { title: string; text: string }[] = [
  { title: "Passport", text: "A valid passport with at least six months of validity left before your trip." },
  { title: "Driver’s License", text: "A foreign license with a motorcycle restriction, or an International Driving Permit." },
  { title: "Hotel Booking", text: "A confirmed accommodation booking covering the dates of your rental." },
  { title: "Flight Ticket", text: "A confirmed return or onward flight ticket showing your departure date." },
];

const RENTAL_PERIODS: string[] = [
  "12 hours",
  "24 hours",
  "48 hours",
  "3 days – 5 days",
  "7 days",
  "25 days",
];

const WHY: WhyItem[] = [
  { title: "Affordable rates", text: "Daily rates start at ₱500. Rent for a week and the seventh day is on us.", icon: "calendar" },
  { title: "Well-maintained Motorcycles", text: "Every Motorcycle gets an oil, brake and tire check before it goes out, and a wash when it comes back.", icon: "wrench" },
  { title: "An easy process", text: "Send an inquiry, confirm the Motorcycle and dates, bring your documents. Pickup takes about 15 minutes.", icon: "key" },
  { title: "Flexible rental periods", text: "From one day to one month. Delivery and early pickup in nearby cities on request.", icon: "clock" },
  { title: "Support while you ride", text: "Call or message us during the rental. If something goes wrong on the road, someone picks up.", icon: "phone" },
];

const STEPS: Step[] = [
  { title: "Choose your motorcycle", text: "Browse the fleet and pick a Motorcycle that fits your trip and your license.", icon: "helmet" },
  { title: "Send us an inquiry", text: "Tell us the Motorcycle, your dates and how many riders. Use the form below, call or message.", icon: "mail" },
  { title: "Confirm details with the shop", text: "We reply with the rate, deposit and pickup time. Nothing is charged online.", icon: "license" },
  { title: "Pick up your motorcycle", text: "Show your documents, check the Motorcycle with us, take the keys and go.", icon: "key" },
];

const STATS: Stat[] = [
  { id: "bikes", value: 18, decimals: 0, suffix: "", label: "Motorcycles in the fleet" },
  { id: "renters", value: 2400, decimals: 0, suffix: "+", label: "Happy renters" },
  { id: "years", value: 6, decimals: 0, suffix: "", label: "Years operating" },
  { id: "rating", value: 4.9, decimals: 1, suffix: "/5", label: "Average rating" },
];

const TESTIMONIALS: Testimonial[] = [
  { name: "Daniel R.", bike: "Honda Click 125i", length: "5 days", rating: 5, span: "lg", quote: "I messaged in the morning and collected the Motorcycle that afternoon. The helmet fit, the tank was full, and my deposit was back before dinner." },
  { name: "Marielle S.", bike: "Yamaha NMAX 155", length: "1 month", rating: 5, span: "md", quote: "I rent monthly instead of buying. When the rear brake started to squeal they swapped the Motorcycle the same day." },
  { name: "Kenji T.", bike: "Royal Enfield Himalayan 411", length: "3 days", rating: 5, span: "sm", quote: "Rode to Tagaytay and back. I picked up a nail on the way and the roadside number answered in minutes." },
  { name: "Paolo and Ana", bike: "Yamaha Sniper 155", length: "Weekend", rating: 4, span: "sm", quote: "Clean Motorcycle and fair price. Pickup on Saturday took a while because of the queue, but the staff were friendly about it." },
  { name: "Chris L.", bike: "Honda CB500X", length: "1 week", rating: 5, span: "sm", quote: "Clear terms, no surprise charges at return. They walked around the Motorcycle with me and noted every scratch first." },
];

const FAQS: Faq[] = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Bring your passport and a valid license. A foreign license is accepted for up to 90 days after arrival if it carries a motorcycle class; otherwise bring an International Driving Permit." },
  { q: "What happens if the Motorcycle breaks down?", a: "Call the number on your contact card. We give basic roadside help within Las Piñas, Parañaque, Muntinlupa and Cavite, and swap the Motorcycle if it cannot be fixed on the spot. Punctures from road debris are your cost." },
  { q: "Can I take the Motorcycle on a ferry?", a: "Scooters and underbones can go on roll-on ferries on most Luzon routes if you tell us your route before you rent. Big Motorcycles stay on the main island. Ferry fares are yours." },
  { q: "What if I return late?", a: "You get a one-hour grace period. After that it is ₱100 per hour on scooters and underbones and ₱250 per hour on big Motorcycles, capped at one extra day. Message us if you are running behind and we will work it out." },
  { q: "Is there a mileage limit?", a: "150 km per day on scooters and underbones, 200 km per day on big Motorcycles. Extra kilometers are ₱5 each. Weekly and monthly rentals use the same daily allowance, added up." },
  { q: "How do I get my deposit back?", a: "We inspect the Motorcycle with you at return. If it is in the same condition and fuel level, the full deposit goes back the same day by cash or GCash." },
  { q: "Can I ride with a passenger?", a: "Yes, up to two people on any Motorcycle. A second helmet is ₱50 per day. The rider named on the rental must hold the license." },
  { q: "I have never ridden a manual. Which Motorcycle should I choose?", a: "Take a scooter. Automatics are the easiest to learn, and we will happily go over the controls with you at pickup." },
];

const CONTACT = {
  address: "FXGG+RPP Visda Apartment, Las Piñas, Metro Manila",
  phone: "09682556584",
  tel: "+639682556584",
  email: "mdsouthmotorental@gmail.com",
  facebook: "https://www.facebook.com/share/1EKVeXWtom/?mibextid=wwXIfr",
  hours: [
    { day: "Monday to Friday", time: "7 AM–10 PM" },
    { day: "Saturday and Sunday", time: "5 AM–11:59 PM" },
  ],
};

/* Inquiries are delivered to this inbox; the public contact address stays in CONTACT. */
const INQUIRY_EMAIL = "mdsouthmotorental@gmail.com";

/* =====================================================================
   4. CSS
   ===================================================================== */
export const CSS = `
html:has(.rb-root){scroll-behavior:smooth;scroll-padding-top:88px}
.rb-root{
  --rb-red:#C40306;--rb-red-deep:#8F0205;--rb-red-hi:#E8202A;
  --rb-black:#0C0707;--rb-ink:#1B1212;--rb-paper:#F7F2F1;--rb-white:#FFFFFF;
  --rb-line:#E2D3D2;--rb-mute:#5C4B4B;--rb-mute-dark:#D8C6C5;
  --rb-s1:4px;--rb-s2:8px;--rb-s3:16px;--rb-s4:24px;--rb-s5:32px;--rb-s6:48px;--rb-s7:64px;--rb-s8:96px;--rb-s9:128px;
  --rb-t12:.75rem;--rb-t14:.875rem;--rb-t16:1rem;--rb-t20:1.25rem;--rb-t28:1.75rem;
  --rb-t40:clamp(2rem,6vw,2.5rem);--rb-t64:clamp(2.5rem,9vw,4rem);--rb-t96:clamp(2.75rem,12vw,6rem);
  --rb-r-sm:4px;--rb-r-md:8px;--rb-r-lg:14px;
  --rb-shadow-1:0 1px 2px rgba(12,7,7,.08);--rb-shadow-2:0 18px 40px -18px rgba(12,7,7,.45);
  --rb-cut:24px;--rb-max:1240px;--rb-gutter:20px;--rb-ease:cubic-bezier(.22,.61,.36,1);
  --rb-fd:var(--rb-font-display),system-ui,Arial,sans-serif;
  --rb-fb:var(--rb-font-body),system-ui,Arial,sans-serif;
  font-family:var(--rb-fb);font-size:var(--rb-t16);line-height:1.6;color:var(--rb-ink);background:var(--rb-white);
  -webkit-font-smoothing:antialiased;overflow-x:clip;
}
.rb-root *,.rb-root *::before,.rb-root *::after{box-sizing:border-box}
.rb-root h1,.rb-root h2,.rb-root h3,.rb-root p,.rb-root ul,.rb-root ol,.rb-root dl,.rb-root dd,.rb-root figure{margin:0;padding:0}
.rb-root ul,.rb-root ol{list-style:none}
.rb-root a{color:inherit;text-decoration:none}
.rb-root button{font:inherit;color:inherit;cursor:pointer}
.rb-root :focus-visible{outline:3px solid var(--rb-red);outline-offset:3px}
.rb-dark :focus-visible,.rb-nav :focus-visible{outline-color:var(--rb-white)}
.rb-skip{position:absolute;left:var(--rb-s3);top:-80px;background:var(--rb-black);color:#fff;padding:var(--rb-s2) var(--rb-s3);z-index:100;transition:top .2s var(--rb-ease)}
.rb-skip:focus{top:var(--rb-s3)}
.rb-wrap{width:100%;max-width:var(--rb-max);margin-inline:auto;padding-inline:var(--rb-gutter)}
.rb-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--rb-s4)}
.rb-sec{padding-block:var(--rb-s7)}
.rb-paper{background:var(--rb-paper)}
.rb-dark{background:var(--rb-black);color:var(--rb-white)}
.rb-ic{flex:none;display:block}

/* type */
.rb-display{font-family:var(--rb-fd);font-weight:800;letter-spacing:-.035em;line-height:1}
.rb-h2{font-family:var(--rb-fd);font-weight:800;letter-spacing:-.03em;line-height:1.05;font-size:var(--rb-t40)}
.rb-h3{font-family:var(--rb-fd);font-weight:700;letter-spacing:-.02em;line-height:1.2;font-size:var(--rb-t20)}
.rb-lead{font-size:var(--rb-t20);line-height:1.5}
.rb-small{font-size:var(--rb-t14);line-height:1.5}
.rb-muted{color:var(--rb-mute)}
.rb-dark .rb-muted{color:var(--rb-mute-dark)}

/* section header */
.rb-sh{max-width:680px;margin-bottom:var(--rb-s6)}
.rb-sh--wide{max-width:none}
.rb-eyebrow{display:flex;align-items:center;gap:var(--rb-s2);font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);color:var(--rb-red);margin-bottom:var(--rb-s3)}
.rb-dark .rb-eyebrow{color:var(--rb-white)}
.rb-eyebrow__n{display:inline-grid;place-items:center;min-width:32px;height:24px;padding-inline:var(--rb-s2);background:var(--rb-red);color:#fff;font-size:var(--rb-t12);clip-path:polygon(0 0,100% 0,100% 60%,calc(100% - 8px) 100%,0 100%)}
.rb-sh .rb-h2{margin-bottom:var(--rb-s3)}
.rb-sh p{color:var(--rb-mute);font-size:var(--rb-t20);line-height:1.5}
.rb-dark .rb-sh p{color:var(--rb-mute-dark)}

/* buttons */
.rb-btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--rb-s2);min-height:48px;padding:0 var(--rb-s4);border:0;font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);line-height:1;white-space:nowrap;
  clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%);transition:background-color .2s var(--rb-ease),color .2s var(--rb-ease),transform .2s var(--rb-ease)}
.rb-btn:focus-visible{outline:3px solid currentColor;outline-offset:-7px}
.rb-btn .rb-ic{transition:transform .2s var(--rb-ease)}
.rb-btn:hover .rb-ic{transform:translateX(3px)}
.rb-btn:active{transform:translateY(1px)}
/* Scoped to the root so the white label beats the .rb-root button/a colour reset. */
.rb-root .rb-btn--primary{background:var(--rb-red);color:#fff}
.rb-btn--primary:hover{background:var(--rb-red-deep)}
.rb-btn--secondary{background:transparent;color:inherit;box-shadow:inset 0 0 0 2px currentColor}
.rb-btn--secondary:hover{background:var(--rb-black);color:#fff;box-shadow:none}
.rb-dark .rb-btn--secondary:hover,.rb-hero .rb-btn--secondary:hover{background:#fff;color:var(--rb-black)}
.rb-btn--link{padding:0;min-height:44px;clip-path:none;background:none;color:var(--rb-red);text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}
.rb-btn--link:hover{color:var(--rb-red-deep)}
.rb-dark .rb-btn--link{color:#fff}
.rb-nav .rb-btn--primary{background:#fff;color:var(--rb-red)}
.rb-nav .rb-btn--primary:hover{background:var(--rb-black);color:#fff}

/* logo: set in type, so it needs no image asset and stays crisp at any size */
.rb-logo{display:flex;flex-direction:column;justify-content:center;gap:calc(var(--lw,200px)*.02);color:#fff;line-height:1}
.rb-logo__mark{font-family:var(--rb-fd);font-weight:800;font-size:calc(var(--lw,200px)*.13);letter-spacing:-.04em;white-space:nowrap}
.rb-logo__sub{font-family:var(--rb-fd);font-weight:600;font-size:calc(var(--lw,200px)*.047);letter-spacing:.22em;text-transform:uppercase;opacity:.85;white-space:nowrap}

/* loader */
.rb-loader{position:fixed;inset:0;z-index:110;display:grid;place-content:center;justify-items:center;gap:var(--rb-s4);background:var(--rb-black);transition:opacity .4s var(--rb-ease),visibility .4s}
.rb-loader[data-done="1"]{opacity:0;visibility:hidden}
.rb-loader .rb-logo{animation:rb-pulse 1s ease-in-out infinite}
.rb-loader__bar{width:min(52vw,220px);height:3px;background:rgba(255,255,255,.18);overflow:hidden}
.rb-loader__bar i{display:block;height:100%;background:var(--rb-red-hi);transform:translateX(-100%);animation:rb-load 1s var(--rb-ease) forwards}
.rb-loader p{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);letter-spacing:.2em;text-transform:uppercase;color:var(--rb-mute-dark)}
@keyframes rb-pulse{50%{text-shadow:0 0 24px rgba(232,32,42,.9);transform:scale(1.02)}}
@keyframes rb-load{to{transform:none}}

/* nav */
.rb-nav{position:sticky;top:0;z-index:60;background:var(--rb-red);color:#fff;transition:box-shadow .25s var(--rb-ease)}
.rb-nav__in{display:flex;align-items:center;justify-content:space-between;gap:var(--rb-s4);height:80px;transition:height .25s var(--rb-ease)}
.rb-nav--small{box-shadow:var(--rb-shadow-2)}
.rb-nav--small .rb-nav__in{height:60px}
.rb-nav--small .rb-logo{--lw:150px}
.rb-nav__links{display:none;gap:var(--rb-s4)}
.rb-nav__links a{font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);padding:var(--rb-s2) 0;border-bottom:2px solid transparent;transition:border-color .2s var(--rb-ease)}
.rb-nav__links a:hover{border-bottom-color:#fff}
.rb-nav__cta{display:none}
.rb-burger{display:grid;place-items:center;width:48px;height:48px;background:none;border:0;color:#fff}
.rb-drawer{position:fixed;inset:0 0 0 auto;width:min(88vw,380px);background:var(--rb-black);color:#fff;z-index:80;padding:var(--rb-s4);display:flex;flex-direction:column;gap:var(--rb-s2);transform:translateX(100%);visibility:hidden;transition:transform .3s var(--rb-ease),visibility .3s}
.rb-drawer--open{transform:none;visibility:visible}
.rb-drawer__top{display:flex;justify-content:flex-end;margin-bottom:var(--rb-s3)}
.rb-drawer a.rb-drawer__link{display:flex;align-items:center;min-height:56px;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t20);border-bottom:1px solid rgba(255,255,255,.18)}
.rb-drawer .rb-btn{margin-top:var(--rb-s4)}
.rb-scrim{position:fixed;inset:0;background:rgba(12,7,7,.6);z-index:70;opacity:0;visibility:hidden;transition:opacity .3s var(--rb-ease),visibility .3s}
.rb-scrim--open{opacity:1;visibility:visible}

/* hero */
.rb-hero{position:relative;background:var(--rb-black);color:#fff;overflow:hidden;
  clip-path:polygon(0 0,100% 0,100% 100%,calc(var(--rb-gutter) + 96px) 100%,calc(var(--rb-gutter) + 80px) calc(100% - 16px),calc(var(--rb-gutter) + 64px) 100%,0 100%)}
.rb-hero__copy{position:relative;z-index:2;padding-top:var(--rb-s7);padding-bottom:var(--rb-s5)}
.rb-hero__kicker{display:flex;align-items:center;gap:var(--rb-s2);font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);margin-bottom:var(--rb-s4)}
.rb-hero__kicker i{display:block;width:14px;height:14px;background:var(--rb-red-hi);clip-path:polygon(0 0,50% 45%,100% 0,100% 55%,50% 100%,0 55%)}
.rb-hero h1{font-size:var(--rb-t96);max-width:9.5em;margin-bottom:var(--rb-s4)}
.rb-hero__copy p{max-width:34em;font-size:var(--rb-t20);line-height:1.5;color:var(--rb-mute-dark);margin-bottom:var(--rb-s5)}
.rb-actions{display:flex;flex-wrap:wrap;gap:var(--rb-s3);align-items:center}
.rb-hero__media{position:relative;z-index:1;margin:var(--rb-s5) calc(var(--rb-gutter)*-1) 0;aspect-ratio:4/3;overflow:hidden}
.rb-hero__media .rb-photo{position:absolute;inset:0;aspect-ratio:auto}
.rb-hero__par{position:absolute;inset:-8% 0;transform:translate3d(0,var(--rb-py,0px),0);will-change:transform}
.rb-hero__tag{position:absolute;left:var(--rb-gutter);bottom:var(--rb-s4);z-index:3;background:var(--rb-red);color:#fff;padding:var(--rb-s3) var(--rb-s4);clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)}
.rb-hero__tag b{display:block;font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t28);letter-spacing:-.03em;line-height:1}
.rb-hero__tag span{font-size:var(--rb-t12)}
.rb-trust{position:relative;z-index:3;background:var(--rb-black);border-top:1px solid rgba(255,255,255,.16);padding-block:var(--rb-s5) var(--rb-s7)}
.rb-trust__row{display:grid;grid-template-columns:1fr 1fr;gap:var(--rb-s4)}
.rb-trust__item{display:flex;flex-direction:column;gap:var(--rb-s2)}
.rb-trust__item .rb-ic{color:var(--rb-red-hi)}
.rb-trust__item b{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);line-height:1.3}
.rb-trust__item span{font-size:var(--rb-t12);color:var(--rb-mute-dark);line-height:1.4}

/* image treatment: one tint, one cut corner, one aspect ratio */
.rb-photo{position:relative;overflow:hidden;aspect-ratio:var(--ar,4/3);background:var(--rb-ink);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-photo img{object-fit:cover;filter:grayscale(.35) contrast(1.05);transition:transform .4s var(--rb-ease)}
.rb-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(196,3,6,.16),rgba(12,7,7,.28));mix-blend-mode:multiply;pointer-events:none}
.rb-hero__media .rb-photo{clip-path:none}
.rb-hero__media::after{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,var(--rb-black) 0,transparent 30%);pointer-events:none}

/* fleet */
.rb-filter{margin-bottom:var(--rb-s5)}
.rb-filter__label{display:block;font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);margin-bottom:var(--rb-s2);color:var(--rb-ink)}
.rb-filter__select{display:block;width:100%;min-height:48px;padding:0 var(--rb-s3);border:2px solid var(--rb-ink);background:#fff;font-family:var(--rb-fd);font-size:var(--rb-t14);color:var(--rb-ink);appearance:auto}
.rb-filter__select:focus-visible{outline:3px solid var(--rb-red);outline-offset:2px}
.rb-filter .rb-chips{display:none;margin-bottom:0}
.rb-chips{display:flex;flex-wrap:wrap;gap:var(--rb-s2);margin-bottom:var(--rb-s5)}
.rb-chip{min-height:44px;padding:0 var(--rb-s3);background:transparent;border:2px solid var(--rb-ink);font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);transition:background-color .2s var(--rb-ease),color .2s var(--rb-ease),border-color .2s var(--rb-ease)}
.rb-chip:hover{border-color:var(--rb-red);color:var(--rb-red)}
.rb-chip[aria-pressed="true"]{background:var(--rb-red);border-color:var(--rb-red);color:#fff}
@media (min-width:48rem){
  .rb-filter__label,.rb-filter__select{display:none}
  .rb-filter .rb-chips{display:flex}
}
.rb-strip{display:flex;align-items:flex-start;gap:var(--rb-s4);overflow-x:auto;scroll-snap-type:x proximity;padding:var(--rb-s2) var(--rb-gutter) var(--rb-s4);margin-inline:calc(var(--rb-gutter)*-1);scrollbar-color:var(--rb-red) var(--rb-line)}
.rb-card{display:flex;flex-direction:column;flex:0 0 min(82vw,320px);scroll-snap-align:start;background:#fff;border:1px solid var(--rb-line);border-radius:var(--rb-r-sm);box-shadow:var(--rb-shadow-1);transition:transform .25s var(--rb-ease),box-shadow .25s var(--rb-ease),border-color .25s var(--rb-ease)}
.rb-card:hover{transform:translateY(-6px);box-shadow:var(--rb-shadow-2);border-color:var(--rb-red)}
.rb-card:hover .rb-photo img{transform:scale(1.06)}
/* Brand artwork keeps its own colours: no tint, no grey wash. */
.rb-photo--plain img{filter:none}
.rb-photo--plain::after{content:none}
.rb-card__media{position:relative;padding:var(--rb-s2) var(--rb-s2) 0}
.rb-rate{position:absolute;left:var(--rb-s3);bottom:var(--rb-s3);z-index:3;background:var(--rb-red);color:#fff;padding:var(--rb-s3) var(--rb-s5);font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1;clip-path:polygon(0 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%)}
.rb-rate small{font-weight:600;font-size:var(--rb-t12);letter-spacing:0}
.rb-card--soon .rb-photo img{filter:grayscale(.7) contrast(1.02)}
.rb-soon{position:absolute;inset:var(--rb-s2) var(--rb-s2) 0;z-index:3;display:grid;place-content:center;justify-items:center;gap:var(--rb-s2);padding:var(--rb-s3);text-align:center;background:rgba(12,7,7,.66);color:#fff;
  clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-soon b{display:inline-flex;align-items:center;gap:var(--rb-s2);font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1.1;text-transform:uppercase}
.rb-soon b i{width:10px;height:10px;background:var(--rb-red-hi);animation:rb-blink 1.6s ease-in-out infinite}
.rb-soon span{font-size:var(--rb-t12);line-height:1.4;color:var(--rb-mute-dark);max-width:20em}
@keyframes rb-blink{50%{opacity:.3}}
.rb-soon-tag{display:inline-flex;align-items:center;min-height:44px;padding-inline:var(--rb-s3);font-family:var(--rb-fd);font-weight:600;font-size:var(--rb-t14);color:var(--rb-mute);box-shadow:inset 0 0 0 2px var(--rb-line)}
.rb-card__body{display:flex;flex-direction:column;flex:1;padding:var(--rb-s3) var(--rb-s3) var(--rb-s3)}
.rb-card__cat{font-size:var(--rb-t12);color:var(--rb-red);font-weight:700;margin-bottom:var(--rb-s1)}
.rb-card__body .rb-h3{margin-bottom:var(--rb-s3)}
.rb-specs{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:var(--rb-s4);padding-block:var(--rb-s2);margin-bottom:var(--rb-s3);border-block:1px dashed var(--rb-line)}
.rb-specs dt{font-size:var(--rb-t12);color:var(--rb-mute)}
.rb-specs dd{font-weight:700;font-size:var(--rb-t14)}
.rb-card__desc{font-size:var(--rb-t14);color:var(--rb-mute);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:var(--rb-s3);min-height:3em}
.rb-more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--rb-ease)}
.rb-more--open{grid-template-rows:1fr}
.rb-more>div{overflow:hidden}
.rb-more ul{display:grid;gap:var(--rb-s2);padding-bottom:var(--rb-s3);font-size:var(--rb-t14)}
.rb-more li{display:flex;gap:var(--rb-s2);align-items:flex-start}
.rb-more li .rb-ic{color:var(--rb-red);margin-top:2px}
.rb-card__actions{display:flex;flex-wrap:wrap;gap:var(--rb-s2);align-items:center;margin-top:auto;padding-top:var(--rb-s4)}
.rb-card__actions .rb-btn{min-height:44px;padding-inline:var(--rb-s3);font-size:13px}
@media (min-width:64rem){.rb-card__actions{flex-wrap:nowrap}}
.rb-note{margin-top:var(--rb-s3)}

/* rates */
.rb-rates{align-items:start}
.rb-receipt{grid-column:1/-1;position:relative;background:#fff;border:1px solid var(--rb-line);padding:var(--rb-s5) var(--rb-s4);margin-bottom:var(--rb-s3);box-shadow:var(--rb-shadow-2)}
.rb-receipt::after{content:"";position:absolute;left:-1px;right:-1px;bottom:-10px;height:10px;background:linear-gradient(135deg,#fff 50%,transparent 50%) 0 0/20px 10px,linear-gradient(225deg,#fff 50%,transparent 50%) 0 0/20px 10px;filter:drop-shadow(0 1px 0 var(--rb-line))}
.rb-receipt__head{display:flex;justify-content:space-between;gap:var(--rb-s3);align-items:flex-start;padding-bottom:var(--rb-s3);border-bottom:2px solid var(--rb-ink);margin-bottom:var(--rb-s3)}
.rb-receipt__head b{font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1.2;display:block}
.rb-receipt__row{padding-block:var(--rb-s3);border-bottom:1px dashed var(--rb-line)}
.rb-receipt__row h3{display:flex;justify-content:space-between;align-items:baseline;gap:var(--rb-s3);margin-bottom:var(--rb-s2)}
.rb-receipt__row h3 span{font-family:var(--rb-fb);font-weight:400;font-size:var(--rb-t14);color:var(--rb-mute);letter-spacing:0}
.rb-prices{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--rb-s3);margin-bottom:var(--rb-s2)}
.rb-prices dt{font-size:var(--rb-t12);color:var(--rb-mute)}
.rb-prices dd{font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t20);letter-spacing:-.02em;line-height:1.2;font-variant-numeric:tabular-nums}
.rb-prices dd small{display:block;font-family:var(--rb-fb);font-weight:700;font-size:var(--rb-t12);letter-spacing:0;color:var(--rb-red)}
.rb-receipt__dep{font-size:var(--rb-t14)}
.rb-receipt__foot{margin-top:var(--rb-s4);display:flex;flex-direction:column;gap:var(--rb-s3)}
.rb-quickrates{width:100%;border-collapse:collapse;margin-bottom:var(--rb-s4);font-size:var(--rb-t14)}
.rb-quickrates th,.rb-quickrates td{padding-block:var(--rb-s2);border-bottom:1px dashed var(--rb-line)}
.rb-quickrates thead th{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t12);text-transform:uppercase;letter-spacing:.04em;color:var(--rb-mute);text-align:right}
.rb-quickrates thead th:first-child{text-align:left}
.rb-quickrates tbody th{font-family:var(--rb-fd);font-weight:700;text-align:left}
.rb-quickrates td{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}
.rb-barcode{height:40px;background:repeating-linear-gradient(90deg,var(--rb-ink) 0 2px,transparent 2px 5px,var(--rb-ink) 5px 6px,transparent 6px 10px,var(--rb-ink) 10px 13px,transparent 13px 16px)}
.rb-rates__side{grid-column:1/-1;display:grid;gap:var(--rb-s4);align-content:start}
.rb-policy{grid-column:1/-1}
.rb-incl{background:var(--rb-black);color:#fff;padding:var(--rb-s5) var(--rb-s4);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-incl__head{text-transform:uppercase;letter-spacing:.04em}
.rb-incl__sub{font-size:var(--rb-t14);line-height:1.5;color:var(--rb-mute-dark);max-width:30em;margin-bottom:var(--rb-s3)}
.rb-incl__img{display:block;width:100%;height:auto;margin:var(--rb-s4) calc(var(--rb-s4)*-1) calc(var(--rb-s5)*-1)}
.rb-incl h3,.rb-addons h3,.rb-policy h3{margin-bottom:var(--rb-s3)}
.rb-incl li{display:flex;gap:var(--rb-s3);align-items:flex-start;padding-block:var(--rb-s2);font-size:var(--rb-t14);border-bottom:1px solid rgba(255,255,255,.14)}
.rb-incl li .rb-ic{color:var(--rb-red-hi);margin-top:1px}
.rb-addons li{display:flex;justify-content:space-between;gap:var(--rb-s3);padding-block:var(--rb-s2);border-bottom:1px dashed var(--rb-line);font-size:var(--rb-t14)}
.rb-addons li b{font-variant-numeric:tabular-nums;white-space:nowrap}
.rb-policy dl{display:grid;gap:var(--rb-s3)}
.rb-policy dt{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14)}
.rb-policy dd{font-size:var(--rb-t14);color:var(--rb-mute)}

/* requirements ticket */
.rb-ticket{display:grid;grid-template-columns:1fr;background:var(--rb-black);color:#fff;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-ticket__stub{background:var(--rb-red);padding:var(--rb-s5) var(--rb-s4);display:flex;flex-direction:column;gap:var(--rb-s3);justify-content:space-between;border-bottom:2px dashed rgba(255,255,255,.7)}
.rb-ticket__stub .rb-display{font-size:var(--rb-t28)}
.rb-ticket__list{padding:var(--rb-s4);display:grid;gap:0}
.rb-req{display:grid;grid-template-columns:auto 1fr;gap:var(--rb-s3);padding-block:var(--rb-s3);border-bottom:1px solid rgba(255,255,255,.14)}
.rb-req:last-child{border-bottom:0}
.rb-req__n{display:grid;place-items:center;width:32px;height:32px;border:2px solid var(--rb-red-hi);font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t14)}
.rb-req h3{margin-bottom:var(--rb-s1)}
.rb-req p{font-size:var(--rb-t14);color:var(--rb-mute-dark)}
.rb-req__lead{grid-column:1/-1}
.rb-ref{display:grid;grid-template-columns:1fr;gap:var(--rb-s4);margin-top:var(--rb-s4)}
.rb-ref__col{display:flex;flex-direction:column;gap:var(--rb-s3);padding:var(--rb-s4);color:#fff;background:var(--rb-black);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)}
.rb-ref__head{display:flex;align-items:center;gap:var(--rb-s2);padding-bottom:var(--rb-s3);border-bottom:1px solid rgba(255,255,255,.16)}
.rb-ref__icon{display:grid;place-items:center;flex:none;width:32px;height:32px;background:var(--rb-red);color:#fff;clip-path:polygon(0 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%)}
.rb-ref__head h3{font-size:var(--rb-t14);letter-spacing:.02em;text-transform:uppercase;line-height:1.2}
.rb-ref__count{margin-left:auto;flex:none;padding:2px var(--rb-s2);font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t12);color:var(--rb-mute-dark);box-shadow:inset 0 0 0 1px rgba(255,255,255,.24);white-space:nowrap}
.rb-ref__list{display:grid;grid-template-columns:1fr 1fr;gap:var(--rb-s2) var(--rb-s3)}
.rb-ref__list li{display:flex;gap:var(--rb-s2);align-items:center;font-size:clamp(1rem,3.2vw,1.25rem);line-height:1.35;color:#fff}
.rb-ref__list .rb-ic{flex:none;color:var(--rb-red-hi)}
.rb-ref__desc{font-size:var(--rb-t14);line-height:1.5;color:var(--rb-mute-dark)}
.rb-ref__list--ids li{font-family:var(--rb-fd);font-weight:700;font-size:clamp(1.125rem,3vw,1.5rem);letter-spacing:-.01em;line-height:1}
.rb-ref__list--detail{grid-template-columns:1fr;gap:var(--rb-s2)}
.rb-ref__list--detail li{align-items:flex-start;padding-block:var(--rb-s2);border-bottom:1px solid rgba(255,255,255,.12)}
.rb-ref__list--detail li:first-child{padding-top:0}
.rb-ref__list--detail li:last-child{padding-bottom:0;border-bottom:0}
.rb-ref__list--detail .rb-ic{margin-top:2px}
.rb-ref__list--detail b{display:block;margin-bottom:2px;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);line-height:1.3}
.rb-ref__list--detail p{font-size:var(--rb-t12);line-height:1.45;color:var(--rb-mute-dark)}
.rb-ref__note{margin-top:auto;padding-top:var(--rb-s3);border-top:1px solid rgba(255,255,255,.14);font-size:var(--rb-t14);line-height:1.5;color:var(--rb-mute-dark)}
.rb-ref__note b{color:#fff}

/* why us */
.rb-why{align-items:stretch}
.rb-why__hero{grid-column:1/-1;position:relative;background:var(--rb-red);color:#fff;padding:var(--rb-s5) var(--rb-s4);min-height:320px;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-why__hero .rb-photo{position:absolute;inset:0;aspect-ratio:auto;clip-path:none;opacity:.35}
.rb-why__hero>*:not(.rb-photo){position:relative;z-index:2}
.rb-why__hero .rb-display{font-size:var(--rb-t64);margin-bottom:var(--rb-s3)}
.rb-why__list{grid-column:1/-1;display:grid;gap:var(--rb-s5)}
.rb-why__item{border-top:2px solid var(--rb-ink);padding-top:var(--rb-s3)}
.rb-why__item .rb-ic{color:var(--rb-red);margin-bottom:var(--rb-s3)}
.rb-why__item .rb-h3{margin-bottom:var(--rb-s2)}
.rb-why__item p{color:var(--rb-mute);font-size:var(--rb-t14)}

/* how it works */
.rb-steps{position:relative}
.rb-track{position:absolute;left:27px;top:28px;bottom:28px;width:4px;background:var(--rb-line)}
.rb-track i{position:absolute;inset:0;background:var(--rb-red);transform:scaleY(var(--p,0));transform-origin:top}
.rb-steps ol{display:grid;gap:var(--rb-s6)}
.rb-step{position:relative;padding-left:80px;min-height:56px}
.rb-step__node{position:absolute;left:0;top:0;display:grid;place-items:center;width:56px;height:56px;background:var(--rb-ink);color:#fff;transition:background-color .3s var(--rb-ease);clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}
.rb-step--on .rb-step__node{background:var(--rb-red)}
.rb-step h3{margin-bottom:var(--rb-s1)}
.rb-step p{color:var(--rb-mute);font-size:var(--rb-t14);max-width:30em}
.rb-step__n{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t12);color:var(--rb-red)}

/* about */
.rb-about{align-items:center}
.rb-about__img{grid-column:1/-1;--ar:5/4}
.rb-about__txt{grid-column:1/-1}
.rb-about__txt p{margin-bottom:var(--rb-s3);color:var(--rb-mute-dark)}
.rb-mission{margin-top:var(--rb-s4);padding-left:var(--rb-s4);border-left:4px solid var(--rb-red)}
.rb-mission b{display:block;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t20);line-height:1.3;color:#fff;margin-bottom:var(--rb-s2)}
.rb-stats{display:grid;grid-template-columns:1fr 1fr;gap:var(--rb-s5) var(--rb-s4);margin-top:var(--rb-s7);padding-top:var(--rb-s5);border-top:1px solid rgba(255,255,255,.2)}
.rb-stat b{display:block;font-family:var(--rb-fd);font-weight:800;font-size:var(--rb-t64);letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums}
.rb-stat span{font-size:var(--rb-t14);color:var(--rb-mute-dark)}

/* testimonials */
.rb-reviews{align-items:stretch}
.rb-review{grid-column:1/-1;display:flex;flex-direction:column;justify-content:space-between;gap:var(--rb-s4);padding:var(--rb-s4);background:#fff;border:1px solid var(--rb-line);border-radius:var(--rb-r-sm)}
.rb-review--lg{background:var(--rb-red);color:#fff;border-color:var(--rb-red);padding:var(--rb-s5) var(--rb-s4)}
.rb-review--lg blockquote{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t28);letter-spacing:-.025em;line-height:1.2}
.rb-review blockquote{margin:0;font-size:var(--rb-t16)}
.rb-stars{display:flex;gap:2px;color:var(--rb-red)}
.rb-review--lg .rb-stars{color:#fff}
.rb-stars .rb-off{opacity:.25}
.rb-review footer b{display:block;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14)}
.rb-review footer span{font-size:var(--rb-t12);color:var(--rb-mute)}
.rb-review--lg footer span{color:var(--rb-mute-dark);color:#fff}

/* faq */
.rb-faq{align-items:start}
.rb-faq__side,.rb-faq__list{grid-column:1/-1}
.rb-acc{border-top:2px solid var(--rb-ink)}
.rb-acc:last-child{border-bottom:2px solid var(--rb-ink)}
.rb-acc__btn{display:flex;width:100%;align-items:center;justify-content:space-between;gap:var(--rb-s3);min-height:64px;padding:var(--rb-s3) 0;background:none;border:0;text-align:left;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t16);letter-spacing:-.01em;line-height:1.3}
.rb-acc__btn:hover{color:var(--rb-red)}
.rb-acc__btn .rb-ic{color:var(--rb-red);transition:transform .25s var(--rb-ease)}
.rb-acc__btn[aria-expanded="true"] .rb-ic{transform:rotate(45deg)}
.rb-acc__panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--rb-ease)}
.rb-acc__panel--open{grid-template-rows:1fr}
.rb-acc__panel>div{overflow:hidden}
.rb-acc__panel p{padding-bottom:var(--rb-s4);color:var(--rb-mute);max-width:40em}

/* contact */
.rb-contact{align-items:start}
.rb-contact__info,.rb-form{grid-column:1/-1}
.rb-info{display:grid;gap:var(--rb-s4);margin-bottom:var(--rb-s5)}
.rb-info li{display:flex;gap:var(--rb-s3);align-items:flex-start}
.rb-info .rb-ic{color:var(--rb-red-hi);margin-top:2px}
.rb-info b{display:block;font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14)}
.rb-info a:hover{text-decoration:underline;text-underline-offset:4px}
.rb-map{position:relative;z-index:0;isolation:isolate;aspect-ratio:16/10;overflow:hidden;background:var(--rb-ink);
  clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-contact__info .rb-map{margin-top:var(--rb-s4)}
.rb-map__canvas{position:absolute;inset:0;width:100%;height:100%;background:var(--rb-ink);font-family:var(--rb-fb)}
.rb-map__loading{position:absolute;inset:0;display:grid;place-items:center;color:var(--rb-mute-dark);font-size:var(--rb-t14);
  background:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px) 0 0/32px 32px,linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px) 0 0/32px 32px,var(--rb-ink)}
.rb-map .leaflet-tile-pane{filter:grayscale(.4) contrast(1.02)}
.rb-map .leaflet-bar{border:0;border-radius:0;box-shadow:var(--rb-shadow-2)}
.rb-map .leaflet-bar a{background:#fff;color:var(--rb-ink);border:0;border-bottom:1px solid var(--rb-line);border-radius:0}
.rb-map .leaflet-bar a:last-child{border-bottom:0}
.rb-map .leaflet-bar a:hover{background:var(--rb-red);color:#fff}
.rb-map .leaflet-control-attribution{background:rgba(255,255,255,.86);color:var(--rb-ink);font-size:11px}
.rb-map .leaflet-control-attribution a{color:var(--rb-red-deep);text-decoration:underline}
.rb-map .leaflet-popup-content-wrapper{background:var(--rb-black);color:#fff;border-radius:var(--rb-r-sm);box-shadow:var(--rb-shadow-2)}
.rb-map .leaflet-popup-content{margin:var(--rb-s3) var(--rb-s4);font-family:var(--rb-fb);font-size:var(--rb-t14);line-height:1.5}
.rb-map .leaflet-popup-tip{background:var(--rb-black)}
.rb-map .leaflet-container a.leaflet-popup-close-button{color:var(--rb-mute-dark)}
.rb-map .leaflet-container a.leaflet-popup-close-button:hover{color:#fff}
.rb-pin{background:none;border:0}
.rb-map :focus-visible{outline:3px solid var(--rb-red-hi);outline-offset:2px}
.rb-root .hidden{display:none}
.rb-socials{display:flex;gap:var(--rb-s2);margin-top:var(--rb-s4)}
.rb-socials a{display:grid;place-items:center;width:44px;height:44px;box-shadow:inset 0 0 0 2px currentColor;transition:background-color .2s var(--rb-ease),color .2s var(--rb-ease)}
.rb-socials a:hover{background:#fff;color:var(--rb-black)}
.rb-form{position:relative;background:#fff;color:var(--rb-ink);padding:var(--rb-s5) var(--rb-s4);clip-path:polygon(0 0,100% 0,100% calc(100% - var(--rb-cut)),calc(100% - var(--rb-cut)) 100%,0 100%)}
.rb-form .rb-h3{margin-bottom:var(--rb-s4)}
.rb-fields{display:grid;grid-template-columns:1fr;gap:var(--rb-s3);margin-bottom:var(--rb-s4)}
.rb-field label{display:block;font-weight:700;font-size:var(--rb-t14);margin-bottom:var(--rb-s1)}
.rb-field .rb-optional{font-weight:400;font-size:var(--rb-t12);color:var(--rb-mute);letter-spacing:0;text-transform:none}
.rb-field input,.rb-field select,.rb-field textarea{width:100%;min-height:48px;padding:var(--rb-s2) var(--rb-s3);font:inherit;color:var(--rb-ink);background:var(--rb-paper);border:2px solid var(--rb-line);border-radius:var(--rb-r-sm);transition:border-color .2s var(--rb-ease)}
.rb-field textarea{min-height:128px;resize:vertical}
.rb-field input:hover,.rb-field select:hover,.rb-field textarea:hover{border-color:var(--rb-mute)}
.rb-field input:focus-visible,.rb-field select:focus-visible,.rb-field textarea:focus-visible{outline:3px solid var(--rb-red);outline-offset:0;border-color:var(--rb-red)}
.rb-field--full{grid-column:1/-1}
.rb-field--err input,.rb-field--err select,.rb-field--err textarea,.rb-field--err .rb-pick{border-color:var(--rb-red);background:#FCF1F1}
.rb-err{margin-top:var(--rb-s1);font-size:var(--rb-t12);font-weight:700;color:var(--rb-red);line-height:1.4}
.rb-hint{margin-top:var(--rb-s1);font-size:var(--rb-t12);color:var(--rb-mute);line-height:1.4}
.rb-pick{display:flex;align-items:center;justify-content:space-between;gap:var(--rb-s3);width:100%;min-height:48px;padding:var(--rb-s2) var(--rb-s3);background:var(--rb-paper);border:2px solid var(--rb-line);border-radius:var(--rb-r-sm);text-align:left;font-size:var(--rb-t16);color:var(--rb-mute);transition:border-color .2s var(--rb-ease)}
.rb-pick:hover{border-color:var(--rb-mute)}
.rb-pick .rb-ic{color:var(--rb-red)}
.rb-pick--set{color:var(--rb-ink);font-weight:700}
.rb-pick__panel{display:grid;grid-template-columns:1fr;gap:var(--rb-s3);margin-top:var(--rb-s2);padding:var(--rb-s3);background:#fff;border:2px dashed var(--rb-line)}
.rb-map--form{aspect-ratio:16/11;margin-bottom:var(--rb-s2)}
.rb-form__alert{margin-bottom:var(--rb-s3);padding:var(--rb-s2) var(--rb-s3);border-left:4px solid var(--rb-red);background:#FCF1F1;color:var(--rb-red);font-size:var(--rb-t14);font-weight:700}
.rb-form__ok{display:grid;grid-template-columns:auto 1fr;gap:var(--rb-s2);margin-bottom:var(--rb-s3);padding:var(--rb-s3);border-left:4px solid var(--rb-ink);background:var(--rb-paper);font-size:var(--rb-t14)}
.rb-form__ok>.rb-ic{color:var(--rb-red);margin-top:2px}
.rb-form__ok b{display:block;font-family:var(--rb-fd);font-weight:700}
.rb-form__ok p{color:var(--rb-mute);margin-top:var(--rb-s1)}
.rb-form__ok .rb-btn{margin-top:var(--rb-s3)}
.rb-form__busy{position:absolute;inset:0;z-index:3;display:grid;place-content:center;justify-items:center;gap:var(--rb-s3);padding:var(--rb-s4);text-align:center;background:rgba(255,255,255,.86);backdrop-filter:blur(2px);font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);color:var(--rb-red-deep);text-transform:uppercase;letter-spacing:.08em}
.rb-form__busy p{max-width:24em;line-height:1.4}
.rb-spinner{width:34px;height:34px;border:3px solid rgba(196,3,6,.2);border-top-color:var(--rb-red);border-radius:999px;animation:rb-spin .8s linear infinite}
@keyframes rb-spin{to{transform:rotate(360deg)}}
.rb-sent{display:grid;place-content:center;justify-items:center;text-align:center;gap:var(--rb-s2)}
.rb-sent__icon{display:grid;place-items:center;width:64px;height:64px;margin-bottom:var(--rb-s2);background:var(--rb-red);color:#fff;clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)}
.rb-sent h3{font-size:var(--rb-t28);line-height:1.15;max-width:20em}
.rb-sent p{color:var(--rb-mute);font-size:var(--rb-t14);line-height:1.55;max-width:34em}
.rb-sent .rb-btn{margin-top:var(--rb-s3)}

/* footer */
.rb-footer{background:var(--rb-black);color:#fff;padding-block:var(--rb-s7) var(--rb-s5)}
.rb-footer__grid{display:grid;grid-template-columns:1fr;gap:var(--rb-s6)}
.rb-footer h3{font-family:var(--rb-fd);font-weight:700;font-size:var(--rb-t14);margin-bottom:var(--rb-s3)}
.rb-footer li{margin-bottom:var(--rb-s1)}
.rb-footer li a{display:inline-flex;align-items:center;min-height:36px;font-size:var(--rb-t14);color:var(--rb-mute-dark)}
.rb-footer li a:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
.rb-footer p{font-size:var(--rb-t14);color:var(--rb-mute-dark);max-width:26em;margin-top:var(--rb-s3)}
.rb-copy{margin-top:var(--rb-s7);padding-top:var(--rb-s4);border-top:1px solid rgba(255,255,255,.16);font-size:var(--rb-t12);color:var(--rb-mute-dark)}

/* reveal */
.rb-js .rb-rv{opacity:0;transform:translateY(16px);transition:opacity .4s var(--rb-ease) calc(var(--d,0)*70ms),transform .4s var(--rb-ease) calc(var(--d,0)*70ms)}
.rb-js .rb-rv.rb-in{opacity:1;transform:none}

/* tablet */
@media (min-width:768px){
  .rb-root{--rb-gutter:32px}
  .rb-trust__row{grid-template-columns:repeat(4,1fr)}
  .rb-fields{grid-template-columns:1fr 1fr}
  .rb-pick__panel{grid-template-columns:1fr 1fr}
  .rb-why__list{grid-template-columns:1fr 1fr;column-gap:var(--rb-s5)}
  .rb-why__item:nth-child(even){margin-top:var(--rb-s6)}
  .rb-stats{grid-template-columns:repeat(4,1fr)}
  .rb-review--lg{grid-column:span 7}
  .rb-review--md{grid-column:span 5}
  .rb-review--sm{grid-column:span 4}
  .rb-footer__grid{grid-template-columns:1.4fr 1fr 1.2fr}
  .rb-ticket{grid-template-columns:260px 1fr}
  .rb-ticket__stub{border-bottom:0;border-right:2px dashed rgba(255,255,255,.7)}
  .rb-ticket__list{grid-template-columns:1fr 1fr;column-gap:var(--rb-s5);padding:var(--rb-s5)}
  .rb-ref{grid-template-columns:1fr 1fr;gap:var(--rb-s4)}
  .rb-ref__col{padding:var(--rb-s5)}
  .rb-ref__list--ids{gap:var(--rb-s3) var(--rb-s4)}
}

/* desktop */
@media (min-width:1024px){
  .rb-sec{padding-block:var(--rb-s8)}
  .rb-nav__links{display:flex}
  .rb-nav__cta{display:inline-flex}
  .rb-burger,.rb-drawer,.rb-scrim{display:none}
  .rb-hero__copy{padding-top:var(--rb-s8);padding-bottom:var(--rb-s6);min-height:640px}
  .rb-hero h1{max-width:8em}
  .rb-hero__media{position:absolute;top:0;right:0;bottom:0;width:56%;margin:0;aspect-ratio:auto}
  .rb-hero__media::before{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(90deg,var(--rb-black) 0,rgba(12,7,7,.55) 35%,transparent 70%);pointer-events:none}
  .rb-hero__tag{left:auto;right:var(--rb-s6);bottom:var(--rb-s6)}
  .rb-trust__row{gap:var(--rb-s6)}
  .rb-strip{margin-inline:0;padding-inline:0;padding-right:var(--rb-gutter)}
  .rb-card{flex-basis:340px}
  .rb-receipt{grid-column:1/8;margin-bottom:0;padding:var(--rb-s6)}
  .rb-rates__side{grid-column:8/-1}
  .rb-policy{grid-column:1/-1;margin-top:var(--rb-s5)}
  .rb-policy dl{grid-template-columns:1fr 1fr;grid-template-rows:repeat(2,auto);grid-auto-flow:column;column-gap:var(--rb-s6);row-gap:var(--rb-s4);align-items:start}
  .rb-why__hero{grid-column:1/6;min-height:520px;padding:var(--rb-s6)}
  .rb-why__list{grid-column:7/-1;align-content:start}
  .rb-steps ol{grid-template-columns:repeat(4,1fr);gap:var(--rb-s5)}
  .rb-track{left:28px;right:28px;top:28px;bottom:auto;width:auto;height:4px}
  .rb-track i{transform:scaleX(var(--p,0));transform-origin:left}
  .rb-step{padding:80px 0 0}
  .rb-about__img{grid-column:1/6;--ar:4/5}
  .rb-about__txt{grid-column:7/-1}
  .rb-faq__side{grid-column:1/5;position:sticky;top:112px}
  .rb-faq__list{grid-column:6/-1}
  .rb-contact__info{grid-column:1/6}
  .rb-form{grid-column:7/-1;padding:var(--rb-s6)}
  .rb-footer__grid{gap:var(--rb-s8)}
}

/* mobile hero: the photo sits behind the copy instead of below it */
@media (max-width:1023px){
  .rb-hero__top{position:relative}
  .rb-hero__media{position:absolute;inset:0;margin:0;aspect-ratio:auto}
  .rb-hero__media::after{background:linear-gradient(180deg,rgba(12,7,7,.82) 0%,rgba(12,7,7,.55) 40%,rgba(12,7,7,.88) 100%)}
  .rb-hero__copy{padding-bottom:var(--rb-s9)}
}

@media (min-width:1024px) and (max-width:1199px){
  .rb-nav__links{gap:var(--rb-s3)}
}

@media (min-width:1440px){
  .rb-root{--rb-max:1320px}
}

@media (prefers-reduced-motion:reduce){
  html:has(.rb-root){scroll-behavior:auto}
  .rb-soon b i{animation:none}
  .rb-root *,.rb-root *::before,.rb-root *::after{transition-duration:.01ms!important;animation-duration:.01ms!important}
  .rb-js .rb-rv{opacity:1;transform:none}
  .rb-hero__par{transform:none}
  .rb-card:hover{transform:none}
}
`;

/* =====================================================================
   5. HOOKS
   ===================================================================== */
const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True once the element has entered the viewport. */
function useInView<T extends HTMLElement>(ref: RefObject<T | null>): boolean {
  const [seen, setSeen] = useState<boolean>(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("rb-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

/** True once the page has scrolled past `limit` px. */
function useScrolled(limit: number): boolean {
  const [scrolled, setScrolled] = useState<boolean>(false);
  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > limit);
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [limit]);
  return scrolled;
}

/** 0 to 1 as the element scrolls through the viewport. */
function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>): number {
  const [p, setP] = useState<number>(0);
  useEffect(() => {
    let raf = 0;
    const update = (): void => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const value = (window.innerHeight * 0.8 - r.top) / r.height;
      setP(Math.min(1, Math.max(0, value)));
    };
    const onScroll = (): void => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    raf = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return p;
}

/** Counts from 0 to `target` once `active` turns true. */
function useCountUp(target: number, active: boolean, ms = 1400): number {
  const [value, setValue] = useState<number>(0);
  useEffect(() => {
    if (!active) return;
    const duration = prefersReducedMotion() ? 1 : ms;
    let raf = 0;
    let start = 0;
    const tick = (now: number): void => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / duration);
      setValue(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [active, target, ms]);
  return value;
}

/* =====================================================================
   6. ICONS (one stroke weight, one 24px grid)
   ===================================================================== */
const ICON_PATHS: Record<IconName, ReactNode> = {
  helmet: (<><path d="M3 14c0-5 4-9 9-9s9 4 9 9v3H9a6 6 0 0 1-6-3Z" /><path d="M11 14h10" /></>),
  key: (<><circle cx="7.5" cy="15.5" r="3.5" /><path d="M10 13 20 3M16 7l3 3M13 10l2 2" /></>),
  fuel: (<><path d="M5 21V4h9v17M3 21h13M14 9h3l2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3M8 8h3" /></>),
  license: (<><rect x="3" y="5" width="18" height="14" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.6-2 5.400-2 6 0M15 10h3M15 14h3" /></>),
  calendar: (<><rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  pin: (<><path d="M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></>),
  wrench: (<path d="M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940l-3.760 3.760z" />),
  shield: (<><path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6Z" /><path d="m9 12 2 2 4-4" /></>),
  phone: (<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />),
  mail: (<><rect x="3" y="5" width="18" height="14" /><path d="m3 7 9 6 9-6" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  check: (<path d="m5 12.500 4.500 4.500L19 7.500" />),
  star: (<path d="m12 3 2.800 5.800 6.200.9-4.500 4.400 1.100 6.200L12 17.300l-5.600 3 1.100-6.200L3 9.700l6.200-.9Z" fill="currentColor" />),
  arrow: (<path d="M4 12h15M13 6l6 6-6 6" />),
  menu: (<path d="M3 7h18M3 12h18M3 17h18" />),
  close: (<path d="M5 5l14 14M19 5 5 19" />),
  facebook: (<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" />),
  instagram: (<><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.500" /><path d="M17 7h.01" /></>),
  plus: (<path d="M12 5v14M5 12h14" />),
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
   7. UI PRIMITIVES
   ===================================================================== */
const peso = (n: number): string => `₱${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

/** Today's date as YYYY-MM-DD, in the visitor's own timezone. */
const todayISO = (): string => {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

const fmtDate = (iso: string): string => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
};

const fmtTime = (value: string): string => {
  const [h, m] = value.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return value;
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${`${m}`.padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/* Used to move focus to the first field the visitor needs to fix. */
const FIELD_IDS: Record<string, string> = {
  name: "rb-f-name",
  email: "rb-f-email",
  phone: "rb-f-phone",
  bike: "rb-f-bike",
  pickupDate: "rb-f-pick",
  pickupTime: "rb-f-pick",
  address: "rb-f-addr",
  message: "rb-f-msg",
};

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return (
    <div ref={ref} className={`rb-rv ${seen ? "rb-in" : ""} ${className}`.trim()} style={{ "--d": delay } as CSSProperties}>
      {children}
    </div>
  );
}

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "link";
  href?: string;
  onClick?: () => void;
  expanded?: boolean;
  controls?: string;
  arrow?: boolean;
}
function Button({ children, variant = "primary", href, onClick, expanded, controls, arrow = false }: ButtonProps) {
  const cls = `rb-btn rb-btn--${variant}`;
  const inner = (<>{children}{arrow ? <Icon name="arrow" size={18} /> : null}</>);
  if (href) return <a className={cls} href={href}>{inner}</a>;
  return (
    <button type="button" className={cls} onClick={onClick} aria-expanded={expanded} aria-controls={controls}>
      {inner}
    </button>
  );
}

function Photo({ src, alt, sizes, preload = false, ratio, className = "" }:
  { src: string; alt: string; sizes: string; preload?: boolean; ratio?: string; className?: string }) {
  const style = ratio ? ({ "--ar": ratio } as CSSProperties) : undefined;
  return (
    <div className={`rb-photo ${className}`.trim()} style={style}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} loading={preload ? undefined : "lazy"} />
    </div>
  );
}

function SectionHeader({ num, label, title, intro, wide }: { num: string; label: string; title: string; intro?: string; wide?: boolean }) {
  return (
    <Reveal className={`rb-sh${wide ? " rb-sh--wide" : ""}`}>
      <p className="rb-eyebrow"><span className="rb-eyebrow__n">{num}</span>{label}</p>
      <h2 className="rb-h2">{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </Reveal>
  );
}

function Logo({ width }: { width: number }) {
  return (
    <span className="rb-logo" style={{ "--lw": `${width}px` } as CSSProperties}>
      <span className="rb-logo__mark">M&amp;D South</span>
      <span className="rb-logo__sub">Motorcycle Rental</span>
    </span>
  );
}

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const v = useCountUp(stat.value, seen);
  const text = stat.decimals ? v.toFixed(stat.decimals) : peso(Math.round(v)).replace("₱", "");
  return (
    <div className="rb-stat" ref={ref}>
      <b>{text}{stat.suffix}</b>
      <span>{stat.label}</span>
    </div>
  );
}

/* =====================================================================
   8. SECTIONS
   ===================================================================== */
/* First-visit loader: the logo pulses while the page settles, then fades out. */
function Loader() {
  const [done, setDone] = useState<boolean>(false);
  useEffect(() => {
    let timer = 0;
    // Skip only inside the index page's preview iframes; every real page load gets the full hold.
    let inPreview = false;
    try { inPreview = window.self !== window.top && window.top?.location.pathname === "/"; } catch { inPreview = false; }
    if (inPreview || prefersReducedMotion()) { setDone(true); return; }
    const started = performance.now();
    const finish = () => {
      timer = window.setTimeout(() => setDone(true), Math.max(0, 1000 - (performance.now() - started)));
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("load", finish); };
  }, []);
  return (
    <div className="rb-loader" data-done={done ? "1" : "0"} role="status" aria-label="Loading M&D South MotoRental" aria-hidden={done}>
      <Logo width={220} />
      <div className="rb-loader__bar"><i /></div>
      <p>Rent. Ride. Repeat.</p>
    </div>
  );
}

function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`rb-nav ${scrolled ? "rb-nav--small" : ""}`}>
      <div className="rb-wrap rb-nav__in">
        <a href="#home" aria-label="M&D South MotoRental, home"><Logo width={200} /></a>
        <nav aria-label="Main">
          <ul className="rb-nav__links">
            {NAV.map((n) => (<li key={n.href}><a href={n.href}>{n.label}</a></li>))}
          </ul>
        </nav>
        <div className="rb-nav__cta"><Button href="#contact">Contact Us</Button></div>
        <button type="button" className="rb-burger" aria-label="Open menu" aria-expanded={open} aria-controls="rb-drawer" onClick={() => setOpen(true)}>
          <Icon name="menu" />
        </button>
      </div>
      <div className={`rb-scrim ${open ? "rb-scrim--open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="rb-drawer" className={`rb-drawer ${open ? "rb-drawer--open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="rb-drawer__top">
          <button type="button" className="rb-burger" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <Icon name="close" />
          </button>
        </div>
        {NAV.map((n) => (
          <a key={n.href} className="rb-drawer__link" href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{n.label}</a>
        ))}
        <a className="rb-btn rb-btn--primary" href="#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Contact Us</a>
      </div>
    </header>
  );
}

function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const parRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = (): void => {
      raf = 0;
      const media = mediaRef.current;
      const par = parRef.current;
      if (!media || !par) return;
      const y = Math.min(window.scrollY, media.offsetHeight + 200);
      par.style.setProperty("--rb-py", `${(y * 0.08).toFixed(1)}px`);
    };
    const onScroll = (): void => { if (!raf) raf = window.requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="home" className="rb-hero" aria-labelledby="rb-hero-title">
      <div className="rb-hero__top">
        <div className="rb-hero__media" ref={mediaRef}>
          <div className="rb-hero__par" ref={parRef}>
            <Photo src={IMAGES.hero} alt="A rental motorcycle parked on an open road beside the water, ready for pickup" sizes="(min-width:1024px) 56vw, 100vw" preload ratio="16/9" />
          </div>
          <div className="rb-hero__tag"><b>₱500</b><span>per day, helmet included</span></div>
        </div>
        <div className="rb-wrap rb-hero__copy">
          <p className="rb-hero__kicker"><i aria-hidden="true" />Motorcycle rental in Las Piñas City</p>
          <h1 id="rb-hero-title" className="rb-display">Motorcycles for rent in Las Piñas.</h1>
          <p>Explore more with M&amp;D South Motorental! Affordable, reliable, and hassle-free motorcycle rentals for your everyday rides and adventures.</p>
          <div className="rb-actions">
            <Button href="#fleet" arrow>View Our Motorcycles</Button>
            <Button href="#rates" variant="secondary">Rates &amp; Requirements</Button>
          </div>
        </div>
      </div>
      <div className="rb-trust">
        <div className="rb-wrap">
          <ul className="rb-trust__row">
            {TRUST.map((t) => (
              <li key={t.title} className="rb-trust__item">
                <Icon name={t.icon} size={28} />
                <b>{t.title}</b>
                <span>{t.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Fleet() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = MOTORCYCLES.filter((m) => filter === "all" || m.category === filter);
  return (
    <section id="fleet" className="rb-sec rb-paper" aria-labelledby="rb-fleet-title">
      <div className="rb-wrap">
        <SectionHeader num="01" label="Our Motorcycles" title="Pick the Motorcycle that fits your trip." wide
          intro="Choose from our selection of well-maintained motorcycles, perfect for city rides, daily errands, weekend getaways, and provincial adventures. Quality rides, affordable rates, and hassle-free bookings." />
        <h3 id="rb-fleet-title" className="rb-small rb-muted" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Fleet</h3>
        <div className="rb-filter">
          <label className="rb-filter__label" htmlFor="rb-fleet-filter">Filter by category</label>
          <select
            id="rb-fleet-filter"
            className="rb-filter__select"
            value={filter}
            onChange={(e) => { setFilter(e.target.value as Filter); setOpenId(null); }}
          >
            {FILTERS.map((f) => (
              <option key={f.id} value={f.id}>{f.label}</option>
            ))}
          </select>
          <div className="rb-chips" role="group" aria-label="Filter by category">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className="rb-chip" aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); setOpenId(null); }}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="rb-strip" role="region" aria-label="Motorcycle list, scroll sideways" tabIndex={0}>
          {list.map((b) => {
            const open = openId === b.id;
            const soon = b.status === "coming-soon";
            return (
              <article key={b.id} className={`rb-card ${soon ? "rb-card--soon" : ""}`}>
                <div className="rb-card__media">
                  <Photo src={b.img} alt={b.alt} sizes="(min-width:1024px) 340px, 82vw" />
                  {soon ? (
                    <div className="rb-soon">
                      <b><i aria-hidden="true" />Coming soon</b>
                      <span>These motorcycles are not yet part of our active fleet and are currently unavailable for booking. Stay tuned for upcoming additions to our lineup!</span>
                    </div>
                  ) : b.rate ? (
                    <p className="rb-rate">{peso(b.rate)} <small>/ day</small></p>
                  ) : null}
                </div>
                <div className="rb-card__body">
                  <p className="rb-card__cat">{CATEGORY_LABEL[b.category]}</p>
                  <h3 className="rb-h3">{b.name}</h3>
                  {b.cc > 0 ? (
                    <dl className="rb-specs">
                      <div><dt>Engine</dt><dd>{b.cc} cc</dd></div>
                      <div><dt>Gearbox</dt><dd>{b.transmission}</dd></div>
                      <div><dt>Fuel</dt><dd>{b.fuel}</dd></div>
                    </dl>
                  ) : null}
                  <p className="rb-card__desc">{b.desc}</p>
                  {b.details.length > 0 ? (
                    <div className={`rb-more ${open ? "rb-more--open" : ""}`} id={`rb-more-${b.id}`}>
                      <div>
                        <ul>
                          {b.details.map((d) => (<li key={d}><Icon name="check" size={18} />{d}</li>))}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                  <div className="rb-card__actions">
                    {soon ? <span className="rb-soon-tag">Rate on arrival</span> : null}
                    {b.details.length > 0 ? (
                      <Button variant="secondary" expanded={open} controls={`rb-more-${b.id}`} onClick={() => setOpenId(open ? null : b.id)}>
                        {open ? "Hide Details" : "View Details"}
                      </Button>
                    ) : null}
                    <Button href="#contact">Ask About This Unit</Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="rb-small rb-muted rb-note">Photos are for illustration. Model and color on pickup day may differ slightly.</p>
      </div>
    </section>
  );
}

function Rates() {
  return (
    <section id="rates" className="rb-sec" aria-labelledby="rb-rates-title">
      <div className="rb-wrap">
        <SectionHeader num="02" label="Rates" title="What you pay, line by line."
          intro="Rates are in Philippine pesos. The illustration card was applicable for locals and tourists." />
        <div className="rb-grid rb-rates">
          <Reveal className="rb-receipt">
            <div className="rb-receipt__head">
              <div>
                <b id="rb-rates-title">M&amp;D South MotoRental</b>
                <span className="rb-small rb-muted">Las Piñas City</span>
              </div>
              <Icon name="license" size={32} />
            </div>
            <h3 className="rb-h3">Rates</h3>
            <table className="rb-quickrates">
              <thead>
                <tr><th scope="col">Motorcycle</th><th scope="col">12 hours</th><th scope="col">24 hours</th></tr>
              </thead>
              <tbody>
                {QUICK_RATES.map((q) => (
                  <tr key={q.label}><th scope="row">{q.label}</th><td>{peso(q.h12)}</td><td>{peso(q.h24)}</td></tr>
                ))}
              </tbody>
            </table>
            {RATES.map((r) => (
              <div key={r.label} className="rb-receipt__row">
                <h3 className="rb-h3">{r.label} <span>Daily {peso(r.daily)} per day</span></h3>
                <p className="rb-receipt__dep">{r.discount}</p>
                <p className="rb-receipt__dep"><b>Security deposit</b></p>
                <dl className="rb-prices">
                  {r.deposits.map((d) => (
                    <div key={d.period}><dt>{d.period}</dt><dd>{peso(d.amount)}<small>{d.note}</small></dd></div>
                  ))}
                </dl>
              </div>
            ))}
            <div className="rb-receipt__foot">
              <p className="rb-small rb-muted">Fuel is not included. Weekly rates cover 7 days for the price of 6. Monthly rates cover 30 days.</p>
              <div className="rb-barcode" aria-hidden="true" />
            </div>
          </Reveal>
          <div className="rb-rates__side">
            <Reveal className="rb-incl" delay={1}>
              <h3 className="rb-h3 rb-incl__head">Inclusions</h3>
              <p className="rb-incl__sub">All inclusions must be returned in good condition after the rental period. Missing, lost, or damaged items will be subject to corresponding replacement or designated charges.</p>
              <ul>{INCLUSIONS.map((i) => (<li key={i}><Icon name="check" size={20} />{i}</li>))}</ul>
              <Image className="rb-incl__img" src={IMAGES.inclusion} width={1584} height={672}
                alt="What comes with every rental: helmets, motorcycle key, OR/CR copy, phone holder, disposable raincoats and a phone plastic cover"
                sizes="(min-width:1024px) 380px, 100vw" loading="lazy" />
            </Reveal>
            <Reveal className="rb-addons" delay={2}>
              <h3 className="rb-h3">Optional add-ons</h3>
              <ul>{ADDONS.map((a) => (<li key={a.name}><span>{a.name}</span><b>{a.price}</b></li>))}</ul>
              <p className="rb-small rb-muted">One-time payment only.</p>
            </Reveal>
          </div>
          <Reveal className="rb-policy" delay={1}>
            <h3 className="rb-h3">Rental policies</h3>
            <dl>{POLICIES.map((p) => (<div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>))}</dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Requirements() {
  return (
    <section id="requirements" className="rb-sec rb-paper" aria-labelledby="rb-req-title">
      <div className="rb-wrap">
        <SectionHeader num="03" label="Requirements" title="Bring these and you are set."
          intro="Our rental requirements ensure a safe, smooth, and hassle-free booking experience. All renters are expected to comply with our rental policies and verification process before vehicle release. Submit all required details through our official Facebook Business Page Messenger; your submission will be reviewed within 15 minutes, after which a booking confirmation will be sent." />
        <Reveal>
          <div className="rb-ticket">
            <div className="rb-ticket__stub">
              <Icon name="license" size={36} />
              <p id="rb-req-title" className="rb-display">Renter checklist</p>
              <p className="rb-small">Admit one rider. Valid for any M&amp;D South rental.</p>
            </div>
            <ol className="rb-ticket__list">
              {REQUIREMENTS.map((r, i) => (
                <li key={r.title} className="rb-req">
                  <span className="rb-req__n ms-2">{i + 1}</span>
                  <div><h3 className="rb-h3">{r.title}</h3><p>{r.text}</p></div>
                </li>
              ))}
                        </ol>
          </div>
        </Reveal>
        <Reveal className="rb-ref" delay={1}>
          <div className="rb-ref__col">
                <div className="rb-ref__head">
                  <span className="rb-ref__icon"><Icon name="license" size={20} /></span>
                  <h3 className="rb-h3">Acceptable IDs</h3>
                  <span className="rb-ref__count">{ACCEPTABLE_IDS.length} accepted</span>
                </div>
                <p className="rb-ref__desc">Any one of these government-issued IDs is accepted as your valid ID. The original physical card is required, it must still be valid and not expired, and the name must match the one on your driver’s license.</p>
                <ul className="rb-ref__list rb-ref__list--ids">
                  {ACCEPTABLE_IDS.map((id) => (<li key={id}><Icon name="check" size={20} />{id}</li>))}
                </ul>
                <p className="rb-ref__note">You must surrender <b>one (1) valid ID</b> for the duration of the rental period.</p>
              </div>
              <div className="rb-ref__col">
                <div className="rb-ref__head">
                  <span className="rb-ref__icon"><Icon name="pin" size={20} /></span>
                  <h3 className="rb-h3">For foreign nationals</h3>
                  <span className="rb-ref__count">{FOREIGN_REQUIREMENTS.length} required</span>
                </div>
                <ul className="rb-ref__list rb-ref__list--detail">
                  {FOREIGN_REQUIREMENTS.map((r) => (
                    <li key={r.title}><Icon name="check" size={18} /><div><b>{r.title}</b><p>{r.text}</p></div></li>
                  ))}
                </ul>
                <p className="rb-ref__note">Please provide <b>all four (4) requirements</b> for the duration of the rental.</p>
              </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="rb-sec" aria-labelledby="rb-why-title">
      <div className="rb-wrap">
        <div className="rb-grid rb-why">
          <Reveal className="rb-why__hero">
            <Photo src={IMAGES.why} alt="A rental motorcycle with its helmet, parked and ready to ride" sizes="(min-width:1024px) 40vw, 100vw" />
            <p className="rb-eyebrow" style={{ color: "#fff" }}><span className="rb-eyebrow__n" style={{ background: "#0C0707" }}>04</span>Why choose us</p>
            <h2 id="rb-why-title" className="rb-display">A fair rate and a Motorcycle that starts.</h2>
            <p>We keep the fleet small enough to look after properly.</p>
          </Reveal>
          <div className="rb-why__list">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i}>
                <div className="rb-why__item">
                  <Icon name={w.icon} size={28} />
                  <h3 className="rb-h3">{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useScrollProgress(ref);
  return (
    <section id="how" className="rb-sec rb-paper" aria-labelledby="rb-how-title">
      <div className="rb-wrap">
        <SectionHeader num="05" label="How to Rent" title="From inquiry to keys in four steps."
          intro="No online payment and no account. You talk to the shop, we confirm, you ride." />
        <h3 id="rb-how-title" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Steps</h3>
        <div className="rb-steps" ref={ref} style={{ "--p": p } as CSSProperties}>
          <div className="rb-track" aria-hidden="true"><i /></div>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.title} className={`rb-step ${p > (i / STEPS.length) * 0.9 + 0.02 ? "rb-step--on" : ""}`}>
                <span className="rb-step__node"><Icon name={s.icon} size={24} /></span>
                <span className="rb-step__n">Step {i + 1}</span>
                <h3 className="rb-h3">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="rb-sec rb-dark" aria-labelledby="rb-about-title">
      <div className="rb-wrap">
        <div className="rb-grid rb-about">
          <Reveal className="rb-about__img">
            <Photo src={IMAGES.about} className="rb-photo--plain" ratio="3/4"
              alt="M&D South Motor Rental poster: a mint Fazzio, a black maxi-scooter and a white PCX 160"
              sizes="(min-width:1024px) 40vw, 100vw" />
          </Reveal>
          <Reveal className="rb-about__txt" delay={1}>
            <div className="rb-sh" style={{ marginBottom: 0 }}>
              <p className="rb-eyebrow"><span className="rb-eyebrow__n">06</span>About Us</p>
              <h2 id="rb-about-title" className="rb-h2">Your next adventure starts with us.</h2>
            </div>
            <p style={{ marginTop: "var(--rb-s4)" }}>Welcome to M&amp;D South Motorental, your trusted partner for convenient and affordable motorcycle rental across Southern Metro Manila and beyond!</p>
            <p>A simple goal to make every ride more accessible, convenient, and memorable that gives you the freedom to move at your own pace.</p>
            <p>As a growing motorcycle rental business, we believe that every customer deserves a smooth and hassle-free rental experience. We are committed to providing well-maintained motorcycles, transparent rental rates, and friendly customer service to make every journey worthwhile.</p>
            <p>At M&amp;D South Motorental, you&rsquo;re not just renting a motorcycle &mdash; you&rsquo;re becoming part of a journey built on trust, passion, and a love for the open road.</p>
            <div className="rb-mission">
              <b>M&amp;D South Motorental</b>
              <p>Ride your way, explore more!</p>
            </div>
          </Reveal>
        </div>
        <div className="rb-stats">
          {STATS.map((s) => (<Counter key={s.id} stat={s} />))}
        </div>
      </div>
    </section>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="rb-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n > rating ? "rb-off" : ""}><Icon name="star" size={18} /></span>
      ))}
    </span>
  );
}

function Testimonials() {
  return (
    <section id="reviews" className="rb-sec rb-paper" aria-labelledby="rb-rev-title">
      <div className="rb-wrap">
        <SectionHeader num="07" label="Renter reviews" title="What riders say after the return."
          intro="Pulled from messages and Facebook reviews from the last year." />
        <h3 id="rb-rev-title" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Reviews</h3>
        <div className="rb-grid rb-reviews">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i} className={`rb-review rb-review--${t.span}`}>
              <Stars rating={t.rating} />
              <blockquote>{t.quote}</blockquote>
              <footer><b>{t.name}</b><span>{t.bike}, {t.length}</span></footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="rb-sec" aria-labelledby="rb-faq-title">
      <div className="rb-wrap">
        <div className="rb-grid rb-faq">
          <div className="rb-faq__side">
            <SectionHeader num="08" label="FAQ" title="Questions renters ask first." intro="Not here? Send an inquiry and we will reply the same day." />
            <h3 id="rb-faq-title" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Questions</h3>
            <Button href="#contact" variant="secondary">Send an Inquiry</Button>
          </div>
          <div className="rb-faq__list">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="rb-acc">
                  <h3>
                    <button type="button" className="rb-acc__btn" aria-expanded={isOpen} aria-controls={`rb-faq-p-${i}`} id={`rb-faq-b-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                      {f.q}<Icon name="plus" size={22} />
                    </button>
                  </h3>
                  <div id={`rb-faq-p-${i}`} role="region" aria-labelledby={`rb-faq-b-${i}`} className={`rb-acc__panel ${isOpen ? "rb-acc__panel--open" : ""}`}>
                    <div><p>{f.a}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [fields, setFields] = useState<InquiryFields>({
    name: "", email: "", phone: "", bike: "", period: "", destination: "", address: "", message: "",
  });
  const [pickupDate, setPickupDate] = useState<string>("");
  const [pickupTime, setPickupTime] = useState<string>("");
  const [pickOpen, setPickOpen] = useState<boolean>(false);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [dropPin, setDropPin] = useState<DeliveryPoint | null>(null);
  const [geocoding, setGeocoding] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [note, setNote] = useState<string>("");
  const [sentHeight, setSentHeight] = useState<number | null>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const delivery = fulfillment === "delivery";
  const bikeLabel = MOTORCYCLES.find((m) => m.id === fields.bike)?.name ?? "Not sure yet";

  const clearErr = (key: string): void => {
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const setField =
    (key: keyof InquiryFields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>): void => {
      const value = event.target.value;
      setFields((prev) => ({ ...prev, [key]: value }));
      clearErr(key);
      if (status === "error" || status === "sent") {
        setStatus("idle");
        setNote("");
      }
    };

  useLayoutEffect(() => {
    if (!pickOpen) return;
    const input = dateRef.current as (HTMLInputElement & { showPicker?: () => void }) | null;
    if (!input) return;
    input.min = todayISO();
    // Focus first so the native picker anchors to the input instead of the top-left corner.
    try { input.focus(); } catch { /* ignore */ }
    try {
      input.showPicker?.();
    } catch {
      input.focus();
    }
  }, [pickOpen]);

  const reverseGeocode = async (lat: number, lng: number): Promise<void> => {
    setGeocoding(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&lat=${lat.toFixed(6)}&lon=${lng.toFixed(6)}`,
        { headers: { Accept: "application/json" } }
      );
      if (!res.ok) throw new Error(`Reverse geocode failed: ${res.status}`);
      const data = (await res.json()) as { display_name?: string };
      const label = (data.display_name ?? "").split(",").slice(0, 5).join(",").trim();
      setFields((prev) => ({ ...prev, address: label || `${lat.toFixed(5)}, ${lng.toFixed(5)}` }));
      clearErr("address");
    } catch {
      setFields((prev) => ({ ...prev, address: `${lat.toFixed(5)}, ${lng.toFixed(5)}` }));
    } finally {
      setGeocoding(false);
    }
  };

  const onPick = (point: DeliveryPoint): void => {
    setDropPin(point);
    void reverseGeocode(point.lat, point.lng);
  };

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (fields.name.trim().length < 2) next.name = "Enter your full name.";
    if (!EMAIL_RE.test(fields.email.trim())) next.email = "Enter a valid email, like juan@example.com.";
    if (fields.phone.replace(/\D/g, "").length < 10) next.phone = "Enter a mobile number with at least 10 digits.";
    if (!fields.bike) next.bike = "Choose a motorcycle, or pick Not sure yet.";
    if (!pickupDate) next.pickupDate = "Pick a pickup date.";
    else if (pickupDate < todayISO()) next.pickupDate = "The pickup date cannot be in the past.";
    if (!pickupTime) next.pickupTime = "Pick a pickup time.";
    if (delivery && fields.address.trim().length < 8) next.address = "Add the delivery address, or tap the map to drop a pin.";
    return next;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) return;

    const next = validate();
    setErrors(next);
    const keys = Object.keys(next);
    if (keys.length > 0) {
      setStatus("error");
      setNote("Please fix the highlighted fields before sending.");
      if (next.pickupDate || next.pickupTime) setPickOpen(true);
      const target = document.getElementById(FIELD_IDS[keys[0]]);
      if (target) {
        target.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
        target.focus({ preventScroll: true });
      }
      return;
    }

    if (!CONFIGURED) {
      setStatus("error");
      setNote(`The form isn't configured — add NEXT_PUBLIC_PUBLIC_ID, NEXT_PUBLIC_SERVICE_ID and NEXT_PUBLIC_TEMPLATE_ID. Meanwhile, email me at ${CONTACT.email}.`);
      return;
    }

    setStatus("sending");
    setNote("");

    const inquiryParams = new URLSearchParams();
    inquiryParams.set("name", fields.name.trim());
    inquiryParams.set("email", fields.email.trim());
    inquiryParams.set("phone", fields.phone.trim());
    inquiryParams.set("bike", bikeLabel);
    if (pickupDate) inquiryParams.set("pickupDate", pickupDate);
    if (pickupTime) inquiryParams.set("pickupTime", pickupTime);
    inquiryParams.set("period", fields.period.trim());
    inquiryParams.set("handover", delivery ? "Delivery" : "Self pickup at the shop");
    if (delivery) {
      inquiryParams.set("address", fields.address.trim());
      if (dropPin) {
        inquiryParams.set("lat", dropPin.lat.toFixed(6));
        inquiryParams.set("lng", dropPin.lng.toFixed(6));
      }
    }
    inquiryParams.set("destination", fields.destination.trim());
    inquiryParams.set("message", fields.message.trim());
    const viewLink = `https://preview-motor-rental.vercel.app/guest/m&dSouthInquiry?${inquiryParams.toString()}`;

    const pinned = dropPin ? `${dropPin.lat.toFixed(5)}, ${dropPin.lng.toFixed(5)}` : "";

    /* Grouped so the notification reads as bold-labelled bullets instead of a table. */
    const sections: { title: string; items?: [string, string][]; note?: string }[] = [
      {
        title: "Customer Information",
        items: [
          ["Name", fields.name.trim()],
          ["Email", fields.email.trim()],
          ["Phone", fields.phone.trim()],
        ],
      },
      {
        title: "Rental Details",
        items: [
          ["Motorcycle", bikeLabel],
          ["Pickup Date", pickupDate ? fmtDate(pickupDate) : "-"],
          ["Pickup Time", pickupTime ? fmtTime(pickupTime) : "-"],
          ["Rental Period", fields.period.trim() || "-"],
          ["Destination", fields.destination.trim() || "-"],
        ],
      },
      {
        title: "Pickup & Delivery Information",
        items: delivery
          ? [
              ["Handover Method", "Delivery"],
              ["Delivery Address", fields.address.trim() || "-"],
              ...(pinned ? [["Pinned Location", pinned] as [string, string]] : []),
            ]
          : [["Handover Method", "Self pickup at the shop"]],
      },
      { title: "Additional Message", note: fields.message.trim() || "-" },
    ];

    const sectionHtml = sections
      .map((s) => {
        const heading = `<h2 style="margin:22px 0 8px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#8F0205;">${escapeHtml(s.title)}</h2>`;
        const list = s.items?.length
          ? `<ul style="margin:0;padding:0 0 0 18px;font-size:14px;line-height:1.6;">${s.items
              .map(([label, value]) => `<li style="margin:0 0 6px;"><b>${escapeHtml(label)}:</b> ${escapeHtml(value).replace(/\n/g, "<br/>")}</li>`)
              .join("")}</ul>`
          : "";
        const note = s.note
          ? `<p style="margin:0;padding:10px 12px;border-left:3px solid #C40306;background:#F7F2F1;font-size:14px;line-height:1.6;">${escapeHtml(s.note).replace(/\n/g, "<br/>")}</p>`
          : "";
        return heading + list + note;
      })
      .join("\n");
    const htmlMessage = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#F7F2F1;font-family:Arial,Helvetica,sans-serif;color:#1B1212;">
<div style="max-width:620px;margin:0 auto;padding:24px;">
  <div style="background:#C40306;color:#fff;padding:16px 20px;">
    <p style="margin:0;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.85;">New Motorcycle Rental Inquiry</p>
  </div>
  <div style="background:#fff;padding:20px;border:1px solid #E2D3D2;">
    <p style="margin:0;font-size:14px;">A customer has submitted a motorcycle rental inquiry through your website. Below are the customer's contact information, preferred motorcycle, rental schedule, and delivery details. Please review the information and contact the customer for further coordination.</p>
    ${sectionHtml}
    <p style="margin:20px 0 0;"><a href="${viewLink}" style="display:inline-block;background:#C40306;color:#fff;padding:10px 16px;text-decoration:none;font-weight:700;">View Inquiry</a></p>
    <p style="margin:10px 0 0;font-size:12px;color:#5C4B4B;word-break:break-all;">Or open: <a href="${viewLink}" style="color:#C40306;">${escapeHtml(viewLink)}</a></p>
    <p style="margin:16px 0 0;padding-top:12px;border-top:1px solid #E2D3D2;font-size:12px;color:#5C4B4B;">This is an automated notification from your motorcycle rental website. Please review the inquiry and contact the customer regarding availability and booking confirmation.</p>
  </div>
</div>
</body></html>`;

    // Plain-text fallback so the default EmailJS template ({{message}}) never shows raw HTML tags.
    const message =
      [
        "NEW MOTORCYCLE RENTAL INQUIRY",
        "",
        "A customer has submitted a motorcycle rental inquiry through your website. Below are the customer's contact information, preferred motorcycle, rental schedule, and delivery details. Please review the information and contact the customer for further coordination.",
        "",
        ...sections.flatMap((s) => [
          s.title.toUpperCase(),
          ...(s.items ?? []).map(([label, value]) => `• ${label}: ${value}`),
          ...(s.note ? [s.note] : []),
          "",
        ]),
        `View Inquiry: ${viewLink}`,
        "",
        "This is an automated notification from your motorcycle rental website. Please review the inquiry and contact the customer regarding availability and booking confirmation.",
      ].join("\n");

    try {
      await emailjs.send(
        SERVICE_ID!,
        TEMPLATE_ID!,
        {
          from_name: fields.name.trim(),
          name: fields.name.trim(),
          email: fields.email.trim(),
          reply_to: fields.email.trim(),
          to_email: INQUIRY_EMAIL,
          to_name: "M&D South MotoRental",
          subject: `New Motorcycle Rental Inquiry – ${bikeLabel}`,
          message,
          html_message: htmlMessage,
          view_link: viewLink,
        },
        { publicKey: PUBLIC_KEY! }
      );
      // Freeze the form's height so the card does not collapse when the fields unmount.
      if (formRef.current) setSentHeight(formRef.current.offsetHeight);
      setStatus("sent");
      setNote("Thanks — your message is on its way.");
      form.reset();
      setFields({ name: "", email: "", phone: "", bike: "", period: "", destination: "", address: "", message: "" });
      setPickupDate("");
      setPickupTime("");
      setDropPin(null);
      setErrors({});
    } catch (error) {
      const detail =
        typeof error === "object" && error !== null && "text" in error
          ? String((error as { text?: unknown }).text ?? "")
          : "";
      console.error("EmailJS send failed:", error);
      setStatus("error");
      setNote(
        detail
          ? `Couldn't send (${detail}). Please email me at ${CONTACT.email}.`
          : `Something went wrong. Please email me at ${CONTACT.email}.`
      );
    }
  };

  const pickLabel =
    pickupDate && pickupTime
      ? `${fmtDate(pickupDate)} Â· ${fmtTime(pickupTime)}`
      : pickupDate
        ? `${fmtDate(pickupDate)} Â· choose a time`
        : pickupTime
          ? `Choose a date Â· ${fmtTime(pickupTime)}`
          : "Select pickup date and time";

  const disabled = status === "sending";

  return (
    <section id="contact" className="rb-sec rb-dark" aria-labelledby="rb-contact-title">
      <div className="rb-wrap">
        <div className="rb-grid rb-contact">
          <Reveal className="rb-contact__info">
            <div className="rb-sh">
              <p className="rb-eyebrow"><span className="rb-eyebrow__n">09</span>Contact and pickup</p>
              <h2 id="rb-contact-title" className="rb-h2">Tell us the Motorcycle and the dates.</h2>
              <p>We reply with the rate, deposit and a pickup time. Nothing is charged online.</p>
            </div>
            <ul className="rb-info">
              <li><Icon name="pin" /><div><b>Pickup and return</b>{CONTACT.address}</div></li>
              <li><Icon name="phone" /><div><b>Call or text</b><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></div></li>
              <li><Icon name="mail" /><div><b>Email</b><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></li>
              <li><Icon name="clock" /><div><b>Opening hours</b>{CONTACT.hours.map((h) => (<span key={h.day} style={{ display: "block" }}>{h.day}: {h.time}</span>))}</div></li>
            </ul>
            <div className="rb-map">
              <ContactMap />
            </div>
          </Reveal>
          <Reveal className="rb-form" delay={1}>
            {status === "sent" ? (
              <div
                className="rb-sent"
                role="status"
                aria-live="polite"
                style={sentHeight ? { minHeight: sentHeight } : undefined}
              >
                <span className="rb-sent__icon"><Icon name="check" size={30} /></span>
                <h3 className="rb-h3">Thank you — your inquiry was sent</h3>
                <p>Your details reached {CONTACT.email}. We reply with the rate, deposit and a pickup time. Nothing was charged online.</p>
                <button type="button" className="rb-btn rb-btn--primary" onClick={() => { setStatus("idle"); setNote(""); }}>
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="rb-form-title" aria-busy={disabled}>
                {disabled ? (
                  <div className="rb-form__busy" role="status" aria-live="polite">
                    <span className="rb-spinner" aria-hidden="true" />
                    <p>Sending your inquiry…</p>
                  </div>
                ) : null}
                <h3 id="rb-form-title" className="rb-h3">Inquiry form</h3>
                <div className="rb-fields">
                  <div className={`rb-field ${errors.name ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-name">Full name</label>
                    <input id="rb-f-name" name="name" type="text" autoComplete="name" placeholder="Juan Dela Cruz" value={fields.name} onChange={setField("name")} disabled={disabled} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "rb-e-name" : undefined} />
                    {errors.name ? <p className="rb-err" id="rb-e-name">{errors.name}</p> : null}
                  </div>
                  <div className={`rb-field ${errors.email ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-email">Email</label>
                    <input id="rb-f-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" value={fields.email} onChange={setField("email")} disabled={disabled} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "rb-e-email" : undefined} />
                    {errors.email ? <p className="rb-err" id="rb-e-email">{errors.email}</p> : null}
                  </div>
                  <div className={`rb-field ${errors.phone ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-phone">Phone number</label>
                    <input id="rb-f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="09XX XXX XXXX" value={fields.phone} onChange={setField("phone")} disabled={disabled} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "rb-e-phone" : undefined} />
                    {errors.phone ? <p className="rb-err" id="rb-e-phone">{errors.phone}</p> : null}
                  </div>
                  <div className={`rb-field ${errors.bike ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-bike">Preferred Motorcycle</label>
                    <select id="rb-f-bike" name="bike" value={fields.bike} onChange={setField("bike")} disabled={disabled} required aria-invalid={Boolean(errors.bike)} aria-describedby={errors.bike ? "rb-e-bike" : undefined}>
                      <option value="" disabled>Choose a Motorcycle</option>
                      {MOTORCYCLES.filter((m) => m.status !== "coming-soon").map((m) => (<option key={m.id} value={m.id}>{m.name}</option>))}
                      <option value="unsure">Not sure yet</option>
                    </select>
                    {errors.bike ? <p className="rb-err" id="rb-e-bike">{errors.bike}</p> : null}
                  </div>
                  <div className={`rb-field rb-field--full ${errors.pickupDate || errors.pickupTime ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-pick">Pickup date &amp; time</label>
                    <button type="button" id="rb-f-pick" className={`rb-pick ${pickupDate || pickupTime ? "rb-pick--set" : ""}`}
                      aria-expanded={pickOpen} aria-controls="rb-pick-panel" onClick={() => setPickOpen((v) => !v)} disabled={disabled}>
                      <span>{pickLabel}</span>
                      <Icon name="calendar" size={20} />
                    </button>
                    {pickOpen ? (
                      <div className="rb-pick__panel" id="rb-pick-panel">
                        <div>
                          <label htmlFor="rb-f-date">Pickup date</label>
                          <input id="rb-f-date" ref={dateRef} type="date" value={pickupDate}
                            onChange={(e) => { setPickupDate(e.target.value); clearErr("pickupDate"); }} disabled={disabled} />
                        </div>
                        <div>
                          <label htmlFor="rb-f-time">Pickup time</label>
                          <input id="rb-f-time" type="time" value={pickupTime}
                            onChange={(e) => { setPickupTime(e.target.value); clearErr("pickupTime"); }} disabled={disabled} />
                        </div>
                      </div>
                    ) : null}
                    {errors.pickupDate ? <p className="rb-err">{errors.pickupDate}</p> : null}
                    {errors.pickupTime ? <p className="rb-err">{errors.pickupTime}</p> : null}
                  </div>
                  <div className="rb-field">
                    <label htmlFor="rb-f-period">Rental period</label>
                    <select id="rb-f-period" name="period" value={fields.period} onChange={setField("period")} disabled={disabled}>
                      <option value="">Select a rental period</option>
                      {RENTAL_PERIODS.map((p) => (<option key={p} value={p}>{p}</option>))}
                    </select>
                  </div>
                  <div className="rb-field">
                    <label htmlFor="rb-f-fulfil">Pickup or delivery</label>
                    <select id="rb-f-fulfil" name="handover" value={fulfillment}
                      onChange={(e) => setFulfillment(e.target.value === "delivery" ? "delivery" : "pickup")} disabled={disabled}>
                      <option value="pickup">Pickup</option>
                      <option value="delivery">Delivery</option>
                    </select>
                  </div>
                  {delivery ? (
                    <>
                      <div className="rb-field rb-field--full">
                        <div className="rb-map rb-map--form">
                          <DeliveryMap point={dropPin} onPick={onPick} />
                        </div>
                        <p className="rb-hint">
                          {geocoding
                            ? "Looking up the pinned address…"
                            : dropPin
                              ? "Pin set. Tap the map again to move it, then edit the address below if needed."
                              : "Tap anywhere on the map to drop the delivery pin."}
                        </p>
                      </div>
                      <div className={`rb-field rb-field--full ${errors.address ? "rb-field--err" : ""}`}>
                        <label htmlFor="rb-f-addr">Delivery address</label>
                        <input id="rb-f-addr" name="address" type="text" placeholder="House or unit, street, barangay, city" value={fields.address} onChange={setField("address")} disabled={disabled}
                          aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "rb-e-addr" : "rb-h-addr"} />
                        {errors.address
                          ? <p className="rb-err" id="rb-e-addr">{errors.address}</p>
                          : <p className="rb-hint" id="rb-h-addr">Editable. Tap the map above to drop a pin and fill this in for you.</p>}
                      </div>
                    </>
                  ) : null}
                  <div className="rb-field rb-field--full">
                    <label htmlFor="rb-f-destination">Destination</label>
                    <input id="rb-f-destination" name="destination" type="text" placeholder="e.g. Ternate, Cavite" value={fields.destination} onChange={setField("destination")} disabled={disabled} />
                  </div>
                  <div className="rb-field rb-field--full">
                    <label htmlFor="rb-f-msg">Message or question <span className="rb-optional">(optional)</span></label>
                    <textarea id="rb-f-msg" name="message" placeholder="Number of riders, license type, anything you want to ask" value={fields.message} onChange={setField("message")} disabled={disabled} rows={4} />
                  </div>
                  <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                </div>
                {Object.keys(errors).length > 0 ? (
                  <p className="rb-form__alert" role="alert">Please fix the highlighted fields before sending.</p>
                ) : null}
                <p role="status" aria-live="polite" className="rb-hint">
                  {status === "error" && note ? `âœ• ${note}` : (status === "sending" ? "Sending…" : note)}
                </p>
                <button type="submit" className="rb-btn rb-btn--primary" disabled={disabled}>
                  {status === "sending" ? "Sending…" : "Send Inquiry"}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="rb-footer">
      <div className="rb-wrap">
        <div className="rb-footer__grid">
          <div>
            <Logo width={200} />
            <p>Motorcycle rentals in Las Piñas City. Scooters, underbones and big Motorcycles by the day, week or month.</p>
            <div className="rb-socials">
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
              <a href="#contact" aria-label="Instagram"><Icon name="instagram" /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>{NAV.map((n) => (<li key={n.href}><a href={n.href}>{n.label}</a></li>))}</ul>
          </nav>
          <div>
            <h3>Visit or call</h3>
            <ul>
              <li><a href="#contact">{CONTACT.address}</a></li>
              <li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href="#contact">Mon–Fri 7 AM–10 PM Â· Sat–Sun 5 AM–11:59 PM</a></li>
            </ul>
          </div>
        </div>
        <p className="rb-copy">Â© 2026 M&amp;D South MotoRental. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* =====================================================================
   9. PAGE
   ===================================================================== */
export default function Page() {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Enables the reveal-hidden state only after JS has loaded, so content never stays invisible.
    const el = rootRef.current;
    if (!el) return;
    el.classList.add("rb-js");
    return () => el.classList.remove("rb-js");
  }, []);

  return (
    <div ref={rootRef} className={`rb-root ${displayFont.variable} ${bodyFont.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a className="rb-skip" href="#fleet">Skip to motorcycles</a>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <Requirements />
        <WhyUs />
        <HowItWorks />
        <About />
        <Testimonials />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

