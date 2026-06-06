import { S3Module, SshModule } from '@lib/shared';
import { Ec2Module } from '@lib/shared/ec2/ec2.module';
import { Module } from '@nestjs/common';
import { CreateBackupUseCase } from './create-backup.use-case';
import { DeleteBackupUseCase } from './delete.use-case';
import { GetDownloadUrlUseCase } from './get-download-url.use-case';
import { ListBackupsUseCase } from './list-backups.use-case';

const useCases = [
  CreateBackupUseCase,
  ListBackupsUseCase,
  GetDownloadUrlUseCase,
  DeleteBackupUseCase,
];

@Module({
  imports: [SshModule, S3Module, Ec2Module],
  providers: useCases,
  exports: useCases,
})
export class BackupModule {}
