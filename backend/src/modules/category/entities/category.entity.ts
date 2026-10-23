import { ApiProperty } from "@nestjs/swagger";
import { Product } from "../../../generated/prisma/client";
import { User } from "../../user/entities/user.entity";

export class Category {
    @ApiProperty()
    id!: string;
    @ApiProperty()
    name!: string;
    @ApiProperty()
    description?: string;
    @ApiProperty()
    userId!: string;
    @ApiProperty()
    isActive!: boolean;
    @ApiProperty()
    user!: User;
    @ApiProperty()
    products!: Product[];
    @ApiProperty()
    createdAt!: Date;
    @ApiProperty()
    updatedAt!: Date;
}
