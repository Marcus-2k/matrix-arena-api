import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UseCaseModule } from './use-cases/use-case.module';

import { BackupController } from './controllers/backup.controller';

const controllers = [BackupController];

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UseCaseModule,
  ],
  controllers: controllers,
  providers: [],
  exports: [],
})
export class AppModule {}
