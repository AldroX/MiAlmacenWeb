import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class ForgotPasswordDto {
    @ApiProperty({required:true})
    @IsString()
    @IsEmail()
    @IsNotEmpty()
    email: string;
}

export class ResetPasswordDto {
    @ApiProperty({required:true})
    @IsString()
    @IsNotEmpty()
    token: string;

    @ApiProperty({required:true})
    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password: string;
}
