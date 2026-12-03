# Catatan Rilis

## v1.4.0 — Revisi Validasi Dr. Nurgan Tadeko (3 Desember 2026)

Revisi berdasarkan lembar validasi ahli materi, ahli media, dan angket oleh Dr. Nurgan Tadeko, S.Pd., M.Pd. (2 Desember 2026; penilaian atas v1.1–v1.2). Beberapa butir (galat RK4 proton, kasus ekstrem, paket A/B setara) sudah diselesaikan di v1.3.0.

**Media**
- **1 (34–36) Interaksi penemuan:** panel *Bandingkan Kondisi* (simpan hingga 4 kondisi, rasio T terhadap acuan) dan daftar *pertanyaan penemuan* hubungan antarvariabel.
- **2 (18–19, 27) Visual:** panel klasik dan kuantum dibagi menjadi pita terpisah dengan skala sendiri (diagram energi dalam eV, Re ψ, |ψ|²); panel klasik menampilkan lintasan pasti dan peluang klasik. Sumbu x tetap (−1,5 sampai 3,5 nm), sehingga **lebar penghalang pada animasi mengikuti penggeser**.
- **3 (41–42) Teori:** *Ringkasan Inti* di awal halaman Teori; **Eksplorasi STM interaktif** (celah d dan fungsi kerja φ, arus relatif digambar langsung).
- **4 (34–35) Aliran partikel:** diberi label *ilustrasi statistik*, bukan lintasan elektron atau data eksperimen.
- **5 (5, 7, 27) Verifikasi:** hasil lama dikosongkan saat parameter berubah; setiap uji bernomor dan berstempel waktu.

**Materi**
- **1 (3, 38–39):** soal ke-14 tiap paket meminta *alasan* perubahan T (A: lebar a, B: tinggi V₀); **Tugas 5 Prediksi–Amati–Jelaskan** (pengaruh massa).
- **2 (19, 21, 23):** pada E = V₀, ΔT ditulis “— (ambang)” dengan catatan penjelasan; CSV T(E) memuat kolom log₁₀T dan menandai baris ambang.
- **3 (24–25, 29–30):** pemisahan skala energi, ψ, dan |ψ|²; aliran partikel dijelaskan sebagai ilustrasi statistik.
- **4 (31–36):** catatan *model dan kenyataan*: penghalang persegi vs penghalang Coulomb (∝ 1/r) pada peluruhan alfa dan fusi, beserta faktor Gamow.

## v1.3.0 — Revisi Hasil Validasi Ahli (2 Desember 2026)

Revisi berdasarkan lembar validasi ahli materi dan ahli media (Dr. Rida SN Mahmudah, M.Si., 1 Desember 2026).

**Ahli materi**
- **Butir 21 (kritis):** integrasi RK4 adaptif (h·max(κ, k′, k) ≤ 0,002; N = 4.000–200.000). Galat analitik–numerik kini < 10⁻⁶ untuk bawaan, muon (1,7×10⁻¹¹), proton (5,0×10⁻¹¹), a = 2 nm, dan kasus ekstrem. Kriteria kontinuitas di E = V₀ memakai selisih relatif 10⁻¹² dan lulus pada semua kasus. Kartu Beranda mencantumkan batas κa ≤ 300.
- **Butir 3:** soal ke-13 penerapan pada tiap paket (STM, memori flash) dan Tugas 4 (kepekaan arus STM).
- **Butir 40, 42, 43:** pasangan soal 3, 7, 8, 10, 12 paket A–B disetarakan bentuk dan tingkat kognitifnya; pengecoh A5, A8, A10 diganti miskonsepsi nyata; rumusan B2 diperbaiki.
- **Butir 1:** label Sub-CPMK (turunan CPMK 2, Blok 2).
- **Butir 9:** lipatan “Turunan singkat” (empat persamaan sambungan → t → T).
- **Butir 16:** keterangan R = 1 − T dan rujukan ke halaman Verifikasi.
- **Butir 18, 46:** koma desimal, pangkat sepuluh dengan superskrip, T dalam persen pada Simulasi dan Verifikasi; istilah peramban dan penggeser.
- **Butir 28:** penanda bila kurva T(m) atau T(a) berada di bawah batas sumbu.
- **Butir 29:** tombol 2.000 partikel dan galat baku binomial √(T(1 − T)/N).
- **Butir 34, 35:** penjelasan memori flash (Fowler–Nordheim, penghalang segitiga), dioda terowongan (doping tinggi), dan fusi Matahari (titik balik ≈ 1.440 fm, ekor Maxwell–Boltzmann, puncak Gamow).
- **Butir 50:** rujukan bernomor di dalam teks; tambahan Lenzlinger & Snow (1969), Krane (1988), Adelberger dkk. (2011).

**Ahli media**
- **Butir 5 (kritis):** energi dengan κa > 300 ditandai “di luar jangkauan numerik” dan hanya menampilkan log₁₀ T analitik; tidak ada lagi NaN.
- **Butir 4:** halaman Teori, Verifikasi, dan Tim pas pada lebar 375 px.
- **Butir 7:** uji verifikasi diulang otomatis bila V₀, a, atau m berubah; parameter uji ditampilkan di atas hasil.
- **Butir 8:** CSV T(E) tanpa baris komentar, parameter sebagai kolom, nama berkas bertanggal.
- **Butir 17:** legenda berkotak dan tidak menimpa kurva; sumbu memakai 10ⁿ; label “T kuantum − T klasik”.
- **Butir 22, 24, 26:** tombol menu menampilkan nama halaman aktif; tautan, “Lewati ke konten”, dan tombol tutup minimal 44 px.
- **Butir 25:** isian angka (menerima koma) berpasangan dengan setiap penggeser.
- **Butir 21, 37, 39:** pemberitahuan versi di atas dan hilang sendiri; pesan sebaris menggantikan kotak dialog; umpan balik tugas disertai langkah penyelesaian.
- **Butir 30, 31:** kontras teks sekunder, tanda ✓, dan label tombol bergradasi ≥ 4,5 : 1 (terukur minimum 4,59 terang dan 5,80 gelap).

## v1.2.0 — Tindak Lanjut Masukan Dosen (30 November 2026)

Perbaikan situs berdasarkan *Lembar Masukan Tindak Lanjut J1 Q-Tunnel Lab v1.1.0* (Dr. Rida SN Mahmudah, M.Si.).

- **3.1 Paket soal paralel:** Pretes memakai paket A dan Postes memakai paket B (masing-masing 12 soal; soal ke-n mengukur indikator yang sama). Kunci dan pembahasan tidak ditampilkan pada Pretes dan Postes, hanya pada Latihan (paket A).
- **3.2 Aturan data:** kolom `percobaan_ke` dan `dihitung` (1 = percobaan pertama) pada CSV kuis dan tugas; peringatan bila kode sudah pernah mengerjakan pretes/postes; berkas CSV hanya berisi data kode responden aktif dengan nama `qtunnel_<jenis>_<kode>_<tanggal>.csv`; pengingat sebelum menutup halaman bila data belum diunduh; catatan privasi (data hanya di peramban).
- **3.4 Istilah:** “Skenario terpandu” dipakai di seluruh situs.
- **3.5 Target sentuh ≥ 44 × 44 px:** tombol tema, status Python, “Apa yang baru?”, kotak centang (label dapat diketuk), slider, tombol skenario dan tombol kecil.
- **3.6 Kontras ≥ 4,5 : 1** pada keempat tema (terukur minimum 4,59 terang, 5,80 gelap, 4,91 biru, 5,23 klasik). Ikon tombol tema tidak lagi mewarisi warna tema lain; tautan memakai warna tema.
- **Perbaikan kecil:** header tabel Verifikasi menulis “E (eV)”; T yang sangat kecil ditampilkan sebagai log₁₀ T (contoh ≈ −1731,2), bukan mantisa persen.

## v1.1.0 — Revisi Masukan Dosen Pengampu (27 November 2026)

Revisi situs berdasarkan *Lembar Masukan Dosen Pengampu, Luaran Proyek J1* (Dr. Rida SN Mahmudah, M.Si.), temuan T1–T10.

### Baru
- **Python aktif di situs publik (T1).** Verifikasi Python berjalan langsung di browser memakai Pyodide (NumPy + Matplotlib) dengan kode `server/physics.py` yang sama; tidak perlu server. Server Flask lokal tetap dipakai bila tersedia. Pesan perintah untuk pengembang tidak lagi tampil.
- **Tujuan pembelajaran (T4):** CPMK, enam indikator ketercapaian, prasyarat, dan perkiraan waktu belajar di halaman Teori.
- **Rujukan (T4):** tujuh sumber (Griffiths & Schroeter 2018; Serway dkk. 2005; Krane 2012; Binnig dkk. 1982; Gamow 1928; Esaki 1958; McKagan dkk. 2008).
- **Penerapan nyata dijelaskan (T3):** STM, peluruhan alfa, memori flash/dioda terowongan, dan fusi di Matahari, masing-masing dengan kaitan ke κ dan lebar penghalang serta tombol “Coba di simulasi”.
- **Kuis baru (T2):** 12 soal (tambahan soal E > V₀, massa, energi partikel setelah menembus, tinggi penghalang, |ψ|² setelah penghalang), pengecoh dari miskonsepsi umum, urutan soal dan opsi diacak, mode Latihan/Pretes/Postes, skor tersimpan per kode responden dan dapat diunduh (CSV).
- **Menu Tugas (T10):** tiga tugas terstruktur (menentukan T, energi resonansi pertama, elektron vs proton) yang mencatat jawaban, ketepatan, waktu, jumlah percobaan, perangkat, dan peramban; dapat diunduh (CSV).
- **Tooltip** pada setiap kontrol simulasi (lembar ahli media butir 19).
- **Catatan pembaruan** di footer (versi dan “Apa yang baru?”).

### Perbaikan
- **T sangat kecil (T5):** tidak lagi dibulatkan menjadi “0 %”; dihitung sebagai log₁₀ T dan ditampilkan dalam pangkat sepuluh (contoh: m = 3162 mₑ, V₀ = 12 eV, a = 2 nm, E = 0,05 eV → T ≈ 5,49×10⁻¹⁷³⁰ %), disertai catatan. Animasi ψ tidak lagi galat pada κa ekstrem. Kriteria verifikasi ke-9 ditambahkan.
- **Verifikasi (T6):** uji JavaScript berjalan otomatis saat halaman dibuka; daftar kriteria dicantumkan di halaman.
- **Teori (T7):** solusi untuk E < V₀ (k′ = iκ) dan batas keberlakuan kuantitatif pers. (5).
- **Bahasa (T9):** nama fitur dalam bahasa Indonesia; jumlah fitur di beranda menjadi 6; rujukan “Lampiran proposal” diganti daftar kriteria.
- **Ponsel (T8):** tombol Menu menampilkan semua menu tanpa geser; target sentuh minimal 44 piksel.
- **Aksesibilitas:** kontras teks tema terang ≥ 4,5 : 1, fokus papan ketik terlihat, tautan “Lewati ke konten”, label pada kanvas.
- Mesin Python: integrasi RK4 tervektorisasi (verifikasi ±0,35 s), fungsi `log10_transmission`.
- `tools/build_dist.py` untuk membuat `dist/index.html` satu file secara otomatis.

## v1.0.0 — Prototipe Q-Tunnel Lab (14 November 2026)

Rilis pertama **Quantum Tunneling Interactive Lab**, laboratorium virtual berbasis web untuk visualisasi transmisi partikel melalui penghalang potensial persegi satu dimensi. Rilis ini adalah luaran **Pekan 12–13**: notebook Python verifikasi dan prototipe aplikasi web.

**Kelompok 7 · Proyek Fisika Kuantum · Jalur J1 (Simulasi & Media)**
Ernauli Br. Haloho (koordinator) · Heny Asvarinda (penulis/editor) · Dila Badiro (analis-programmer)

### Fitur aplikasi web
- **Interactive Parameter Control**: energi partikel E, tinggi V₀, lebar a, dan massa (elektron, muon, proton, kustom)
- **Dual Physics Visualization**: panel mekanika klasik dan kuantum berdampingan (Re ψ beranimasi, |ψ|²)
- **Transmission Comparison**: T klasik, T kuantum, ΔT, dan simulasi aliran partikel Monte Carlo
- **Classical Limit Explorer**: grafik T(m) dan T(a), termasuk osilasi resonansi
- **Learning Scenarios**: 8 skenario terpandu (E < V₀, E = V₀, E > V₀, resonansi, penghalang tipis/tebal, muon, proton)
- Grafik analisis T(E), R(E), T(a), |ΔT|, dan ekspor CSV
- Halaman Teori (KaTeX), Verifikasi, Kuis 8 soal, dan profil Tim
- 4 mode tampilan: terang, gelap, biru, klasik

### Mesin perhitungan
- JavaScript: solusi analitik pers. (2)–(4), fungsi gelombang kompleks, integrasi RK4
- Python (NumPy + Flask): acuan kebenaran, API `/api/verify` dengan grafik Matplotlib
- Notebook `notebook/Verifikasi_QTunnel_Pekan12.ipynb` beserta grafik dan tabel CSV

### Hasil verifikasi fisika (9/9 lulus)
| Kriteria | Hasil |
|---|---|
| Kekekalan probabilitas T + R = 1 | ✓ galat ≈ 10⁻¹⁵ |
| Analitik vs numerik RK4 | ✓ galat relatif ≈ 10⁻⁹ (target < 10⁻⁶) |
| Analitik vs matriks transfer | ✓ |
| Kontinuitas di E = V₀ | ✓ |
| Penghalang tipis a → 0 ⇒ T → 1 | ✓ |
| Penghalang tebal sesuai pers. (5) | ✓ |
| Resonansi T = 1 saat k′a = nπ | ✓ |
| Massa besar → mendekati klasik | ✓ |
| Contoh proposal (e⁻, V₀ = 5 eV, a = 0,4 nm, E = 3 eV) | ✓ κa = 2,898, T = 1,1605 % |

### Berkas rilis
- `index.html` (dari folder `dist/`): versi satu file, siap diunggah ke hosting apa pun
- Kode sumber lengkap (ZIP / TAR.GZ) dibuat otomatis oleh GitHub

### Selanjutnya
- Pekan 14: validasi ahli materi dan media, revisi, uji coba terbatas pada mahasiswa
