# AGENTS.md - LEKAT NAMA ENTERPRISE MARKETING REPOSITORY (`lekatnama-web`)

Dokumen ini menetapkan peraturan operasi wajib bagi sebarang ejen pengekodan atau penyumbang teknikal yang menyentuh repositori laman web pemasaran `lekatnama-web`.

## 1. Tadbir Urus Induk (`LN-001` & `LN-002`)
- Kekalkan seni bina **100% static-first (Astro SSG)** tanpa SSR adapter, tanpa pangkalan data, dan tanpa API pihak ketiga berbayar.
- Sasaran kos tambahan infrastruktur bulanan: **RM0** (Cloudflare Workers Static Assets Free + GitHub Free).
- Dilarang mengakses, merujuk, atau menyentuh repositori aplikasi `pandai-buka`.
- Dilarang mengubah rekod DNS, tetapan Cloudflare, atau mengaktifkan perkhidmatan berbayar.
- Dilarang menyimpan kata laluan, token API, kunci rahsia, atau fail `.env` dalam repositori ini.

## 2. Identiti Jenama & Produk (`LN-003` & `LN-005`)
- **LEKAT NAMA Enterprise:** Warna rasmi Navy Blue (`#0B1F3A`) & Olive (`#55632E`). Slogan rasmi: `Lebarkan Ningrat!`
- **Pandai Buka:** Satu-satunya produk dalam pembangunan aktif (`Dalam Pembangunan`). Aplikasi Android *Learn-to-Earn* (kawalan ibu bapa dan ganjaran masa skrin pendidikan), sasaran umur 7-12 tahun, MVP awal Matematik Tahun 1-3 KSSR. Slogan rasmi: `Cinta Masa . Cipta Sarjana`
- **Produk Masa Hadapan:** `SME-Star (SEMESTA)`, `SME-Gah (SEMEGAH)`, `SME-Ja (SEMEJA)` tidak boleh digambarkan sebagai tersedia secara komersial.
- Jangan sekali-kali mengubah nama jenama, logo rasmi, atau slogan rasmi tanpa kelulusan bertulis pemilik.
- Jangan mereka-reka testimoni, statistik, kajian kes, harga, atau tarikh pelancaran.

## 3. Had Skop MVP
- Dilarang membina Parents PWA, sistem pembayaran, sistem afiliasi, atau kutipan data peribadi senarai menunggu aktif sehingga `LN-007` dan dasar privasi diluluskan oleh pemilik.
- Dilarang mengumpul data peribadi kanak-kanak.

## 4. Aliran Kerja & Pengesahan Wajib
- Jangan melakukan *commit* terus ke cabang produksi tanpa semakan pemilik. Gunakan cabang baharu dan buka *Pull Request* (PR).
- Sebelum menyerahkan sebarang perubahan, pastikan `npm run check` (`astro check`) dan `npm run build` (`astro build`) lulus tanpa ralat.
