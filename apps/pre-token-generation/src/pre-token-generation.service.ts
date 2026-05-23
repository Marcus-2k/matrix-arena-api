import { Injectable } from '@nestjs/common';

@Injectable()
export class PreTokenGenerationService {
  getHello(): string {
    return 'Hello World!';
  }
}
