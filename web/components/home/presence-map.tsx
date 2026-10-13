"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

// Simple filled-circle marker in the brand green — avoids Leaflet's default
// marker icon, whose image paths break under bundlers unless separately
// patched (a well-known Leaflet + Next.js gotcha).
const pinIcon = L.divIcon({
  className: "",
  html: '<span style="display:block;width:14px;height:14px;border-radius:9999px;background:#57a63c;border:2px solid #fff;box-shadow:0 0 0 1.5px #2e6b34;"></span>',
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

// Verified locations (Plus Codes supplied 2026-09-28, decoded via the
// open-location-code reference algorithm, reference point Muscat city
// centre): H9H9+7GX Muscat, H9G6+74 Muscat, F6CR+RF Mughrah,
// F67J+Q8 Misfah As Safil. `label` is freely editable per pin.
const LOCATIONS: { label: string; plusCode?: string; lat: number; lng: number }[] = [
  { label: "Al Thail Ghala", plusCode: "H9H9+7GX", lat: 23.578556, lng: 58.368361 },
  { label: "Muscat", plusCode: "H9G6+74", lat: 23.5756875, lng: 58.3603125 },
  { label: "Misfah Central Warehouse", plusCode: "F6CR+RF", lat: 23.4720625, lng: 58.2411875 },
  { label: "Al Thail Head Office", plusCode: "F67J+Q8", lat: 23.4644375, lng: 58.2308125 },
  // Verified: 24°24'27.9"N 56°31'00.7"E (supplied by management).
  { label: "Madayn Sohar (Non Ferrous Division)", lat: 24.40775, lng: 56.516861 },
  // Verified: 23°16'13.9"N 58°07'23.1"E (supplied by management).
  { label: "Madayn Samail (Ferrous Division)", lat: 23.270528, lng: 58.123083 },
  // Verified: 22°50'16.8"N 57°32'48.5"E (supplied by management).
  { label: "Nizwa", lat: 22.838000, lng: 57.546806 },
];

// Show every location (Muscat area and Sohar) in the small footer map.
const BOUNDS: [[number, number], [number, number]] = [
  [Math.min(...LOCATIONS.map((l) => l.lat)), Math.min(...LOCATIONS.map((l) => l.lng))],
  [Math.max(...LOCATIONS.map((l) => l.lat)), Math.max(...LOCATIONS.map((l) => l.lng))],
];

export default function PresenceMap() {
  return (
    <MapContainer
      bounds={BOUNDS}
      boundsOptions={{ padding: [14, 14] }}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {LOCATIONS.map((loc) => (
        <Marker key={loc.label} position={[loc.lat, loc.lng]} icon={pinIcon}>
          <Popup>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-green hover:underline"
            >
              {loc.label}
              {loc.plusCode ? (
                <>
                  <br />
                  {loc.plusCode}
                </>
              ) : null}
            </a>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
