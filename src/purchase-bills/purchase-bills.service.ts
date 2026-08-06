import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePurchaseBillDto, PurchaseBillsResponseDto } from './dto/create-purchase-bill.dto';
import { UpdatePurchaseBillDto } from './dto/update-purchase-bill.dto';
import { DatabaseService } from 'src/Database/database.service';

@Injectable()
export class PurchaseBillsService {
  constructor(private prisma: DatabaseService) {}

  async create(userId: number, createPurchaseBillDto: CreatePurchaseBillDto): Promise<PurchaseBillsResponseDto> {
    const billDate = createPurchaseBillDto.date ? createPurchaseBillDto.date : this.getTodayFormatted();
    const purchaseBill = await this.prisma.purchaseBill.create({
      data: {
        userId,
        name: createPurchaseBillDto.name,
        commodity: createPurchaseBillDto.commodity,
        amount: createPurchaseBillDto.amount,
        description: createPurchaseBillDto.description,
        date: billDate,
      },
    });

    return {
      id: purchaseBill.id,
      name: purchaseBill.name,
      commodity: purchaseBill.commodity,
      amount: purchaseBill.amount,
      description: purchaseBill.description,
      date: purchaseBill.date,
    };
  }

  async findAll(userId: number): Promise<PurchaseBillsResponseDto[]> {
    return await this.prisma.purchaseBill.findMany({
      where: {
        userId,
      },
      select: {
        id: true,
        name: true,
        commodity: true,
        amount: true,
        description: true,
        date: true,
      },
    });
  }

  async getTotalAmount(userId: number): Promise<{ totalAmount: number }> {
    const result = await this.prisma.purchaseBill.aggregate({
      where: {
        userId,
      },
      _sum: {
        amount: true,
      },
    });

    return { totalAmount: result._sum.amount || 0 };
  }

  async findOne(userId: number, id: number): Promise<PurchaseBillsResponseDto> {
    const p_bill = await this.prisma.purchaseBill.findFirst({
      where: {
        userId,
        id,
      },
      select: { id: true, name: true, commodity: true, amount: true, description: true, date: true },
    });

    if (!p_bill) throw new NotFoundException(`Purchase bill with ID ${id} not found.`);

    return p_bill;
  }

  async update(userId: number, id: number, updatePurchaseBillDto: UpdatePurchaseBillDto): Promise<PurchaseBillsResponseDto> {
    const p_bill = await this.prisma.purchaseBill.findFirst({
      where: {
        userId,
        id,
      },
    });

    if (!p_bill) throw new NotFoundException(`Purchase bill with ID ${id} not found.`);

    return await this.prisma.purchaseBill.update({
      where: {
        userId,
        id,
      },
      data: updatePurchaseBillDto,
    });
  }

  async remove(userId: number, id: number) {
    const p_bill = await this.prisma.purchaseBill.findFirst({
      where: {
        userId,
        id,
      },
    });

    if (!p_bill) throw new NotFoundException(`Purchase bill with ID ${id} not found.`);

    return await this.prisma.purchaseBill.delete({
      where: {
        userId,
        id,
      },
    });
  }

  private getTodayFormatted(): string {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  }
}
