"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import MapView from "../components/MapView";
import UmkmCard from "../components/UmkmCard";
import { getAllUmkm } from "../lib/umkmStore";
import { kategoriList, jarakKm, defaultCenter } from "../lib/data";

export default function Home() {
  const [umkm, setUmkm] = useState([]);
  const [cari, setCari] = useState("");
  const [kat, setKat] = useState("semua");
  const [selected, setSelected] = useState(null);
  const [pos, setPos] = useState(null); // user location {lat,lng}

  useEffect(() => {
    setUmkm(getAllUmkm());
  }, []);

  const data = useMemo(() => {
    let list = umkm;
    if (kat !== "semua") list = list.filter((u) => u.kategori === kat);
    if (cari) {
      const q = cari.toLowerCase();
      list = list.filter(
        (u) =>
          u.nama.toLowerCase().includes(q) ||
          (u.deskripsi || "").toLowerCase().includes(q) ||
          (u.produk || []).some((p) => p.toLowerCase().includes(q)),
      );
    }
    if (pos) {
      list = list
        .map((u) => ({ ...u, jarak: jarakKm(pos.lat, pos.lng, u.lat, u.lng) }))
        .sort((a, b) => a.jarak - b.jarak);
    }
    return list;
  }, [umkm, kat, cari, pos]);

  const locate = useCallback(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (p) => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => {}, // silent fail — user can still browse
    );
  }, []);

  const select = (u) => setSelected(u.id === selected ? null : u.id);

  return (
    <div>
      <h1 style={{ fontSize: 22, margin: "8px 0 16px" }}>
        Cari UMKM di sekitarmu
      </h1>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
        <input
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari nama / produk..."
          style={{
            flex: 1,
            minWidth: 180,
            padding: "8px 12px",
            borderRadius: 8,
            border: "1px solid #d1d5db",
          }}
          aria-label="Cari UMKM"
        />
        <select
          value={kat}
          onChange={(e) => setKat(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #d1d5db" }}
          aria-label="Kategori"
        >
          <option value="semua">Semua kategori</option>
          {kategoriList.map((k) => (
            <option key={k.id} value={k.id}>
              {k.label}
            </option>
          ))}
        </select>
        <button
          onClick={locate}
          style={{
            padding: "8px 14px",
            borderRadius: 8,
            border: "1px solid #d1d5db",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          📍 Lokasi saya
        </button>
      </div>

      <MapView
        center={pos ? { lat: pos.lat, lng: pos.lng } : defaultCenter}
        items={data}
        selectedId={selected}
        onPick={(p) => setPos(p)}
      />

      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 8 }}>
          {data.length} UMKM{pos ? ` di dekatmu` : ""}
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {data.map((u) => (
            <UmkmCard
              key={u.id}
              umkm={u}
              jarak={u.jarak != null ? u.jarak.toFixed(1) : null}
              selected={u.id === selected}
              onClick={() => select(u)}
            />
          ))}
          {data.length === 0 && (
            <p style={{ color: "#6b7280" }}>
              Belum ada data.{" "}
              <a href="/daftar" style={{ color: "#2563eb" }}>
                Daftarkan UMKM
              </a>{" "}
              untuk menambah.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
