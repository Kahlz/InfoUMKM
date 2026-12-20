"use client";

import { useState } from "react";
import { addUmkm, getAllUmkm } from "../../lib/umkmStore";
import { kategoriList } from "../../lib/data";

export default function Daftar() {
  const [form, setForm] = useState({
    nama: "",
    kategori: "makanan",
    deskripsi: "",
    produk: "",
    alamat: "",
    telepon: "",
    instagram: "",
    lat: "",
    lng: "",
  });
  const [saved, setSaved] = useState(false);

  const set = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const pickLoc = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((p) =>
      setForm((f) => ({
        ...f,
        lat: p.coords.latitude.toFixed(6),
        lng: p.coords.longitude.toFixed(6),
      })),
    );
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.nama || !form.lat || !form.lng) return;
    addUmkm({
      ...form,
      produk: form.produk.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setSaved(true);
    setTimeout(() => window.location.reload(), 1200);
  };

  return (
    <div style={{ maxWidth: 560 }}>
      <h1 style={{ fontSize: 20, margin: "8px 0 16px" }}>
        Daftarkan UMKM-mu
      </h1>
      {saved && (
        <div
          style={{
            background: "#dcfce7",
            color: "#166534",
            padding: "10px 14px",
            borderRadius: 8,
            marginBottom: 12,
          }}
        >
          ✔ Berhasil disimpan! Peta beranda sudah diperbarui.
        </div>
      )}
      <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
        <label>
          Nama UMKM <em>*</em>
          <input
            value={form.nama}
            onChange={set("nama")}
            required
            style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
          />
        </label>
        <label>
          Kategori
          <select
            value={form.kategori}
            onChange={set("kategori")}
            style={{ padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
          >
            {kategoriList.map((k) => (
              <option key={k.id} value={k.id}>
                {k.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Deskripsi
          <textarea
            value={form.deskripsi}
            onChange={set("deskripsi")}
            rows={3}
            style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
          />
        </label>
        <label>
          Produk (pisahkan dengan koma)
          <input
            value={form.produk}
            onChange={set("produk")}
            placeholder="Keripik, Kurma, Kue"
            style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
          />
        </label>
        <label>
          Alamat
          <input
            value={form.alamat}
            onChange={set("alamat")}
            style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
          />
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <label>
            Telepon
            <input
              value={form.telepon}
              onChange={set("telepon")}
              style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
            />
          </label>
          <label>
            Instagram
            <input
              value={form.instagram}
              onChange={set("instagram")}
              style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
            />
          </label>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          <label>
            Latitude
            <input
              value={form.lat}
              onChange={set("lat")}
              required
              placeholder="-6.2139"
              style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
            />
          </label>
          <label>
            Longitude
            <input
              value={form.lng}
              onChange={set("lng")}
              required
              placeholder="106.8225"
              style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #d1d5db", marginTop: 4 }}
            />
          </label>
          <button
            type="button"
            onClick={pickLoc}
            style={{ padding: 8, borderRadius: 8, border: "1px solid #d1d5db", background: "#fff", cursor: "pointer" }}
          >
            📍 Ambil lokasi
          </button>
        </div>
        <button
          type="submit"
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "10px 0",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          Simpan
        </button>
      </form>
    </div>
  );
}
