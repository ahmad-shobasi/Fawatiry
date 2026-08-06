import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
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
  async findAll(@CurrentUser('id') userId: number) {
    return await this.purchaseBillsService.findAll(userId);
  }

  @Get('total-amount')
  async getTotalAmount(@CurrentUser('id') userId: number) {
    return await this.purchaseBillsService.getTotalAmount(userId);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.purchaseBillsService.findOne(userId, id);
  }

  @Patch(':id')
  update(@CurrentUser('id') userId: number, @Param('id', ParseIntPipe) id: number, @Body() updatePurchaseBillDto: UpdatePurchaseBillDto) {
    return this.purchaseBillsService.update(userId, id, updatePurchaseBillDto);
  }

  @Delete(':id')
  remove(@CurrentUser('id') userId: number, @Param('id', ParseIntPipe) id: number) {
    return this.purchaseBillsService.remove(userId, id);
  }
}
