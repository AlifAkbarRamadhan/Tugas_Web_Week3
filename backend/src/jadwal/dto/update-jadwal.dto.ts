import { PartialType } from '@nestjs/swagger';
import { CreateJadwalDto } from './create-jadwal.dto';

// Semua field menjadi opsional untuk PATCH
export class UpdateJadwalDto extends PartialType(CreateJadwalDto) {}
