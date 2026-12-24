# Intan Nur Annisa — Personal Portfolio

Website personal portfolio statis milik **Intan Nur Annisa** (D4 Teknologi Rekayasa Perangkat Lunak, Politeknik Negeri Banyuwangi) untuk kebutuhan melamar magang di bidang IT.

Dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript tanpa backend atau framework sehingga ringan dan kompatibel penuh dengan **GitHub Pages**.

---

## Menjalankan di VS Code

1. Buka folder proyek ini di VS Code.
2. Pastikan ekstensi **Live Server** sudah terpasang.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Website akan terbuka secara otomatis di browser.

---

## Struktur Folder

```text
Portfolioo/
├── index.html
├── about.html
├── skills.html
├── projects.html
├── experience.html
├── learning.html
├── contact.html
│
├── project-detail/
│   ├── tefa.html
│   ├── sinklus.html
│   └── spk-knn.html
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
│
├── js/
│   ├── components.js
│   └── main.js
│
├── assets/
│   ├── images/
│   │   ├── profile.jpeg
│   │   ├── about-photo.jpg
│   │   ├── tefa-cover.jpg
│   │   ├── tefa-dashboard.png
│   │   ├── tefa-penjualan.png
│   │   ├── sinklus-cover.png
│   │   ├── sinklus-dashboard.png
│   │   ├── sinklus-pasien.png
│   │   ├── spk-cover.png
│   │   └── spk-result.png
│   │
│   ├── icons/
│   │   └── favicon.svg
│   │
│   └── documents/
│       └── cv-intan.pdf
│
└── README.md
```

---

## Aset Gambar & CV

Seluruh file foto, screenshot proyek, dan CV PDF sudah tersedia di folder `assets/`. Nama file yang digunakan saat ini adalah:

| File | Kegunaan |
|------|----------|
| `assets/images/profile.jpeg` | Foto profil utama di halaman Home |
| `assets/images/about-photo.jpg` | Foto aktivitas perkuliahan di halaman About (sudah dioptimasi) |
| `assets/images/tefa-cover.jpg` | Cover / halaman login proyek TEFA Javanica Roastery (sudah dioptimasi) |
| `assets/images/tefa-dashboard.png` | Screenshot dashboard PIC proyek TEFA Javanica Roastery |
| `assets/images/tefa-penjualan.png` | Screenshot Modul Penjualan (Pre-Order) proyek TEFA Javanica Roastery |
| `assets/images/sinklus-cover.png` | Cover / halaman utama proyek SINKLUS |
| `assets/images/sinklus-dashboard.png` | Screenshot dashboard administrator SINKLUS |
| `assets/images/sinklus-pasien.png` | Screenshot Dashboard Pasien SINKLUS (bagian bar hitam browser sudah di-crop) |
| `assets/images/spk-cover.png` | Tampilan input profil & pengaturan K pada SPK KNN |
| `assets/images/spk-result.png` | Screenshot hasil klasifikasi & tetangga terdekat SPK KNN |
| `assets/documents/cv-intan.pdf` | File CV yang terhubung ke tombol **Download CV** |

Jika suatu saat ada gambar yang dipindahkan atau belum tersedia, sistem akan menampilkan placeholder berwarna soft pink secara otomatis agar tata letak tetap rapi.

---

## Bagian yang Perlu Diperiksa / Dilengkapi Sebelum Deploy

1. **Verifikasi alamat email di `contact.html`**:
   Pada teks sebelumnya tertulis `intanannisa2210@gmal.com`, yang telah diperbaiki menjadi `intanannisa2210@gmail.com`. Mohon pastikan alamat email tersebut benar.
2. **Kontribusi pribadi di `project-detail/`**:
   Bagian **Kontribusi Pribadi** di `tefa.html` (Modul Penjualan / Pre-Order) dan `sinklus.html` (Dashboard Pasien / User Eksternal) sudah diisi. Silakan tinjau atau sesuaikan kembali jika ada tambahan. *(Proyek `spk-knn.html` merupakan proyek individu sehingga tidak memerlukan bagian Kontribusi Pribadi.)*
3. **Teknologi spesifik proyek (opsional)**:
   Pada bagian aside di `tefa.html` dan `sinklus.html`, Anda dapat menambahkan nama bahasa/framework/database yang digunakan setelah dipastikan (misalnya PHP, Laravel, atau MySQL).

---

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misalnya `portfolio-intan`).
2. Unggah seluruh isi folder proyek ke repository tersebut (pastikan `index.html` berada di root repository).
3. Masuk ke tab **Settings → Pages**.
4. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**.
5. Pilih branch `main` (atau branch utama Anda) dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu beberapa saat hingga GitHub Pages menampilkan URL publik portofolio Anda.

> **Penting:** Pastikan kapitalisasi nama file dan ekstensi pada repository GitHub sama persis dengan referensi di HTML (misalnya `profile.jpeg`, `about-photo.jpg`, `tefa-cover.jpg`), karena GitHub Pages bersifat *case-sensitive*.
