import { Test, TestingModule } from '@nestjs/testing';
import { PurchaseBillsController } from './purchase-bills.controller';
import { PurchaseBillsService } from './purchase-bills.service';

describe('PurchaseBillsController', () => {
  let controller: PurchaseBillsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PurchaseBillsController],
      providers: [PurchaseBillsService],
    }).compile();

    controller = module.get<PurchaseBillsController>(PurchaseBillsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
