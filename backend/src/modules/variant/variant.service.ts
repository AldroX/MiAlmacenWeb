import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateVariantDto } from './dto/create-variant.dto';
import { UpdateVariantDto } from './dto/update-variant.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class VariantService {
  constructor(private readonly prismaService: PrismaService) { }

  async create(createVariantDto: CreateVariantDto) {
    const variant = await this.prismaService.variant.create({
      data: {
        name: createVariantDto.name,
        sku: createVariantDto.sku,
        presentationName: createVariantDto.presentationName,
        quantity: createVariantDto.quantity,
        productId: createVariantDto.productId,
        unitId: createVariantDto.unitId,
        stock: {
          create: {
            quantity: 0
          }
        }
      },
      include: {
        product:true,
        unit:true,
        stock:true
      }
       
    })
    return variant
  }

  findAll() {
    return this.prismaService.variant.findMany({
      where:{
        isActive:true
      },
      include:{
        product:true,
        unit:true,
        stock:true,
      },
      orderBy:{
        createdAt:'desc'
      }
    })
  }

  async findOne(id: string) {
    const variant = await this.prismaService.variant.findFirst({
      where:{
        id,
        isActive:true
      },
      include: {
        product:true,
        unit:true,
        stock:true
      }
    })

    if(!variant){
      throw new NotFoundException( `No se encontró la variante con ID ${id}`,)
    }

    return variant;
  }

  async update(id: string, updateVariantDto: UpdateVariantDto) {
     await this.findOne(id);
     return this.prismaService.variant.update({
      where:{id},
      data:updateVariantDto,
      include:{
        product:true,
        unit:true,
        stock:true,
      }
     })
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prismaService.variant.update({
      where:{id},
      data:{
        isActive: false
      }
    })
  }
}
