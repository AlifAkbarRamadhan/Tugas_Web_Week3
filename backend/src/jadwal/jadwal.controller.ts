import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiBadRequestResponse, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { JadwalService } from './jadwal.service';
import { CreateJadwalDto } from './dto/create-jadwal.dto';
import { UpdateJadwalDto } from './dto/update-jadwal.dto';
import { QueryJadwalDto } from './dto/query-jadwal.dto';

@ApiTags('jadwal')
@Controller('jadwal')
export class JadwalController {
  constructor(private readonly jadwalService: JadwalService) {}

  @Get()
  @ApiOkResponse({ description: 'Daftar jadwal dengan pagination (data + meta)' })
  @ApiBadRequestResponse({ description: 'page / limit tidak valid' })
  findAll(@Query() query: QueryJadwalDto) {
    return this.jadwalService.findAll(query);
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Detail satu jadwal' })
  @ApiNotFoundResponse({ description: 'Jadwal tidak ditemukan' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jadwalService.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ description: 'Jadwal berhasil dibuat' })
  @ApiBadRequestResponse({ description: 'Data tidak valid (validasi DTO gagal)' })
  @ApiConflictResponse({ description: 'Jadwal bentrok (hari + jamMulai sudah ada)' })
  create(@Body() dto: CreateJadwalDto) {
    return this.jadwalService.create(dto);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Jadwal berhasil diperbarui' })
  @ApiNotFoundResponse({ description: 'Jadwal tidak ditemukan' })
  @ApiConflictResponse({ description: 'Jadwal bentrok' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateJadwalDto) {
    return this.jadwalService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOkResponse({ description: 'Jadwal berhasil dihapus' })
  @ApiNotFoundResponse({ description: 'Jadwal tidak ditemukan' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.jadwalService.remove(id);
  }
}
