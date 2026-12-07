"use client";

import { Suspense, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { CSS, displayFont, bodyFont } from "../../landingPages/m&dSouth/page";

const InquiryMap = dynamic(() => import("./InquiryMap"), {
  ssr: false,
  loading: () => <p className="rb-map__loading">Loading map…</p>,
});

const BUSINESS = { lat: 14.47709814876531, lng: 120.97684602701192, name: "M&D South MotoRental", address: "FXGG+RPP Visda Apartment, Las Piñas, Metro Manila" };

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

function Row({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-1.5 border-b border-[#E2D3D2] last:border-b-0">
      <dt className="w-32 shrink-0 text-xs font-bold uppercase tracking-wide text-[#8F0205] pt-0.5">{label}</dt>
      <dd className="flex-1 text-sm text-[#1B1212] whitespace-pre-wrap break-words">{value}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ background: "#fff", border: "1px solid #E2D3D2", padding: "14px 18px", clipPath: "polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)" }}>
      <h2 className="rb-h3" style={{ marginBottom: 6, color: "#C40306", fontSize: "1rem" }}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function InquiryView() {
  const params = useSearchParams();
  const [roadDistance, setRoadDistance] = useState<number | null>(null);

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

  const hasAny =
    name || email || phone || bike || pickupDate || pickupTime || period || handover || address || destination || message;

  const distance = hasPin ? haversineKm(BUSINESS.lat, BUSINESS.lng, lat, lng) : null;

  return (
    <div className={`rb-root ${displayFont.variable} ${bodyFont.variable}`} style={{ minHeight: "100vh", background: "#F7F2F1" }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main style={{ padding: "24px 20px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <header style={{ marginBottom: 16, textAlign: "center" }}>
            <p className="rb-eyebrow" style={{ justifyContent: "center" }}><span className="rb-eyebrow__n">M&D</span>M&D South MotoRental</p>
            <h1 className="rb-display" style={{ fontSize: "clamp(1.75rem,4vw,2.5rem)", color: "#1B1212" }}>Inquiry Details</h1>
            <p style={{ color: "#5C4B4B", fontSize: "0.875rem", marginTop: 4 }}>Submitted inquiry — read-only view</p>
          </header>

          {!hasAny ? (
            <div style={{ background: "#fff", border: "1px solid #E2D3D2", padding: 32, textAlign: "center", clipPath: "polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)" }}>
              <p style={{ fontSize: "1.125rem", fontWeight: 700, color: "#1B1212" }}>No inquiry data found</p>
              <p style={{ fontSize: "0.875rem", color: "#5C4B4B", marginTop: 4 }}>This link does not contain inquiry details. Please open a valid inquiry link.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="flex flex-col gap-4">
                <Section title="Customer">
                  <Row label="Name" value={name} />
                  <Row label="Email" value={email} />
                  <Row label="Phone" value={phone} />
                </Section>

                <Section title="Rental">
                  <Row label="Motorcycle" value={bike} />
                  <Row label="Pickup date" value={pickupDate ? fmtDate(pickupDate) : ""} />
                  <Row label="Pickup time" value={pickupTime ? fmtTime(pickupTime) : ""} />
                  <Row label="Rental period" value={period} />
                  <Row label="Handover" value={handover} />
                  <Row label="Destination" value={destination} />
                </Section>

                {message ? (
                  <Section title="Message">
                    <p className="text-sm text-[#1B1212] whitespace-pre-wrap break-words" style={{ padding: "4px 0" }}>{message}</p>
                  </Section>
                ) : null}
              </div>

              <div className="flex flex-col gap-4">
                <Section title="Delivery">
                  <Row label="Address" value={address} />
                  {roadDistance !== null ? <Row label="Route distance" value={`${roadDistance.toFixed(2)} km (by road)`} /> : distance !== null ? <Row label="Route distance" value={`${distance.toFixed(2)} km (straight line)`} /> : null}
                </Section>

                {hasPin ? (
                  <Section title="Route: Business (A) → Delivery (B)">
                    <InquiryMap deliveryLat={lat} deliveryLng={lng} onDistance={setRoadDistance} />
                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-[#5C4B4B]">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-3 w-3 rounded-full bg-[#1B1212]" />
                        <span>Point A — {BUSINESS.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-3 w-3 rounded-full bg-[#C40306]" />
                        <span>Point B — Delivery location</span>
                      </div>
                    </div>
                  </Section>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#F7F2F1] py-8 px-4"><p className="text-sm text-[#5C4B4B]">Loading…</p></main>}>
      <InquiryView />
    </Suspense>
  );
}