# Nazifa Izzati

Mahasiswa Teknologi Informasi | Fakultas Vokasi Universitas Brawijaya  
Kota Malang & Yogyakarta | nzf.zza@gmail.com | 083145168063 | nzfna.github.io | github.com/nzfna

---

## PROFIL SINGKAT

Mahasiswa semester 3 dengan IPK 3.90/4.00 yang membangun aplikasi full-stack dari database hingga UI, baik secara mandiri maupun dalam tim. Berpengalaman dengan Spring Boot + Angular, Laravel 11, dan ekosistem JavaScript modern (Next.js, Express, React) serta Flutter dan Kotlin untuk mobile. Telah merilis sembilan proyek, termasuk produk live seperti NEXA, Pandan Jogja, WarungFlow, PinjamKita, dan Thrift Mania SmartStore. Tersertifikasi dalam pengembangan aplikasi Gen AI Microsoft Azure. Cepat belajar, detail-oriented, dan nyaman bekerja dalam tim.

---

## PENDIDIKAN

**2024 — Sekarang | Universitas Brawijaya**  
Fakultas Vokasi — Program Studi Teknologi Informasi  
Semester 3 | IPK 3.90/4.00

---

## KEAHLIAN TEKNIS

- **Backend:** Java 21, Spring Boot 3.5, Spring Security, JWT (JJWT 0.12), Laravel 11, PHP 8.2, Node.js, Express.js, REST API, Sequelize, Lombok
- **Frontend & UI:** JavaScript, TypeScript, Angular 17 (Signals, Material, RxJS, HttpInterceptorFn), React, Next.js (App Router), Tailwind CSS, Alpine.js, Blade, Bootstrap, Chart.js, Vite, UI/UX responsif
- **Database:** MySQL, PostgreSQL/Neon serverless, SQL, ER Diagram, JPQL, indexing, query optimization
- **Mobile & Automation:** Flutter, Kotlin, Jetpack Compose, Room, WorkManager, Telegram Bot API, WebSocket
- **Tools & DevOps:** Git, GitHub (branching, pull request, code review), pnpm monorepo, Maven, Vercel, Postman, Thunder Client, VS Code, IntelliJ IDEA, Draw.io
- **Testing:** Pest/PHPUnit, Playwright E2E, unit testing, black-box testing, debugging
- **AI & Cloud:** Microsoft Azure, Azure AI Foundry, Generative AI, RAG

---

## SERTIFIKASI

- **Membangun Aplikasi Gen AI dengan Microsoft Azure** — Dicoding Indonesia × Microsoft, Desember 2025  
  Verifikasi: dicoding.com/certificates/72ZDJL56QZYW
- **Data Science End-to-End dengan Microsoft Fabric** — Dicoding Indonesia × Microsoft, Desember 2025  
  Verifikasi: dicoding.com/certificates/KEXL2W850ZG2
- **Belajar Dasar AI** — Pijak × IBM SkillsBuild × Dicoding, Juli 2026  
  Verifikasi: dicoding.com/certificates/JLX1V8OJJZ72

---

## PENGALAMAN PROYEK

### NEXA — Proyek Tim · Full-Stack (Live)

Tech: Node.js, Express, Sequelize, MySQL, Flutter, React + Vite, WebSocket  
Live: nexaacademik.web.id | Kode: github.com/KurokiTora/NEXA-/tree/nzfa-work

- Membangun monorepo dengan satu backend dan database yang dipakai bersama oleh aplikasi Flutter (mahasiswa) dan dashboard React (dosen), mencakup nilai, presensi, feedback, dan chatbot.
- Mengimplementasikan sinkronisasi real-time via WebSocket dengan fallback pengecekan versi dan refresh berkala agar data tetap mutakhir di mobile maupun desktop.
- Membangun alur autentikasi dan penyimpanan cache offline-first pada Flutter sehingga aplikasi tetap usable saat jaringan kampus memblokir WebSocket.

### Pandan Jogja — Proyek Individu · Web App (Live)

Tech: Next.js 16, Tailwind CSS, Neon (PostgreSQL), JWT  
Live: pandanjogja.vercel.app | Kode: github.com/nzfna/pandanjogja

- Membangun situs homestay/villa dengan pemilih kamar interaktif berbasis pintu: pengunjung memilih kamar, melihat detail, lalu menjadwalkan survei.
- Menerapkan login khusus pemilik dengan JWT dan koordinasi reservasi melalui WhatsApp, tanpa perlu akun bagi pengunjung.
- Mengelola data kamar dan status ketersediaan di Neon PostgreSQL serverless.

### WarungFlow — Proyek Individu · Web App (Live)

Tech: Next.js, Express.js, Neon PostgreSQL, JWT, pnpm monorepo  
Live: warungflow-cybq.vercel.app | Kode: github.com/nzfna/warungflow

- Membangun monorepo pnpm dengan dua aplikasi terpisah (web dan API) yang di-deploy sebagai dua project Vercel dari satu repository.
- Memisahkan uang usaha ke empat dompet (modal, operasional, gaji owner, tumbuh) dengan pencatatan penjualan, stok, checkout, dan tutup buku berbasis transaksi database.
- Mengamankan sesi dengan cookie httpOnly/Secure/SameSite, bcrypt, pembatasan laju login, parameterized query, dan validasi idempotency key.

### PinjamKita — Proyek Individu · Web App (Live)

Tech: Next.js 15, React 19, Tailwind CSS, Neon, Google OAuth, JWT  
Live: pinjamkita.vercel.app | Kode: github.com/nzfna/pinjamkita

- Membangun platform peminjaman alat kegiatan mahasiswa (tenda, proyektor, kamera, audio) dengan pencarian berbasis kategori dan lokasi.
- Mengimplementasikan login Google dan alur status pesanan (diajukan → bisa dipinjam → dipinjam → dikembalikan) melalui API.
- Menyediakan koordinasi pengambilan barang lewat WhatsApp dan pengelolaan data oleh admin via endpoint terproteksi.

### Thrift Mania SmartStore — Proyek Individu · Web App (Live)

Tech: Next.js, Dashboard, Manajemen Stok  
Live: smartstore-ebon.vercel.app

- Membangun dashboard operasional toko thrift: stok barang, pembelian karung, sortir & barcode, serta harga per grade.
- Menyediakan simulasi untung/rugi, data supplier, peringatan aging stok, dan laporan ringkasan kondisi toko.

### SengEling — Proyek Individu · Android App

Tech: Kotlin, Jetpack Compose, Room, WorkManager, DataStore  
Kode: belum dipublikasikan

- Membangun aplikasi perencana harian offline-first: fokus harian, agenda berulang dengan pengingat H-2 jam/H-1 jam/H-30 menit, serta pelacak salat, olahraga, dan tidur.
- Menambahkan pencatatan keuangan dan stok dengan notifikasi yang dijadwalkan ulang setelah perangkat reboot.
- Menerapkan arsitektur Compose + Room dan pengujian untuk pipeline notifikasi serta logika tanggal berulang.

### Sholat Tracker Bot — Proyek Individu · Telegram Bot

Tech: Telegram Bot API, Scheduler, Database

- Membangun bot pencatat sholat harian dengan jadwal sholat, pengingat otomatis, dan follow-up bagi sholat yang belum tercatat.
- Menyediakan perintah `/status` untuk memantau uptime bot, koneksi database, dan kondisi scheduler.

### Customer Care Ticketing System — Proyek Individu · Full-Stack Web App

Tech: Angular 17, TypeScript, Angular Material, Chart.js | Java 21, Spring Boot 3.5, Spring Security, JWT | MySQL  
Kode: github.com/nzfna/custemer-care

- Membangun aplikasi ticketing end-to-end dengan arsitektur berlapis Controller → Service → Repository dan frontend Angular 17.
- Menerapkan autentikasi JWT, BCrypt, role-based access control (Customer/Agent), dan pola always-return-success pada forgot password untuk mencegah email enumeration.
- Mengimplementasikan JPQL query dinamis dengan filter opsional, desain database ber-ER Diagram dengan indexing, serta functional HttpInterceptorFn dan route guard di frontend.

### Greenvest.co — Proyek Tim · Lead Developer & Full-Stack Developer

Tech: Laravel 11, PHP 8.2, Blade, Alpine.js, Tailwind CSS, Vite, MySQL  
Kode: github.com/nzfna/Greenvest

- Memimpin branching strategy, code review, dan merge 8 pull request dari 3 contributor (dark mode, loading screen, real-time comment, form validation).
- Membangun device fingerprinting dengan 12+ sinyal browser yang di-hash SHA-256 sebagai anti-spam komentar tanpa mengorbankan UX.
- Mengimplementasikan gamifikasi literasi per ISO week, simulasi compound interest tiga instrumen, OTP 6 digit, serta test suite Pest dan Playwright E2E.

---

## ORGANISASI & KEGIATAN

- Mengerjakan proyek pengembangan perangkat lunak secara mandiri dan tim, dari perancangan database hingga deploy ke Vercel.
- Berkontribusi sebagai lead developer pada proyek tim Greenvest.co, termasuk code review dan dokumentasi teknis untuk seluruh anggota tim.

---

## BAHASA

- **Bahasa Indonesia** — Native
- **English** — Professional Working (membaca dokumentasi teknis, menulis kode, komunikasi dasar)
