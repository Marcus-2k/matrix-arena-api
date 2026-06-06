import {
  DescribeInstancesCommand,
  EC2Client,
  StartInstancesCommand,
  StopInstancesCommand,
} from '@aws-sdk/client-ec2';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export type InstanceState =
  | 'running'
  | 'stopped'
  | 'pending'
  | 'stopping'
  | 'unknown';

export interface InstanceStatus {
  instanceId: string;
  state: InstanceState;
  publicIp: string | null;
}

@Injectable()
export class Ec2Service {
  private readonly logger = new Logger(Ec2Service.name);
  private readonly client: EC2Client;
  private readonly tagName: string;
  private instanceId!: string;

  constructor(private readonly configService: ConfigService) {
    this.client = new EC2Client({
      region: this.configService.getOrThrow<string>('AWS_REGION'),
      credentials: {
        accessKeyId: this.configService.getOrThrow<string>('AWS_ACCESS_KEY_ID'),
        secretAccessKey: this.configService.getOrThrow<string>(
          'AWS_SECRET_ACCESS_KEY',
        ),
      },
    });

    this.tagName = `${this.configService.getOrThrow<string>('PROJECT_NAME')}-${this.configService.getOrThrow<string>('ENVIRONMENT')}-minecraft-server-instance`;
    this.initInstanceId();
  }

  private async initInstanceId(): Promise<void> {
    this.instanceId = await this.findInstanceId();
    Logger.log(`Instance ID: ${this.instanceId}`, 'Ec2Service');
  }

  private async findInstanceId(): Promise<string> {
    const command = new DescribeInstancesCommand({
      Filters: [
        { Name: 'tag:Name', Values: [this.tagName] },
        {
          Name: 'instance-state-name',
          Values: ['running', 'stopped', 'pending', 'stopping'],
        },
      ],
    });

    const response = await this.client.send(command);
    const instance = response.Reservations?.[0]?.Instances?.[0];

    if (!instance?.InstanceId) {
      throw new NotFoundException(
        `EC2 instance with tag Name="${this.tagName}" not found`,
      );
    }

    return instance.InstanceId;
  }

  async getStatus(): Promise<InstanceStatus> {
    const command = new DescribeInstancesCommand({
      Filters: [{ Name: 'tag:Name', Values: [this.tagName] }],
    });

    const response = await this.client.send(command);
    const instance = response.Reservations?.[0]?.Instances?.[0];

    if (!instance) {
      throw new NotFoundException(
        `EC2 instance with tag Name="${this.tagName}" not found`,
      );
    }

    return {
      instanceId: instance.InstanceId!,
      state: (instance.State?.Name ?? 'unknown') as InstanceState,
      publicIp: instance.PublicIpAddress ?? null,
    };
  }

  async startInstance(): Promise<void> {
    const instanceId = await this.findInstanceId();
    this.logger.log(`Starting instance ${instanceId}`);

    const command = new StartInstancesCommand({ InstanceIds: [instanceId] });
    await this.client.send(command);
  }

  async stopInstance(): Promise<void> {
    const instanceId = await this.findInstanceId();
    this.logger.log(`Stopping instance ${instanceId}`);

    const command = new StopInstancesCommand({ InstanceIds: [instanceId] });
    await this.client.send(command);
  }
}
