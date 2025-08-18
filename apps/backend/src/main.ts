import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  // Crea una instancia de la app con el módulo raíz
  const app = await NestFactory.create(AppModule);

  // Habilita CORS para permitir peticiones desde otros dominios (frontend)
  app.enableCors();

  // Pipes globales para validar y transformar los datos de entrada
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Define el puerto de ejecución, con fallback a 3000
  const port = Number(process.env.BACKEND_PORT || 3000);

  // Inicia el servidor
  await app.listen(port);
  console.log(`✅ Backend running on http://localhost:${port}`);
}
bootstrap();
