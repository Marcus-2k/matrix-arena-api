import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client, ConnectConfig } from 'ssh2';

export interface SshCommandResult {
  stdout: string[];
  stderr: string;
  code: number;
}

@Injectable()
export class SshService {
  private readonly logger = new Logger(SshService.name);

  constructor(private readonly configService: ConfigService) {}

  private getConnectConfig(): ConnectConfig {
    return {
      host: this.configService.getOrThrow<string>('EC2_HOST'),
      port: 22,
      username: this.configService.getOrThrow<string>('EC2_USER'),
      privateKey: this.configService
        .getOrThrow<string>('EC2_SSH_KEY')
        .replace(/\\n/g, '\n'),
    };
  }

  execute(command: string): Promise<SshCommandResult> {
    return new Promise((resolve, reject) => {
      const client = new Client();
      const stdout: string[] = [];
      let stderr = '';

      client
        .on('ready', () => {
          this.logger.log(`SSH connected, running: ${command}`);

          client.exec(command, (err, stream) => {
            if (err) {
              client.end();
              return reject(err);
            }

            stream
              .on('close', (code: number) => {
                client.end();
                resolve({ stdout, stderr, code });
              })
              .on('data', (data: Buffer) => {
                stdout.push(data.toString());
              })
              .stderr.on('data', (data: Buffer) => {
                stderr += data.toString();
              });
          });
        })
        .on('error', (err) => {
          this.logger.error(`SSH error: ${err.message}`);
          reject(err);
        })
        .connect(this.getConnectConfig());
    });
  }
}
