import { Module } from '@nestjs/common';
import { BackupModule } from './backup/backup.module';

const modules = [BackupModule];

@Module({
  imports: modules,
  exports: modules,
})
export class UseCaseModule {}
