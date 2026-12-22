# SARA Landing Page

Landing page statis untuk SARA Mobile v1.0.0, dengan HTML semantik, CSS responsif, JavaScript native, dan aset lokal. Tidak membutuhkan Node, npm, backend, atau environment secret. CTA menuju tautan undangan Firebase App Distribution untuk pendaftaran tester Android. Tidak ada klaim listing Google Play / App Store.

## Preview lokal (Windows / Git Bash)

Ekstrak ZIP. Buka `index.html` langsung, atau gunakan Python (jika terpasang):

```bash
cd /d/project/sara-landing-page
python -m http.server 4173
```

Buka `http://localhost:4173`. Ctrl+C untuk menghentikan server. Tidak perlu instalasi paket.

## Deploy Vercel

1. Buat repository GitHub baru `sara-landing-page`, tanpa README awal jika ingin push dari lokal. Jangan masukkan ke repository backend/mobile.
2. Dari folder proyek: `git init -b main`, `git add .`, `git diff --cached --check`, `git commit -m "feat: launch SARA product landing page"`, `git remote add origin <URL repository baru>`, `git push -u origin main`.
3. Vercel → Add New Project → import repository tersebut. Framework Preset: Other. Root directory: root repository. Build Command: kosong/override disabled. Output directory: default (root). Install Command: kosong. Deploy. Tidak ada environment variable yang diperlukan.
4. Setelah URL *.vercel.app berhasil, Settings → Domains → tambah `heysara-ai.my.id`. Gunakan record A/CNAME/TXT yang ditampilkan Vercel untuk domain itu; jangan menebak IP. Pertahankan DNS provider yang saat ini dipakai. Jangan mengganti nameserver, record mail, DKIM, sending CNAME, SPF/MX, atau DMARC Resend. Tambah `www` hanya jika diinginkan dan arahkan ke domain utama.
5. Verifikasi domain dan HTTPS (Vercel menyediakan sertifikat otomatis setelah DNS valid). Uji akses `https://heysara-ai.my.id` dan OTP Resend pada akun pengujian setelah perubahan DNS. Backend VPS dan mobile tidak perlu diubah.

Referensi: https://vercel.com/docs/builds/configure-a-build , https://vercel.com/docs/domains/set-up-custom-domain , https://firebase.google.com/docs/app-distribution/get-set-up-as-a-tester .

## Aset dan batasan

- Ilustrasi welcome, planning, notebook diekstrak dari arsip .fig yang diberikan; byte sumber cocok dengan image index arsip .figcraft sebelumnya.
- Logo SVG dibentuk dari tiga vector layer Brand/Symbol Figcraft. Wordmark web ditampilkan sebagai teks.
- 14 gambar layar dirender ulang dari node/transform/fill/text Figcraft (390 × 844, output 780 × 1688 WebP). Renderer lokal menggunakan font fallback karena font asli Saira dan Source Sans 3 tidak tersedia. Efek Figma/auto-layout, font dan wrapping dapat berbeda; bukan export native Figma dan bukan screenshot aplikasi aktual.
- Demo adalah walkthrough visual, bukan chatbot live. Preview gambar bisa diperbesar. Tidak mengirim pesan ke Gemini, tidak mengakses data akun, tidak mengumpulkan informasi pengunjung.
- Keempat CTA unduhan di `index.html` memakai [tautan undangan tester Android](https://appdistribution.firebase.dev/i/67f7562fd7715eb6). Pengunjung mendaftarkan email, membuka undangan di HP Android, login Google, dan mengikuti petunjuk instalasi. Ini bukan tautan unduhan APK langsung.
- Informasi rilis dan batasan berdasarkan pengumuman tim. Belum ada dokumen legal publik yang disetujui, kontak resmi, atau link store yang diberikan; tidak dibuat tautan palsu. Tambahkan halaman privacy/terms yang disetujui tim sebelum publikasi umum.
- Source code dan uji lokal tidak berarti domain sudah terhubung atau rilis Firebase sudah diuji dengan akun tester.
