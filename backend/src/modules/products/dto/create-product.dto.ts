import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEmpty, IsIn, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    name!:string;

    @ApiProperty()
    @IsString()
    description?:string;
    
    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    price!:number;

    @ApiProperty()
    @IsOptional()
    @IsIn(['USD','CUP', 'EUR'])
    currency?: string;

    @ApiProperty()
    @IsBoolean()
    isActive!:boolean;
    
    @ApiProperty()
    @IsString()
    categoryId!: string
}
