import { ListObjectsV2Command, S3Client } from '@aws-sdk/client-s3';
import { BackupResponseDto } from '@dto/backup';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ListBackupsUseCase {
  private readonly bucket!: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly s3Client: S3Client,
  ) {
    this.bucket = this.configService.getOrThrow<string>('AWS_BACKUP_BACKET');
  }

  async execute(): Promise<BackupResponseDto[]> {
    const command = new ListObjectsV2Command({ Bucket: this.bucket });
    const response = await this.s3Client.send(command);

    const result = (response.Contents ?? [])
      .filter((obj) => obj.Key && obj.Key.endsWith('.tar.gz'))
      .map((obj) => ({
        key: obj.Key!,
        size: obj.Size ?? 0,
        lastModified: obj.LastModified ?? new Date(),
      }))
      .sort((a, b) => b.lastModified.getTime() - a.lastModified.getTime());

    return result;
  }
}
