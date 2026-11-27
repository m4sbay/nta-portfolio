# Transisi konten: mahasiswa menjadi dokter gigi

Status: implementasi lokal. Dasar status profesi: pernyataan pemilik proyek dalam instruksi tugas bahwa pendidikan profesi telah selesai dan gelar drg. telah diperoleh. Ini bukan verifikasi registrasi atau izin praktik.

## Positioning dan benchmark

Identitas utama: **drg. Dwi Sinta Maharani — Dokter Gigi / Dentist**. Latar pendidikan klinis dan pekerjaan sebagai asisten menjadi bukti perjalanan, bukan klaim pengalaman praktik mandiri setelah lulus. Website tetap portofolio pribadi; kontak sosial/email bukan CTA pemesanan layanan.

Referensi primer yang dibaca:

- https://drbenatkins.co.uk/ — identitas dokter dan pengantar personal, dengan latar belakang serta kontak terpisah dari narasi layanan klinik.
- https://dentformatics.com/about/ — identitas profesi di awal dan rincian kualifikasi pada bagian latar belakang. Situs ini juga menjual jasa digital; bagian pemasaran dan klaim senioritasnya tidak diterapkan.

Dua contoh ini mendukung pilihan editorial untuk mendahulukan identitas dan latar yang spesifik. Sampel ini bukan bukti standar universal website dokter gigi. Tidak ada teks mereka yang disalin.

## 1. Nama dan profesi

**Location:** Header, label aksesibel kartu, judul metadata; `src/content/profile.ts`, `profile.id.ts`, `src/i18n/translations.ts`.

**Before:** Dwi Sinta Maharani; Dentistry Professional Student / Mahasiswa Profesi Dokter Gigi; judul metadata hanya menyebut portofolio.

**Initial Proposal:** Tambahkan drg. dan gunakan General Dentist / Dokter Gigi Umum.

**Reasoning:** (1) Gelar telah dikonfirmasi oleh instruksi tugas. (2) Profesi harus langsung terbaca tanpa membaca riwayat pendidikan. (3) Metadata perlu mencerminkan identitas yang sama.

**Initial Conclusion:** Gunakan gelar dan label General Dentist.

**Critical Review:** Kata General/Umum tidak diperlukan untuk membedakan dari spesialis; penambahan label berulang memperpanjang header. Jangan mengonversi gelar menjadi DDS/BDS karena ekuivalensi gelar tersebut tidak dikonfirmasi.

**Final Decision:** Nama bersama `drg. Dwi Sinta Maharani`; profesi `Dentist` / `Dokter Gigi`; judul `${name} | Dentist` / `${name} | Dokter Gigi`. Gelar Indonesia tetap sama dalam kedua bahasa.

**Implementation Status:** Diterapkan pada sumber konten bersama dan metadata; label kartu aksesibel otomatis menggunakan nama bersama.

## 2. Hero dan ringkasan pendidikan

**Location:** Headline dan description; kedua file profil.

**Before:** Currently completing clinical dental training… / Sedang menjalani pendidikan klinis…; Bachelor of Dentistry / Sarjana Kedokteran Gigi.

**Initial Proposal:** Dentist focused on clear communication and thoughtful patient care.

**Reasoning:** (1) Headline harus menjelaskan latar profesional sekarang. (2) Pengalaman asisten dan pendidikan klinis sudah tercatat. (3) Tidak ada data tentang tempat praktik atau bidang minat baru.

**Initial Conclusion:** Headline berorientasi komunikasi pasien.

**Critical Review:** Klaim filosofi perawatan terasa generik dan belum berasal dari pernyataan Sinta. Headline yang menyebut pengalaman tercatat lebih dapat dipertanggungjawabkan daripada slogan.

**Final Decision:** EN: `A background in clinical dental training and chairside assistance.` ID: `Berbekal pendidikan klinis dan pengalaman sebagai asisten dokter gigi.` Description: `Dentist Professional Program graduate · Universitas Baiturrahmah` / `Lulusan Profesi Dokter Gigi · Universitas Baiturrahmah`. Label universitas di header dipertahankan sebagai konteks pendidikan, tanpa klaim bekerja di sana.

**Implementation Status:** Diterapkan; struktur dan kelas layout tetap.

## 3. About dan riwayat organisasi

**Location:** About; kedua profil.

**Before:** Identitas mahasiswa aktif; sedang menjalani pendidikan klinis. EN menyebut pengalaman asisten sekitar satu tahun sedangkan ID dan entri Experience menyebut sekitar dua tahun. BEM menggunakan kalimat yang bisa dibaca sebagai keanggotaan aktif.

**Initial Proposal:** Mengubah paragraf awal menjadi dokter gigi lulusan Baiturrahmah, mempertahankan dua tahun pengalaman asisten, dan mengubah BEM menjadi bentuk lampau.

**Reasoning:** (1) Pendidikan dan peran asisten relevan sebagai latar. (2) Tautan institusi yang sudah ada membantu pengunjung menelusuri konteks. (3) Keanggotaan organisasi perlu ditempatkan dalam masa kuliah.

**Initial Conclusion:** Pertahankan angka dua tahun karena muncul paling sering.

**Critical Review:** Frekuensi kemunculan angka bukan verifikasi. Memilih salah satu angka menyembunyikan ketidakpastian. Durasi tidak diperlukan agar peran sebelumnya tetap informatif.

**Final Decision:** Pengantar orang pertama: telah menyelesaikan pendidikan profesi di Universitas Baiturrahmah dengan pendidikan klinis di RSGMP Baiturrahmah. Paragraf kedua menyebut pekerjaan asisten **sebelum menjadi dokter gigi**, tanpa durasi. Paragraf ketiga memakai `During university… contributed…` / `Selama kuliah… berkontribusi…`. Struktur rich mention tetap dipakai; spasi setelah Universitas diperbaiki agar metadata tidak menjadi `UniversitasBaiturrahmah`.

**Implementation Status:** Diterapkan EN/ID; metadata description otomatis mengambil pengantar terbaru dari sumber About.

## 4. Pendidikan

**Location:** Education; kedua profil.

**Before:** Program profesi `In progress` / `Sedang berlangsung`; deskripsi masih berlangsung. Sarjana `Started 2021` / `Mulai 2021` meski deskripsi telah menyatakan selesai.

**Initial Proposal:** Selesai tahun 2026 untuk profesi; sarjana selesai.

**Reasoning:** (1) Status selesai telah dikonfirmasi. (2) Pendidikan klinis harus tetap menjadi bagian pendidikan. (3) Pengunjung perlu membedakan gelar dan pengalaman kerja.

**Initial Conclusion:** Tampilkan tahun kelulusan profesi 2026.

**Critical Review:** Tanggal sumpah dan tahun penyelesaian akademik tidak otomatis sama. Tahun kelulusan belum dinyatakan dalam sumber proyek. Tahun mulai sarjana 2021 sudah tercatat dan tidak perlu dibuang.

**Final Decision:** Profesi `Completed` / `Selesai`; sarjana `Completed · Started 2021` / `Selesai · Mulai 2021`. Deskripsi profesi menyatakan pendidikan selesai, termasuk pendidikan klinis di RSGMP. Tidak menambahkan tanggal kelulusan.

**Implementation Status:** Diterapkan EN/ID.

## 5. Pengalaman dan keterampilan

**Location:** Experience, Skills; kedua profil dan `src/component/RightColumn.tsx`.

**Before:** Durasi asisten sekitar dua tahun di kartu; satu tahun pada About EN. Daftar tugas dan keterampilan berkaitan dengan asisten.

**Initial Proposal:** Seragamkan menjadi dua tahun, ubah Skills menjadi Clinical Expertise.

**Reasoning:** (1) Konsistensi penting untuk kredibilitas. (2) Tugas asisten merupakan informasi konkret. (3) Gelar baru tidak membuktikan pengalaman praktik pascalulus.

**Initial Conclusion:** Gunakan dua tahun dan label keterampilan yang lebih klinis.

**Critical Review:** Angka tetap belum terverifikasi; `Clinical Expertise` berpotensi melebihkan tahap karier. Tidak perlu mengubah label atau menambahkan prosedur yang belum dikonfirmasi.

**Final Decision:** Pertahankan jabatan asisten, lokasi, tugas, dan daftar keterampilan. Hilangkan durasi sementara; `duration` dibuat opsional dan paragraf hanya dirender bila ada nilainya. About memperjelas urutan pekerjaan sebelum gelar dokter gigi.

**Implementation Status:** Diterapkan; angka dapat dikembalikan setelah dikonfirmasi tanpa perubahan komponen.

## 6. Klaim verifikasi

**Location:** Badge di header; `RightColumn.tsx`, `translations.ts`.

**Before:** Ikon centang dengan label `Verified profile` / `Profil terverifikasi`.

**Initial Proposal:** Pertahankan ikon sebagai dekorasi dan kosongkan alt.

**Reasoning:** (1) Tidak ditemukan pihak atau mekanisme verifikasi. (2) Dalam konteks tenaga kesehatan, centang dapat dipahami sebagai verifikasi kredensial.

**Initial Conclusion:** Jadikan ikon dekoratif untuk menjaga tampilan.

**Critical Review:** Menghapus teks aksesibel saja tetap menyampaikan klaim visual kepada pengunjung yang melihat ikon.

**Final Decision:** Hapus rendering badge dan string terjemahan yang tidak terpakai. Aset asli tetap tersedia. Perubahan visual terbatas pada penghilangan klaim tersebut; layout, warna, tipografi, dan animasi tetap.

**Implementation Status:** Diterapkan.

## 7. Deskripsi institusi

**Location:** `src/content/entities/rsgmp-baiturrahmah.ts`, `universitas-baiturrahmah.ts`.

**Before:** Tempat Sinta `menjalani pelatihan` / `menempuh pendidikan`.

**Initial Proposal:** Ganti seluruh identitas institusi dan jabatan menjadi tempat kerja profesional.

**Reasoning:** (1) Kala waktu perlu konsisten. (2) Universitas dan rumah sakit tetap relevan sebagai riwayat pendidikan.

**Initial Conclusion:** Perbarui relasi institusi terhadap status baru.

**Critical Review:** Institusi pendidikan tidak dapat dianggap tempat kerja aktif. Deskripsi ini berbahasa Indonesia pada registry bersama; memperkenalkan sistem locale entity baru di luar scope.

**Final Decision:** Gunakan `telah menyelesaikan pendidikan`, dengan relasi rumah sakit sebagai bagian dari program profesi. Pertahankan URL, logo, dan preview.

**Implementation Status:** Diterapkan. Entity descriptions tetap memakai arsitektur satu bahasa yang ada; teks mention yang tampil adalah nama institusi.

## 8. Kartu identitas 3D

**Location:** Tekstur tertanam di `public/Lanyard/card.glb`.

**Before:** Nama dengan S.KG, `Dental Professional Program Student`, `Baiturrahmah University`; logo rumah sakit pada sisi belakang.

**Initial Proposal:** Perbarui nama dan gelar, profesi, serta nama universitas; pertahankan komposisi.

**Reasoning:** (1) Teks tertanam tetap terlihat oleh pengunjung meskipun tidak ditemukan pencarian kode. (2) Identitas kartu dan profil harus sesuai.

**Initial Conclusion:** Perbarui teks kartu saja.

**Critical Review:** Logo rumah sakit pada kartu dapat menyerupai identitas pegawai. Tidak ada bukti bekerja di RSGMP setelah lulus; kartu adalah visual portofolio dengan relasi pendidikan, bukan kartu kredensial yang terverifikasi. Penggantian aset generatif memerlukan pemeriksaan visual karena tidak menjamin piksel lain identik.

**Final Decision:** Nama `drg. Dwi Sinta Maharani`, profesi `Dentist`, institusi `Universitas Baiturrahmah`; pertahankan model, fisika dan komposisi. Logo historis harus ditinjau pemilik bila kartu akan dipakai di luar konteks portofolio.

**Implementation Status:** Belum diterapkan. Percobaan edit aset menghasilkan perubahan foto, ukuran dan pola latar di luar scope; hasil tersebut ditolak. GLB asli dipertahankan. Penyelesaian presisi memerlukan sumber desain kartu yang dapat diedit; teks mahasiswa pada kartu tetap menjadi inkonsistensi yang diketahui.

## Audit lain dan batas scope

- Satu route `/`; tidak ada halaman layanan, footer, CMS, API konten, Open Graph eksplisit, atau JSON-LD yang perlu dimigrasikan.
- Kontak LinkedIn, Instagram, email dipertahankan; tidak menambahkan booking/konsultasi.
- Nama BEM tetap mengandung Student/Mahasiswa sebagai nama organisasi historis yang sah.
- Tidak menambah izin praktik, STR/SIP, spesialisasi, tempat praktik aktif, prosedur layanan, prestasi, atau pengalaman dokter pascalulus.
- Belum tersedia: tanggal kelulusan akademik, durasi asisten yang benar, informasi praktik, serta konfirmasi penggunaan logo rumah sakit pada kartu. Data ini tidak menghambat copy netral.
- Mode terang/gelap, locale cookie/provider, komponen rich mention, CSS, fisika dan animasi tidak diubah.
- `PROJECT_CONTEXT.md` semula menggambarkan commit awal dan tertinggal dari implementasi. Catatan status terbaru ditambahkan di awal agar tidak menghapus snapshot historis.

## Validasi

- `npm run lint`: lulus tanpa warning/error ESLint.
- `npx tsc --noEmit`: lulus.
- `npm run build`: lulus (Next.js 14.2.35). Peringatan nonblocking: database Browserslist sudah lama; tidak mengubah dependency di luar scope.
- `git diff --check`: lulus.
- Pemeriksaan source: tidak ada positioning mahasiswa aktif pada konten EN/ID; kata Student/Mahasiswa tersisa sebagai nama historis BEM.
- Tekstur asli GLB diperiksa secara visual setelah ekstraksi read-only. Teks mahasiswa tertanam masih ada dan dilaporkan sebagai pekerjaan tersisa.
- Pemeriksaan tampilan browser belum dapat dilakukan: server produksi tidak diizinkan membuka port lokal (`listen EPERM`), baik pada 0.0.0.0 maupun 127.0.0.1. Tidak mengklaim telah menguji wrapping, interaksi locale, dark/light mode, dan rendering WebGL di browser.

## File yang dimodifikasi

- `src/content/profile.ts`
- `src/content/profile.id.ts`
- `src/i18n/translations.ts`
- `src/component/RightColumn.tsx`
- `src/content/entities/rsgmp-baiturrahmah.ts`
- `src/content/entities/universitas-baiturrahmah.ts`
- `PROJECT_CONTEXT.md`
- `docs/content-transition.md` (laporan baru)

Tidak ada commit, push, atau deploy. Perubahan `.DS_Store` yang sudah ada sebelum tugas tidak disentuh. Cache type checking yang dihasilkan dikembalikan ke baseline.

## Rekomendasi lanjutan

1. Gunakan sumber desain kartu untuk mengganti gelar/nama dan label Student secara presisi, lalu ekspor kembali ke tekstur GLB. Tinjau konteks penggunaan logo rumah sakit.
2. Konfirmasi durasi pengalaman asisten sebelum menampilkan angkanya kembali.
3. Jalankan preview di lingkungan yang mengizinkan port lokal, periksa EN/ID pada lebar ponsel dan desktop, kedua tema, serta kartu 3D.

Definition of Done belum sepenuhnya terpenuhi karena teks Student dalam kartu 3D masih ada dan validasi browser belum terlaksana.
