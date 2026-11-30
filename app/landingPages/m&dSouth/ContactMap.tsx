"use client";

/* Leaflet map for the pickup location. Loaded client-side only (see page.tsx). */
import "leaflet/dist/leaflet.css";
import { divIcon } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, ZoomControl } from "react-leaflet";

const SHOP: [number, number] = [14.4465, 120.986];

const pinIcon = divIcon({
  className: "rb-pin",
  html:
    '<svg width="30" height="40" viewBox="0 0 30 40" aria-hidden="true" focusable="false">' +
    '<path d="M15 38S28 23 28 13.5A13 13 0 1 0 2 13.5C2 23 15 38 15 38Z" fill="#C40306" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="15" cy="13.5" r="4.5" fill="#fff"/>' +
    "</svg>",
  iconSize: [30, 40],
  iconAnchor: [15, 39],
  popupAnchor: [0, -34],
});

export default function ContactMap() {
  return (
    <MapContainer
      className="rb-map__canvas"
      center={SHOP}
      zoom={15}
      scrollWheelZoom={false}
      zoomControl={false}
      aria-label="Map showing the M&D South pickup location on Alabang–Zapote Road, Las Piñas City"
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
          Unit 1, Alabang–Zapote Road
          <br />
          Las Piñas City 1740
        </Popup>
      </Marker>
    </MapContainer>
  );
}
