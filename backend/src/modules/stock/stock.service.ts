import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../../generated/prisma/client';

@Injectable()
export class StockService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createStockDto: CreateStockDto) {
    const variant = await this.prismaService.variant.findUnique({
      where: { id: createStockDto.variantId },
    });

    if (!variant) {
      throw new NotFoundException(
        `La variante con ID ${createStockDto.variantId} no existe`,
      );
    }

    const existingStock = await this.prismaService.stock.findUnique({
      where: { variantId: createStockDto.variantId },
    });

    if (existingStock) {
      throw new NotFoundException(
        `Ya existe un registro de stock para la variante ${createStockDto.variantId}`,
      );
    }

    return this.prismaService.stock.create({
      data: {
        variantId: createStockDto.variantId,
        quantity: createStockDto.quantity ?? 0,
      },
      include: {
        variant: true,
      },
    });
  }

  async findAll() {
    try {
      const stocks = await this.prismaService.stock.findMany({
        include: {
          variant: {
            include: {
              product: true,
              unit: true,
            },
          },
          movements: {
            orderBy: { createdAt: 'desc' },
          },
        },
        orderBy: { createdAt: 'desc' },
      });
      return stocks;
    } catch (error) {
      console.log(error);
    }
  }

  async findOne(id: string) {
    const stock = await this.prismaService.stock.findUnique({
      where: { id },
      include: {
        variant: {
          include: {
            product: true,
            unit: true,
          },
        },
        movements: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!stock) {
      throw new NotFoundException(`Stock con el id ${id} no encontrado`);
    }

    return stock;
  }

  async findByVariant(variantId: string) {
    const stock = await this.prismaService.stock.findFirst({
      where: { variantId },
      include: {
        variant: {
          include: {
            product: true,
            unit: true,
          },
        },
        movements: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!stock) {
      throw new NotFoundException(
        `No se encontró stock para la variante ${variantId}`,
      );
    }

    return stock;
  }

  async update(id: string, updateStockDto: UpdateStockDto) {
    await this.findOne(id);

    try {
      return await this.prismaService.stock.update({
        where: { id },
        data: updateStockDto,
        include: {
          variant: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Stock con id ${id} no encontrado`);
      }
      throw error;
    }
  }

  async remove(id: string) {
    await this.findOne(id);

    try {
      await this.prismaService.stock.delete({
        where: { id },
      });
      return { message: 'Stock eliminado satisfactoriamente' };
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(
          `El stock que tratas de eliminar no existe`,
        );
      }
      throw error;
    }
  }
}
