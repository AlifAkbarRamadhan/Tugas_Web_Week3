# Back-End Halaman Profil — NestJS + Prisma + PostgreSQL

API jadwal kuliah untuk `profil.html`. Data jadwal disimpan di PostgreSQL (bukan array di memori).

## Struktur

```
backend/
├─ prisma/
│  ├─ schema.prisma        # model Jadwal + enum Hari + @@unique([hari, jamMulai])
│  ├─ seed.js              # isi awal jadwal kuliah
│  └─ migrations/          # dibuat otomatis oleh `prisma migrate dev`
└─ src/
   ├─ main.ts              # prefix /api, CORS, ValidationPipe, Swagger
   ├─ app.module.ts
   ├─ prisma/              # PrismaService (global)
   └─ jadwal/
      ├─ jadwal.module.ts
      ├─ jadwal.controller.ts
      ├─ jadwal.service.ts # baca/tulis lewat Prisma
      └─ dto/              # CreateJadwalDto, UpdateJadwalDto, QueryJadwalDto
```

## Cara menjalankan

1. Buat database di PostgreSQL (pgAdmin → Databases → Create → `profil_db`), atau:
   ```
   "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE profil_db;"
   ```
2. Salin `.env.example` menjadi `.env`, isi password PostgreSQL Anda.
3. Instal dependensi: `npm install`
4. Migrasi + generate client:
   ```
   npx prisma migrate dev --name init
   npx prisma generate
   ```
5. (Opsional) isi data awal: `npx prisma db seed`
6. Jalankan server: `npm run start:dev`
7. Buka:
   - Swagger UI: http://localhost:3000/api/docs
   - Prisma Studio: `npx prisma studio` → http://localhost:5555
   - `profil.html` (jadwal otomatis dimuat dari API)

## Endpoint

| Method | Path | Keterangan | Status |
|---|---|---|---|
| GET | `/api/jadwal?page=1&limit=10` | Daftar jadwal + `meta` pagination | 200, 400 (page/limit salah) |
| GET | `/api/jadwal/:id` | Detail | 200, 404 |
| POST | `/api/jadwal` | Tambah jadwal | 201, 400 (validasi), 409 (bentrok) |
| PATCH | `/api/jadwal/:id` | Ubah sebagian | 200, 400, 404, 409 |
| DELETE | `/api/jadwal/:id` | Hapus | 200, 404 |

### Contoh body POST
```json
{
  "hari": "SABTU",
  "jamMulai": "08:00",
  "jamSelesai": "10:00",
  "mataKuliah": "Basis Data Lanjut",
  "ruang": "KTT1.10"
}
```

### Contoh data yang DITOLAK server
- **400 Bad Request**: format jam salah / hari tidak valid
  ```json
  { "hari": "MINGGU", "jamMulai": "7.30", "jamSelesai": "10:30", "mataKuliah": "Tes", "ruang": "X" }
  ```
- **409 Conflict**: bentrok dengan jadwal yang sudah ada (hari + jamMulai sama)
  ```json
  { "hari": "SENIN", "jamMulai": "07:30", "jamSelesai": "09:00", "mataKuliah": "Tes Bentrok", "ruang": "X" }
  ```

## Pengumpulan
Kumpulkan folder proyek **tanpa `node_modules`** (dan tanpa `dist`), sertakan folder `prisma/migrations`.
