import { NestFactory } from '@nestjs/core';
import { ApiModule } from './api.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiModule);

  // const configService = app.get(ConfigService);

  // const port = configService.get<number>('PORT', 3000);

  await app.listen(3000);
}

bootstrap();
