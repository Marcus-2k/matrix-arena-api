import { BackupResponseDto, KeyRequestDto } from '@dto/backup';
import { SshCommandResult } from '@lib/shared/ssh/ssh.service';
import { Controller, Delete, Get, Param, Post } from '@nestjs/common';
import {
  CreateBackupUseCase,
  DeleteBackupUseCase,
  GetDownloadUrlUseCase,
  ListBackupsUseCase,
} from '@use-cases/backup';

@Controller('backup')
export class BackupController {
  constructor(
    private readonly createBackupUseCase: CreateBackupUseCase,
    private readonly listBackupsUseCase: ListBackupsUseCase,
    private readonly getDownloadUrlUseCase: GetDownloadUrlUseCase,
    private readonly deleteBackupUseCase: DeleteBackupUseCase,
  ) {}

  @Get()
  public async listBackups(): Promise<BackupResponseDto[]> {
    return await this.listBackupsUseCase.execute();
  }

  @Get('download/:key')
  public async getDownloadUrl(@Param() data: KeyRequestDto): Promise<string> {
    return await this.getDownloadUrlUseCase.execute(data);
  }

  @Delete(':key')
  public async deleteBackup(
    @Param() data: KeyRequestDto,
  ): Promise<{ success: boolean }> {
    return await this.deleteBackupUseCase.execute(data);
  }

  @Post('create')
  public async createBackup(): Promise<SshCommandResult> {
    return await this.createBackupUseCase.execute();
  }
}
