import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "InfoUMKM",
  description: "Cari UMKM di sekitarmu - peta, produk, dan lokasi",
};

const navLinks = [
  { href: "/", label: "Beranda & Peta" },
  { href: "/daftar", label: "Daftarkan UMKM" },
];

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "12px 20px",
            background: "#fff",
            borderBottom: "1px solid #e5e7eb",
            position: "sticky",
            top: 0,
            zIndex: 100,
          }}
          aria-label="Navigasi utama"
        >
          <strong style={{ fontSize: 18, color: "#111827" }}>InfoUMKM</strong>
          <div style={{ display: "flex", gap: 12, marginLeft: 12 }}>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                style={{
                  fontSize: 14,
                  color: l.href === "/" ? "#2563eb" : "#374151",
                  textDecoration: "none",
                  fontWeight: l.href === "/" ? 600 : 400,
                }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
        <main style={{ maxWidth: 960, margin: "0 auto", padding: 20 }}>
          {children}
        </main>
      </body>
    </html>
  );
}
