"use client";

/* Delivery map for the inquiry form: tap the map to drop a pin.
   Loaded client-side only (see page.tsx). */
import "leaflet/dist/leaflet.css";
import { divIcon } from "leaflet";
import type { LeafletMouseEvent } from "leaflet";
import { MapContainer, Marker, TileLayer, ZoomControl, useMapEvents } from "react-leaflet";

export interface DeliveryPoint {
  lat: number;
  lng: number;
}

/* Start the view on the shop, so nearby streets are already in frame. */
const START: [number, number] = [14.47709814876531, 120.97684602701192];

const dropIcon = divIcon({
  className: "rb-pin",
  html:
    '<svg width="36" height="46" viewBox="0 0 36 46" aria-hidden="true" focusable="false">' +
    '<path d="M18 44S33 27 33 16A15 15 0 1 0 3 16C3 27 18 44 18 44Z" fill="#C40306" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="18" cy="16" r="5" fill="#fff"/>' +
    "</svg>",
  iconSize: [36, 46],
  iconAnchor: [18, 45],
});

function ClickToPin({ onPick }: { onPick: (point: DeliveryPoint) => void }) {
  useMapEvents({
    click: (event: LeafletMouseEvent) => onPick({ lat: event.latlng.lat, lng: event.latlng.lng }),
  });
  return null;
}

export default function DeliveryMap({
  point,
  onPick,
}: {
  point: DeliveryPoint | null;
  onPick: (point: DeliveryPoint) => void;
}) {
  return (
    <MapContainer
      className="rb-map__canvas"
      center={START}
      zoom={12}
      /* Wheel over the map zooms it; the page scrolls whenever the cursor is elsewhere. */
      scrollWheelZoom
      zoomControl={false}
      aria-label="Delivery map. Tap the map to set the delivery pin."
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <ZoomControl position="bottomright" />
      <ClickToPin onPick={onPick} />
      {point ? <Marker position={[point.lat, point.lng]} icon={dropIcon} /> : null}
    </MapContainer>
  );
}
