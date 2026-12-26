import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { Variant } from '../../../generated/prisma/client';
import type { StockMovement } from '../../../generated/prisma/client';

export class Stock {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  variantId!: string;

  @ApiProperty()
  quantity!: number;

  @ApiProperty()
  variant!: Variant;

  @ApiPropertyOptional()
  movements?: StockMovement[];

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}
