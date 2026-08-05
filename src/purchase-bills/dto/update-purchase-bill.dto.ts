import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Matches } from 'class-validator';
import { CreatePurchaseBillDto } from './create-purchase-bill.dto';

// export class UpdatePurchaseBillDto {
//   name?: string;

//   commodity?: string;

//   amount?: number;

//   description?: string;

//   /*
//       NOTE:
//       This property is acceptable as a string in the format "DD-MM-YYYY" and will be validated accordingly.
//     */
//   @IsOptional()
//   @Matches(/^\d{2}-\d{2}-\d{4}$/, {
//     message: 'Date must be in DD-MM-YYYY format',
//   })
//   date?: string | null;
// }

export class UpdatePurchaseBillDto extends PartialType(CreatePurchaseBillDto) {}
