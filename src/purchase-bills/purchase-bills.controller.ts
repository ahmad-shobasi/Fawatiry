import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { PurchaseBillsService } from './purchase-bills.service';
import { CreatePurchaseBillDto } from './dto/create-purchase-bill.dto';
import { UpdatePurchaseBillDto } from './dto/update-purchase-bill.dto';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('purchase-bills')
export class PurchaseBillsController {
  constructor(private readonly purchaseBillsService: PurchaseBillsService) {}

  @Post()
  async create(@CurrentUser('id') userId: number, @Body() createPurchaseBillDto: CreatePurchaseBillDto) {
    return await this.purchaseBillsService.create(userId, createPurchaseBillDto);
  }

  @Get()
  async findAll() {
    return await this.purchaseBillsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.purchaseBillsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePurchaseBillDto: UpdatePurchaseBillDto) {
    return this.purchaseBillsService.update(+id, updatePurchaseBillDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.purchaseBillsService.remove(+id);
  }
}
