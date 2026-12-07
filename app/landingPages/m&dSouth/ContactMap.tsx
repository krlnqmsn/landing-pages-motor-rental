"use client";

/* Leaflet map for the pickup location. Loaded client-side only (see page.tsx). */
import "leaflet/dist/leaflet.css";
import { divIcon } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, ZoomControl } from "react-leaflet";
//
const SHOP: [number, number] = [14.47709814876531, 120.97684602701192];

/* Teardrop pin with the M&D South monogram set in type (no image asset needed). */
const pinIcon = divIcon({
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

export default function ContactMap() {
  return (
    <MapContainer
      className="rb-map__canvas"
      center={SHOP}
      zoom={15}
      /* Wheel over the map zooms it; the page scrolls whenever the cursor is elsewhere. */
      scrollWheelZoom
      zoomControl={false}
      aria-label="Map centered on the M&D South MotoRental pickup location, Visda Apartment, Las Piñas, Metro Manila"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <ZoomControl position="bottomright" />
      <Marker position={SHOP} icon={pinIcon}>
        <Popup>
          <b>M&amp;D South MotoRental</b>
          <br />
          FXGG+RPP Visda Apartment
          <br />
          Las Piñas, Metro Manila
        </Popup>
      </Marker>
    </MapContainer>
  );
}
