# InfoUMKM

Web app untuk menemukan dan mendaftarkan UMKM lokal.

Fitur:
- Peta interaktif (Leaflet / OpenStreetMap) dengan pin lokasi UMKM
- Pencarian dan filter kategori
- Rekomendasi berdasarkan jarak dari lokasi pengguna
- Form pendaftaran UMKM (disimpan ke localStorage untuk demo)

## Tech stack

- Next.js 16 (App Router, JavaScript)
- React 19
- Leaflet + OpenStreetMap (tanpa API key)
- @supabase/supabase-js (siap, integrasi backend menyusul)

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## GitHub Pages

Push ke branch `main`:

```bash
git add .
git commit -m "InfoUMKM: initial app"
git push origin main
```

Repo Kahlz/InfoUMKM sudah punya auto Pages action di setiap push.
Setelah deploy, akses: `https://kahlz.github.io/InfoUMKM`

## Struktur

```
app/
  layout.js         - layout global + navigasi
  page.js           - beranda: peta + pencarian + rekomendasi
  daftar/page.js    - form daftarkan UMKM
components/
  MapView.js        - Leaflet map (client component)
  UmkmCard.js       - kartu UMKM
lib/
  data.js           - mock data + util jarak (Haversine)
  umkmStore.js      - localStorage wrapper
```

## Catatan demo

- UMKM yang didaftarkan via form `Daftar` disimpan di `localStorage` browser lokal.
  Tidak akan terlihat oleh pengguna lain (belum ada backend).
- Setelah proyek di-approve dan Supabase dibuat, ganti `lib/umkmStore.js` dengan
  klien Supabase (package sudah ter-install, tinggal konfigurasi env vars).
