"use client";

import { useEffect, useRef, useState } from "react";

export default function MapView({
  center,
  items,
  onPick,
  selectedId,
  pickMode,
  height = 420,
}) {
  const ref = useRef(null);
  const mapRef = useRef(null);
  const [ready, setReady] = useState(false);

  // init map
  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    let cancelled = false;
    (async () => {
      const { default: L } = await import("leaflet");
      L;
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !ref.current) return;
      const m = L.map(ref.current).setView([center.lat, center.lng], 13);
      L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        },
      ).addTo(m);
      m._L = L;
      mapRef.current = m;
      setReady(true);
    })();
    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // markers
  useEffect(() => {
    const m = mapRef.current;
    if (!m || !ready) return;
    const L = m._L;
    m.eachLayer((layer) => {
      if (layer instanceof L.Marker && layer._isUmkm) layer.remove();
    });
    (items || []).forEach((it) => {
      const sel = it.id === selectedId;
      const icon = L.divIcon({
        className: "",
        html: `<div style="font-size:${sel ? 28 : 18}px;color:${sel ? "#e63946" : "#2563eb"};filter:drop-shadow(0 1px 2px rgba(0,0,0,.4));text-align:center">${sel ? "★" : "●"}</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      const mk = L.marker([it.lat, it.lng], { icon, _isUmkm: true })
        .addTo(m)
        .bindPopup(`${it.nama}<br>${it.kategori || ""}`);
      mk._isUmkm = true;
    });
    if (items.length) {
      m.fitBounds(L.latLngBounds(items.map((i) => [i.lat, i.lng])).pad(0.15));
    }
  }, [items, selectedId, ready]);

  // click-to-pick
  useEffect(() => {
    const m = mapRef.current;
    if (!m || !ready || !pickMode || !onPick) return;
    const L = m._L;
    const h = (e) => onPick({ lat: e.latlng.lat, lng: e.latlng.lng });
    m.on("click", h);
    return () => m.off("click", h);
  }, [pickMode, onPick, ready]);

  return (
    <div
      ref={ref}
      style={{ height, width: "100%", borderRadius: 12 }}
      aria-label="Peta UMKM"
    />
  );
}
