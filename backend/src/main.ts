import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Semua endpoint diawali /api  -> contoh: GET /api/jadwal
  app.setGlobalPrefix('api');

  // Izinkan profil.html (dibuka dari file:// atau Live Server) memanggil API
  app.enableCors();

  // Validasi otomatis berdasarkan DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // buang properti yang tidak ada di DTO
      forbidNonWhitelisted: true, // tolak request jika ada properti asing
      transform: true, // ubah query string "2" -> number 2
    }),
  );

  // Swagger UI -> http://localhost:3000/api/docs
  const config = new DocumentBuilder()
    .setTitle('API Jadwal Kuliah')
    .setDescription('Back-end halaman profil: NestJS + Prisma + PostgreSQL')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
  console.log(`API berjalan di  http://localhost:${port}/api/jadwal`);
  console.log(`Swagger UI di    http://localhost:${port}/api/docs`);
}
bootstrap();
