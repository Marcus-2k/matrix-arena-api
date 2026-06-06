import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { KeyRequestDto } from '@dto/backup';
import { UseCase } from '@lib/shared/class';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GetDownloadUrlUseCase implements UseCase<KeyRequestDto, string> {
  private readonly bucket!: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly s3Client: S3Client,
  ) {
    this.bucket = this.configService.getOrThrow<string>('AWS_BACKUP_BACKET');
  }

  public async execute(data: KeyRequestDto): Promise<string> {
    return await getSignedUrl(
      this.s3Client,
      new GetObjectCommand({ Bucket: this.bucket, Key: data.key }),
    );
  }
}
