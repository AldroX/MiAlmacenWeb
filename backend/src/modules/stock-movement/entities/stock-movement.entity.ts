import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { Stock } from '../../../generated/prisma/client';
import type { User } from '../../../generated/prisma/client';

export class StockMovement {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  stockId!: string;

  @ApiProperty()
  type!: 'IN' | 'OUT';

  @ApiProperty()
  quantity!: number;

  @ApiPropertyOptional()
  note?: string;

  @ApiProperty()
  isActive!: boolean;

  @ApiPropertyOptional()
  stock?: Stock;

  @ApiPropertyOptional()
  user?: User;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}
