import { EC2Client } from '@aws-sdk/client-ec2';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Ec2Service } from './ec2.service';

@Module({
  providers: [
    {
      provide: EC2Client,
      useFactory: (config: ConfigService) =>
        new EC2Client({
          region: config.getOrThrow<string>('AWS_REGION'),
          credentials: {
            accessKeyId: config.getOrThrow<string>('AWS_ACCESS_KEY_ID'),
            secretAccessKey: config.getOrThrow<string>('AWS_SECRET_ACCESS_KEY'),
          },
        }),
      inject: [ConfigService],
    },
    Ec2Service,
  ],
  exports: [EC2Client, Ec2Service],
})
export class Ec2Module {}
