import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { JadwalModule } from './jadwal/jadwal.module';

@Module({
  imports: [PrismaModule, JadwalModule],
})
export class AppModule {}
