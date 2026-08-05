import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Matches } from 'class-validator';

export class CreatePurchaseBillDto {
  constructor(name: string | null, commodity: string, amount: number, description: string | null, date?: string) {
    this.name = name;
    this.commodity = commodity;
    this.amount = amount;
    this.description = description;
    if (date) this.date = date;
  }

  @IsString()
  name: string | null;

  @IsString()
  @IsNotEmpty()
  commodity: string;

  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @IsOptional()
  @IsString()
  description?: string | null;

  /*
    NOTE:
    This property is acceptable as a string in the format "DD-MM-YYYY" and will be validated accordingly.
    If didn't appended in the request, default date as today will be saved.
  */
  @IsString()
  @IsOptional()
  @Matches(/^\d{2}-\d{2}-\d{4}$/, {
    message: 'Date must be in DD-MM-YYYY format',
  })
  date?: string;
}

export interface PurchaseBillsResponseDto {
  id: number;
  name: string | null;
  commodity: string;
  amount: number;
  description: string | null;
  date: string;
}
