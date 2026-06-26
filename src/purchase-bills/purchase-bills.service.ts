import { Injectable } from '@nestjs/common';
import { CreatePurchaseBillDto } from './dto/create-purchase-bill.dto';
import { UpdatePurchaseBillDto } from './dto/update-purchase-bill.dto';
import { DatabaseService } from 'src/Database/database.service';

@Injectable()
export class PurchaseBillsService {
  constructor(private prisma: DatabaseService) {}

  async create(userId: number, createPurchaseBillDto: CreatePurchaseBillDto) {
    const purchaseBill = this.prisma.purchaseBill.create({
      data: {
        userId,
        name: createPurchaseBillDto.name,
        commodity: createPurchaseBillDto.commodity,
        amount: createPurchaseBillDto.amount,
        description: createPurchaseBillDto.description,
        Date: createPurchaseBillDto.date,
      },
    });
    return purchaseBill;
  }

  async findAll() {
    return await this.prisma.purchaseBill.findMany({
      select: {
        id: true,
        name: true,
        commodity: true,
        amount: true,
        description: true,
        Date: true,
      },
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} purchaseBill`;
  }

  update(id: number, updatePurchaseBillDto: UpdatePurchaseBillDto) {
    return `This action updates a #${id} purchaseBill`;
  }

  remove(id: number) {
    return `This action removes a #${id} purchaseBill`;
  }
}
