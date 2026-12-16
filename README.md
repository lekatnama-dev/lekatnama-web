# lekatnama-web

Repositori laman web pemasaran rasmi **LEKAT NAMA Enterprise** (`lekatnama.com`) dan pameran produk **Pandai Buka**.

Repositori ini diasingkan sepenuhnya daripada repositori pembangunan aplikasi `pandai-buka`.

## Seni Bina & Kos
- **Rangka Kerja:** Astro (Static Site Generation / SSG — 0 KB JavaScript klien lalai)
- **Kandungan Blog:** Markdown / MDX melalui Astro Content Collections (validasi Zod)
- **Hosting & Binaan Awan:** Cloudflare Workers Static Assets & Workers Builds (Free Plan — RM0)
- **Kawalan Sumber:** GitHub

## Struktur Projek
```text
├── public/
│   ├── images/          # Logo rasmi & aset imej statik
│   ├── _headers         # Pengepala keselamatan HTTP Cloudflare
│   ├── favicon.svg      # Ikon tab pelayar
│   └── robots.txt       # Dasar crawler carian & AI
├── src/
│   ├── components/      # Komponen Astro boleh guna semula (SEOHead, Header, Footer, dll.)
│   ├── content/blog/    # Artikel blog .md / .mdx Bahasa Melayu Malaysia
│   ├── data/site.ts     # Data rasmi syarikat & produk (single source of truth)
│   ├── layouts/         # BaseLayout & BlogPostLayout
│   ├── pages/           # Semua halaman MVP (Utama, Tentang Kami, Produk, Pandai Buka, Blog, dll.)
│   ├── styles/          # Sistem reka bentuk CSS mobile-first (Navy Blue & Olive)
│   └── content.config.ts# Skema Zod Astro Content Collections
├── astro.config.mjs     # Konfigurasi Astro SSG + @astrojs/sitemap + @astrojs/mdx
├── wrangler.jsonc       # Konfigurasi Cloudflare Workers Static Assets
└── package.json         # Skrip build & pengesahan
```

## Menukar Logo Korporat LEKAT NAMA
Logo rasmi Pandai Buka (`pb-icon.png` dan `pb-full-logo.png`) telah disertakan dalam `public/images/`.
Untuk menggantikan ruang letak logo korporat LEKAT NAMA Enterprise:
1. Sediakan fail logo rasmi anda (format `.svg` atau `.png` latar lutsinar).
2. Muat naik ke folder `public/images/` dengan nama `lekatnama-logo.svg` (gantikan fail sedia ada), atau muat naik sebagai `lekatnama-logo.png` dan kemas kini laluan `logoPath` dalam `src/data/site.ts`.

## Aliran Deployment & Rollback
- **Build Command (Cloudflare Workers Builds):** `npm run build`
- **Deploy Command (Cloudflare Workers Builds):** `npx wrangler deploy`
- **Preview:** Setiap cabang / Pull Request menjana URL pratonton sementara (`*.workers.dev`).
- **Produksi:** Hanya berlaku apabila Pull Request digabungkan (*Merge*) ke cabang `main` selepas kelulusan pemilik.
- **Rollback:** Gunakan fungsi *Rollback* 1-klik dalam papan pemuka Cloudflare Workers (*Deployments*) atau *Revert* commit di GitHub.

## Amaran Keselamatan
- Jangan simpan token API, kata laluan, atau fail `.env` dalam repositori ini.
- Jangan ubah rekod DNS `lekatnama.com` di Squarespace tanpa audit penuh rekod Google Workspace (MX, SPF, DKIM, DMARC, DNSSEC) dan kelulusan pemilik.
