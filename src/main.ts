import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();//isso serve para fazer a liberação do navegador
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
