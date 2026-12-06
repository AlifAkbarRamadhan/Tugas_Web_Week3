-- CreateEnum
CREATE TYPE "Hari" AS ENUM ('SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU');

-- CreateTable
CREATE TABLE "jadwal" (
    "id" SERIAL NOT NULL,
    "hari" "Hari" NOT NULL,
    "jam_mulai" CHAR(5) NOT NULL,
    "jam_selesai" CHAR(5) NOT NULL,
    "mata_kuliah" VARCHAR(100) NOT NULL,
    "ruang" VARCHAR(30) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "jadwal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "jadwal_hari_jam_mulai_key" ON "jadwal"("hari", "jam_mulai");
