"use client";

export default function UmkmCard({ umkm, jarak, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        textAlign: "left",
        border: selected ? "2px solid #2563eb" : "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 14,
        cursor: "pointer",
        background: selected ? "#eff6ff" : "#fff",
        transition: "border-color .15s, background .15s",
      }}
      aria-pressed={selected}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <strong>{umkm.nama}</strong>
        {jarak != null && (
          <span style={{ color: "#6b7280", fontSize: 13 }}>{jarak} km</span>
        )}
      </div>
      <div style={{ color: "#6b7280", fontSize: 13, margin: "4px 0" }}>
        {umkm.kategori}
      </div>
      <p style={{ fontSize: 14, margin: "4px 0", color: "#374151" }}>
        {umkm.deskripsi}
      </p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
        {(umkm.produk || []).slice(0, 3).map((p) => (
          <span
            key={p}
            style={{
              background: "#f3f4f6",
              borderRadius: 20,
              padding: "2px 8px",
              fontSize: 12,
            }}
          >
            {p}
          </span>
        ))}
        {(umkm.produk || []).length > 3 && (
          <span style={{ fontSize: 12, color: "#6b7280" }}>
            +{umkm.produk.length - 3} lainnya
          </span>
        )}
      </div>
      {umkm.alamat && (
        <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 6 }}>
          {umkm.alamat}
        </div>
      )}
    </button>
  );
}
