import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsUUID } from 'class-validator';

export class CreateStockDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty({ message: 'El ID de la variante es obligatorio' })
  variantId!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @IsPositive({ message: 'La cantidad debe ser mayor que cero' })
  quantity?: number;
}
