# School Inventory API

RESTful API untuk mengelola inventaris sekolah, termasuk data barang, kategori, pengguna, peminjaman, pengembalian, dan aktivitas sistem.

## Teknologi

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Jest
- Supertest
- Swagger

## Fitur

- Registrasi dan login pengguna
- Autentikasi menggunakan JWT
- Role-based access control (Admin dan User)
- CRUD barang dan kategori
- Pencatatan aktivitas pengguna (Activity Log)
- Pengajuan dan verifikasi peminjaman barang
- Pengajuan dan verifikasi pengembalian barang
- Riwayat peminjaman dan pengembalian
- Filter, pencarian, sorting menggunakan parameter `sortBy` dan `order` (`asc` atau `desc`), serta pagination barang
- Filter Activity Log
- Validasi input menggunakan express-validator
- External Activity API dengan API Key
- Dokumentasi API menggunakan Swagger
- Automated testing menggunakan Jest dan Supertest

## Struktur Folder

```text
school-inventory-api/
├── api/
├── config/
├── controller/
├── middleware/
├── model/
├── route/
├── scripts/
├── service/
├── tests/
├── util/
├── validator/
├── .env.example
├── .gitignore
├── app.js
├── index.js
├── vercel.json
├── package.json
└── README.md
```

## Instalasi

Clone repository:

```bash
git clone https://github.com/r56749864-design/school-inventory-api.git
```

Masuk ke folder project:

```bash
cd school-inventory-api
```

Install dependencies:

```bash
npm install
```

## Konfigurasi Environment

Buat file `.env` di folder utama project dengan mengacu pada `.env.example`.

Variabel environment yang diperlukan:

- `PORT`
- `NODE_ENV`
- `MONGO_URI`
- `TEST_MONGO_URI`
- `JWT_SECRET`
- `EXTERNAL_API_KEY`
- `ADMIN_NAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Gunakan nilai konfigurasi milik sendiri. Jangan mengunggah file `.env` atau membagikan informasi rahasia ke repository publik.

## Database Seeding

Project menyediakan dua script untuk mengisi database.

### 1. Seed Data Barang dan Kategori

Script `scripts/seed.js` digunakan untuk mengisi database dengan data awal berupa 4 kategori dan 20 barang.

Jalankan menggunakan:

```bash
npm run seed
```

**Perhatian:** Script ini menghapus seluruh data barang (`Item`) dan kategori (`Category`) yang sudah ada sebelum memasukkan data baru. Gunakan hanya pada database development atau database khusus pengujian. Jangan jalankan pada database production yang berisi data penting.

### 2. Seed Admin

Script `scripts/seedAdmin.js` digunakan untuk membuat akun administrator atau mengubah akun yang sudah ada menjadi admin.

Pastikan variabel environment berikut sudah dikonfigurasi:

- `ADMIN_NAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Jalankan menggunakan:

```bash
npm run seed:admin
```

Script akan membuat akun admin baru jika email belum terdaftar, atau memperbarui role akun yang sudah ada menjadi `admin`.

Simpan kredensial administrator secara aman dan jangan membagikan password melalui repository publik.

## Menjalankan Aplikasi

Jalankan server lokal:

```bash
npm start
```

Server lokal berjalan pada:

```text
http://localhost:5000
```

## Akun Admin Demo

Akun administrator tersedia untuk keperluan pengujian endpoint khusus admin.

- Email: adminschoolinventory@gmail.com
- Password: (diberikan secara langsung kepada reviewer).

Akun admin memiliki akses untuk menguji pengelolaan barang dan kategori, verifikasi peminjaman, verifikasi pengembalian, serta Activity Log.

## API Documentation

Dokumentasi API tersedia melalui Swagger UI.

**Production (Vercel):**

- Swagger UI: https://school-inventory-api.vercel.app/api-docs/
- Swagger JSON: https://school-inventory-api.vercel.app/api-docs.json

**Local Development:**

http://localhost:5000/api-docs/

Swagger menyediakan dokumentasi endpoint, parameter, request body, response, dan fitur pengujian API.

## Testing

Jalankan automated test menggunakan:

```bash
npm test
```

Pengujian menggunakan Jest dan Supertest.

## Repository

GitHub:

https://github.com/r56749864-design/school-inventory-api

## Deployment

API telah di-deploy menggunakan Vercel.

Production API URL:

https://school-inventory-api.vercel.app

Swagger Documentation:

https://school-inventory-api.vercel.app/api-docs/