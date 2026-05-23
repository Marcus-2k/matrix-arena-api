import { Test, TestingModule } from '@nestjs/testing';
import { PreTokenGenerationController } from './pre-token-generation.controller';
import { PreTokenGenerationService } from './pre-token-generation.service';

describe('PreTokenGenerationController', () => {
  let preTokenGenerationController: PreTokenGenerationController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [PreTokenGenerationController],
      providers: [PreTokenGenerationService],
    }).compile();

    preTokenGenerationController = app.get<PreTokenGenerationController>(PreTokenGenerationController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(preTokenGenerationController.getHello()).toBe('Hello World!');
    });
  });
});
