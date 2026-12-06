import { ApiProperty } from '@nestjs/swagger';
import { Hari } from '@prisma/client';
import { IsEnum, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';

const JAM_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/; // format HH:MM 24 jam

export class CreateJadwalDto {
  @ApiProperty({ enum: Hari, example: Hari.SENIN })
  @IsEnum(Hari, { message: 'hari harus salah satu dari: ' + Object.values(Hari).join(', ') })
  hari!: Hari;

  @ApiProperty({ example: '07:30', description: 'Format HH:MM (24 jam)' })
  @Matches(JAM_REGEX, { message: 'jamMulai harus berformat HH:MM, contoh 07:30' })
  jamMulai!: string;

  @ApiProperty({ example: '10:30', description: 'Format HH:MM (24 jam)' })
  @Matches(JAM_REGEX, { message: 'jamSelesai harus berformat HH:MM, contoh 10:30' })
  jamSelesai!: string;

  @ApiProperty({ example: 'Perancangan dan Pemrograman Web', maxLength: 100 })
  @IsString()
  @IsNotEmpty({ message: 'mataKuliah tidak boleh kosong' })
  @MaxLength(100)
  mataKuliah!: string;

  @ApiProperty({ example: 'KTT1.17', maxLength: 30 })
  @IsString()
  @IsNotEmpty({ message: 'ruang tidak boleh kosong' })
  @MaxLength(30)
  ruang!: string;
}
