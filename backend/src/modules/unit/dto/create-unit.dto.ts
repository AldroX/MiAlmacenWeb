import { IsArray, IsNotEmpty, IsString } from "class-validator";
import { Variant } from "../../../generated/prisma/client";
import { ApiProperty } from "@nestjs/swagger";

export class CreateUnitDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    name!:string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    abbreviation!:string;
    
}
