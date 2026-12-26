import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, IsUUID, MaxLength } from "class-validator";

export class CreateVariantDto {
  @ApiProperty()  
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la variante es obligatorio' })
  @MaxLength(100)
  name!: string;

  @ApiProperty() 
  @IsString()
  @IsNotEmpty({ message: 'El SKU es obligatorio' })
  @MaxLength(50)
  sku!: string;

  @ApiProperty() 
  @IsOptional()
  @IsString()
  @MaxLength(100)
  presentationName?: string;

  @ApiProperty() 
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 3 })
  @IsPositive({ message: 'La cantidad debe ser mayor que cero' })
  quantity!: number;

  @ApiProperty() 
  @IsUUID()
  @IsNotEmpty()
  productId!: string;

  @ApiProperty() 
  @IsOptional()
  @IsUUID()
  unitId?: string;
}
