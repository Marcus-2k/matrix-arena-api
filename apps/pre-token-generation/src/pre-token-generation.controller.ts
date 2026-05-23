import { Controller, Get } from '@nestjs/common';
import { PreTokenGenerationService } from './pre-token-generation.service';

@Controller()
export class PreTokenGenerationController {
  constructor(private readonly preTokenGenerationService: PreTokenGenerationService) {}

  @Get()
  getHello(): string {
    return this.preTokenGenerationService.getHello();
  }
}
