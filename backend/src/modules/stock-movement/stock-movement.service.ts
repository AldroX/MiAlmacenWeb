import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
import { UpdateStockMovementDto } from './dto/update-stock-movement.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../../generated/prisma/client';

@Injectable()
export class StockMovementService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createStockMovementDto: CreateStockMovementDto, userId: string) {
    const stock = await this.prismaService.stock.findUnique({
      where: { id: createStockMovementDto.stockId },
      include: { variant: true },
    });

    if (!stock) {
      throw new NotFoundException(
        `Stock con ID ${createStockMovementDto.stockId} no encontrado`,
      );
    }

    if (
      createStockMovementDto.type === 'OUT' &&
      stock.quantity < createStockMovementDto.quantity
    ) {
      throw new BadRequestException(
        `Stock insuficiente. Disponible: ${stock.quantity}, solicitado: ${createStockMovementDto.quantity}`,
      );
    }

    const quantityDelta =
      createStockMovementDto.type === 'IN'
        ? createStockMovementDto.quantity
        : -createStockMovementDto.quantity;

    return this.prismaService.$transaction(async (prisma) => {
      const movement = await prisma.stockMovement.create({
        data: {
          stockId: createStockMovementDto.stockId,
          userId,
          type: createStockMovementDto.type,
          quantity: createStockMovementDto.quantity,
          note: createStockMovementDto.note,
        },
        include: {
          stock: true,
          user: true,
        },
      });

      await prisma.stock.update({
        where: { id: createStockMovementDto.stockId },
        data: {
          quantity: {
            increment: quantityDelta,
          },
        },
      });

      return movement;
    });
  }

  async findAll() {
    try {
      const movements = await this.prismaService.stockMovement.findMany({
        include: {
          stock: {
            include: {
              variant: {
                include: {
                  product: true,
                  unit: true,
                },
              },
            },
          },
          user: true,
        },
        orderBy: { createdAt: 'desc' },
      });
      return movements;
    } catch (error) {
      console.log(error);
    }
  }

  async findOne(id: string) {
    const movement = await this.prismaService.stockMovement.findUnique({
      where: { id },
      include: {
        stock: true,
        user: true,
      },
    });

    if (!movement) {
      throw new NotFoundException(`Movimiento con id ${id} no encontrado`);
    }

    return movement;
  }

  async findByStock(stockId: string) {
    const movements = await this.prismaService.stockMovement.findMany({
      where: { stockId },
      include: {
        stock: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    if (movements.length === 0) {
      throw new NotFoundException(
        `No se encontraron movimientos para el stock ${stockId}`,
      );
    }

    return movements;
  }

  async update(id: string, updateStockMovementDto: UpdateStockMovementDto) {
    await this.findOne(id);

    try {
      return await this.prismaService.stockMovement.update({
        where: { id },
        data: updateStockMovementDto,
        include: {
          stock: true,
          user: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Movimiento con id ${id} no encontrado`);
      }
      throw error;
    }
  }

  async remove(id: string) {
    await this.findOne(id);

    try {
      await this.prismaService.stockMovement.delete({
        where: { id },
      });
      return { message: 'Movimiento eliminado satisfactoriamente' };
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(
          `El movimiento que tratas de eliminar no existe`,
        );
      }
      throw error;
    }
  }
}
