import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID } from 'class-validator';

export class CreateStockMovementDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty({ message: 'El ID del stock es obligatorio' })
  stockId!: string;

  @ApiProperty({ enum: ['IN', 'OUT'] })
  @IsNotEmpty({ message: 'El tipo de movimiento es obligatorio' })
  @IsIn(['IN', 'OUT'], { message: 'El tipo debe ser IN o OUT' })
  type!: 'IN' | 'OUT';

  @ApiProperty()
  @IsNumber()
  @IsPositive({ message: 'La cantidad debe ser mayor que cero' })
  quantity!: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  note?: string;
}
