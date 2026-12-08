"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { divIcon } from "leaflet";
import { MapContainer, Marker, Polyline, Popup, TileLayer, ZoomControl, useMap } from "react-leaflet";

const BUSINESS: [number, number] = [14.47709814876531, 120.97684602701192];

/* Same teardrop pin with the M&D South monogram used on the contact map. */
const businessIcon = divIcon({
  className: "rb-pin",
  html:
    '<svg width="48" height="60" viewBox="0 0 48 60" aria-hidden="true" focusable="false">' +
    '<path d="M24 58S44 37 44 22A20 20 0 1 0 4 22C4 37 24 58 24 58Z" fill="#C40306" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="24" cy="22" r="14" fill="#fff"/>' +
    '<text x="24" y="23" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="9" font-weight="900" fill="#C40306">M&amp;D</text>' +
    '<text x="24" y="31" text-anchor="middle" font-family="Arial, sans-serif" font-size="5" font-weight="700" letter-spacing=".8" fill="#C40306">SOUTH</text>' +
    "</svg>",
  iconSize: [48, 60],
  iconAnchor: [24, 59],
  popupAnchor: [0, -52],
});

const deliveryIcon = divIcon({
  className: "rb-pin",
  html:
    '<svg width="36" height="46" viewBox="0 0 36 46" aria-hidden="true" focusable="false">' +
    '<path d="M18 44S33 27 33 16A15 15 0 1 0 3 16C3 27 18 44 18 44Z" fill="#C40306" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="18" cy="16" r="5" fill="#fff"/>' +
    "</svg>",
  iconSize: [36, 46],
  iconAnchor: [18, 45],
  popupAnchor: [0, -40],
});

function FitBounds({ points }: { points: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length < 2) return;
    const lats = points.map((p) => p[0]);
    const lngs = points.map((p) => p[1]);
    const bounds: [[number, number], [number, number]] = [
      [Math.min(...lats), Math.min(...lngs)],
      [Math.max(...lats), Math.max(...lngs)],
    ];
    map.fitBounds(bounds, { padding: [24, 24] });
  }, [map, points]);
  return null;
}

export default function InquiryMap({
  deliveryLat,
  deliveryLng,
  onDistance,
}: {
  deliveryLat: number;
  deliveryLng: number;
  onDistance?: (km: number) => void;
}) {
  const [route, setRoute] = useState<[number, number][]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetchRoute = async () => {
      setLoading(true);
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${BUSINESS[1]},${BUSINESS[0]};${deliveryLng},${deliveryLat}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`OSRM ${res.status}`);
        const data = await res.json();
        const r = data?.routes?.[0];
        if (r?.geometry?.coordinates) {
          const coords: [number, number][] = r.geometry.coordinates.map(
            (c: [number, number]) => [c[1], c[0]] as [number, number]
          );
          if (!cancelled) {
            setRoute(coords);
            if (typeof r.distance === "number") onDistance?.(r.distance / 1000);
          }
          return;
        }
        throw new Error("No route");
      } catch {
        if (!cancelled) {
          setRoute([BUSINESS, [deliveryLat, deliveryLng]]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchRoute();
    return () => { cancelled = true; };
  }, [deliveryLat, deliveryLng, onDistance]);

  const positions = route.length ? route : [BUSINESS, [deliveryLat, deliveryLng] as [number, number]];
  const fitPoints = route.length ? route : [BUSINESS, [deliveryLat, deliveryLng] as [number, number]];

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div className="rb-map" style={{ position: "relative", width: "100%" }}>
        <MapContainer
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          center={BUSINESS}
          zoom={12}
          scrollWheelZoom
          zoomControl={false}
          aria-label="Road route from business to delivery location"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <ZoomControl position="bottomright" />
          <FitBounds points={fitPoints} />
          <Polyline positions={positions} pathOptions={{ color: "#C40306", weight: 5, opacity: 0.9 }} />
          <Marker position={BUSINESS} icon={businessIcon}>
            <Popup>
              <b>M&D South MotoRental</b>
              <br />
              FXGG+RPP Visda Apartment, Las Piñas
            </Popup>
          </Marker>
          <Marker position={[deliveryLat, deliveryLng]} icon={deliveryIcon}>
            <Popup>
              <b>Delivery location</b>
              <br />
              {deliveryLat.toFixed(5)}, {deliveryLng.toFixed(5)}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      {loading ? <p className="rb-map__loading" style={{ position: "absolute", inset: 0 }}>Loading route…</p> : null}
    </div>
  );
}