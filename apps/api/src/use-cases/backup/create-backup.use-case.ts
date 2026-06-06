import { SshCommandResult, SshService } from '@lib/shared/ssh/ssh.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CreateBackupUseCase {
  constructor(private readonly sshService: SshService) {}

  public async execute(): Promise<SshCommandResult> {
    const result = await this.sshService.execute(
      'bash /opt/matrix-arena-server/backup_server.sh',
    );

    return result;
  }
}
