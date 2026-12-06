import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJadwalDto } from './dto/create-jadwal.dto';
import { UpdateJadwalDto } from './dto/update-jadwal.dto';
import { QueryJadwalDto } from './dto/query-jadwal.dto';

@Injectable()
export class JadwalService {
  constructor(private readonly prisma: PrismaService) {}

  /** GET /api/jadwal?page=&limit= */
  async findAll({ page, limit }: QueryJadwalDto) {
    const [data, total] = await this.prisma.$transaction([
      this.prisma.jadwal.findMany({
        skip: (page - 1) * limit,
        take: limit,
        orderBy: [{ hari: 'asc' }, { jamMulai: 'asc' }],
      }),
      this.prisma.jadwal.count(),
    ]);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /** GET /api/jadwal/:id */
  async findOne(id: number) {
    const jadwal = await this.prisma.jadwal.findUnique({ where: { id } });
    if (!jadwal) throw new NotFoundException(`Jadwal dengan id ${id} tidak ditemukan`);
    return jadwal;
  }

  /** POST /api/jadwal */
  async create(dto: CreateJadwalDto) {
    this.cekUrutanJam(dto.jamMulai, dto.jamSelesai);
    try {
      return await this.prisma.jadwal.create({ data: dto });
    } catch (e) {
      this.tanganiError(e, dto);
    }
  }

  /** PATCH /api/jadwal/:id */
  async update(id: number, dto: UpdateJadwalDto) {
    const lama = await this.findOne(id);
    this.cekUrutanJam(dto.jamMulai ?? lama.jamMulai, dto.jamSelesai ?? lama.jamSelesai);
    try {
      return await this.prisma.jadwal.update({ where: { id }, data: dto });
    } catch (e) {
      this.tanganiError(e, { ...lama, ...dto });
    }
  }

  /** DELETE /api/jadwal/:id */
  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.jadwal.delete({ where: { id } });
  }

  // ---------- helper ----------

  private cekUrutanJam(mulai: string, selesai: string) {
    if (mulai >= selesai) {
      throw new BadRequestException('jamSelesai harus lebih besar dari jamMulai');
    }
  }

  private tanganiError(e: unknown, data: { hari?: string; jamMulai?: string }): never {
    // P2002 = pelanggaran constraint @@unique([hari, jamMulai])
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
      throw new ConflictException(
        `Jadwal bentrok: sudah ada mata kuliah pada hari ${data.hari} jam ${data.jamMulai}`,
      );
    }
    throw e;
  }
}
