import { IsNotEmpty, IsNumber, IsString, Matches } from 'class-validator';

export class CreatePurchaseBillDto {
  @IsString()
  name?: string;

  @IsString()
  @IsNotEmpty()
  commodity: string;

  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @IsString()
  description?: string;

  /*
    NOTE:
    This property is acceptable as a string in the format "DD-MM-YYYY" and will be validated accordingly.
    If didn't appended in the request, default date as today will be saved.
  */
  @IsString()
  @Matches(/^\d{2}-\d{2}-\d{4}$/, {
    message: 'Date must be in DD-MM-YYYY format',
  })
  date: string = new Date().toISOString().split('T')[0];
}
