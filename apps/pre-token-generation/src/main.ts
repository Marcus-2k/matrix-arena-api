import { NestFactory } from '@nestjs/core';
import { PreTokenGenerationModule } from './pre-token-generation.module';

async function bootstrap() {
  const app = await NestFactory.create(PreTokenGenerationModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
