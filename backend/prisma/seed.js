// Mengisi tabel jadwal dengan jadwal kuliah dari profil.html
// Jalankan: npx prisma db seed
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const jadwal = [
  { hari: 'SENIN',  jamMulai: '07:30', jamSelesai: '10:30', mataKuliah: 'Penjaminan Mutu Perangkat Lunak', ruang: 'B-CLS-101' },
  { hari: 'SENIN',  jamMulai: '10:30', jamSelesai: '13:30', mataKuliah: 'Manajemen Proyek', ruang: 'KTT1.17' },
  { hari: 'SENIN',  jamMulai: '15:30', jamSelesai: '18:30', mataKuliah: 'Perancangan dan Pemrograman Web', ruang: 'Sweng Lab.' },
  { hari: 'SELASA', jamMulai: '10:30', jamSelesai: '13:30', mataKuliah: 'Pemrograman Perangkat Bergerak', ruang: 'Datai Lab.' },
  { hari: 'SELASA', jamMulai: '14:30', jamSelesai: '17:30', mataKuliah: 'Perancangan dan Pemrograman Web', ruang: 'KTT1.17' },
  { hari: 'RABU',   jamMulai: '08:30', jamSelesai: '10:30', mataKuliah: 'Wawasan Global TIK', ruang: 'KTT1.16' },
  { hari: 'RABU',   jamMulai: '15:30', jamSelesai: '17:30', mataKuliah: 'Kewirausahaan', ruang: 'KTT A-1.06' },
  { hari: 'KAMIS',  jamMulai: '07:30', jamSelesai: '10:30', mataKuliah: 'Pengalaman Pengguna (UX)', ruang: 'KTT1.17' },
  { hari: 'KAMIS',  jamMulai: '12:30', jamSelesai: '15:30', mataKuliah: 'Pemrograman Perangkat Bergerak', ruang: 'KTT1.09' },
  { hari: 'KAMIS',  jamMulai: '15:30', jamSelesai: '17:30', mataKuliah: 'Teknologi Perangkat Lunak untuk Masyarakat', ruang: 'KTT1.20' },
  { hari: 'JUMAT',  jamMulai: '09:30', jamSelesai: '11:30', mataKuliah: 'Kewarganegaraan', ruang: 'KTT1.08' },
];

async function main() {
  for (const j of jadwal) {
    // upsert -> aman dijalankan berulang kali (tidak dobel / tidak error bentrok)
    await prisma.jadwal.upsert({
      where: { hari_jamMulai: { hari: j.hari, jamMulai: j.jamMulai } },
      update: j,
      create: j,
    });
  }
  console.log(`Seed selesai: ${jadwal.length} jadwal.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
