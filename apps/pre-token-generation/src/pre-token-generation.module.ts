import { Module } from '@nestjs/common';
import { PreTokenGenerationController } from './pre-token-generation.controller';
import { PreTokenGenerationService } from './pre-token-generation.service';

@Module({
  imports: [],
  controllers: [PreTokenGenerationController],
  providers: [PreTokenGenerationService],
})
export class PreTokenGenerationModule {}
