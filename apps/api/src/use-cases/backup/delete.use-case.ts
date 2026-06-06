import { DeleteObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { KeyRequestDto } from '@dto/backup';
import { UseCase } from '@lib/shared/class';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DeleteBackupUseCase implements UseCase<
  KeyRequestDto,
  { success: boolean }
> {
  private readonly bucket!: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly s3Client: S3Client,
  ) {
    this.bucket = this.configService.getOrThrow<string>('AWS_BACKUP_BACKET');
  }

  public async execute(data: KeyRequestDto): Promise<{ success: boolean }> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucket,
      Key: data.key,
    });

    await this.s3Client.send(command);

    return { success: true };
  }
}
