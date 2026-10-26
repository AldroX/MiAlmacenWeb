import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../../generated/prisma/client';


@Injectable()
export class ProductsService {
  constructor(private readonly prismaService: PrismaService) { }

  async create(createProductDto: CreateProductDto, userId: string) {
    const category = await this.prismaService.category.findFirst({
      where: {
        id: createProductDto.categoryId,
        userId,
      },
    });

    if (!category) {
      throw new NotFoundException(
        'La categoría no existe o no pertenece al usuario',
      );
    }

    return this.prismaService.product.create({
      data: {
        name: createProductDto.name,
        description: createProductDto.description,
        price: createProductDto.price,
        isActive: createProductDto.isActive,
        currency:createProductDto.currency,
        category: {
          connect: {
            id: category.id,
          },
        },
        user: {
          connect: {
            id: userId,
          },
        },
      },
      include: {
        category: true,
      },
    });
  }

  async findAll() {
    try {
      const products = await this.prismaService.product.findMany({})
      return products
    } catch (error) {
      console.log(error)
    }
  }

  async findOne(id: string) {
    try {
      const productoById = await this.prismaService.product.findUnique({
        where: { id }
      })
      return productoById
    } catch (error) {
      console.log(error);

    }
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    try {
      const updateProduct = this.prismaService.product.update({
        where: { id },
        data: updateProductDto
      })
      return updateProduct
    } catch (error) {
      console.log(error);

    }
  }

  async remove(id: string) {
    try {
       await this.prismaService.product.update({
        where: { id },
        data: { isActive: false }
      })
      return 'Elemento eliminado satisfactoriamente'
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException(
          `No se encontró el producto con ID ${id}`,
        );
      }
      throw error
    }
  }
}
