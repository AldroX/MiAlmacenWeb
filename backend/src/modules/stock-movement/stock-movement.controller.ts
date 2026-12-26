import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { StockMovementService } from './stock-movement.service';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
import { UpdateStockMovementDto } from './dto/update-stock-movement.dto';
import { ApiBearerAuth, ApiTags, ApiCreatedResponse, ApiOkResponse, ApiNotFoundResponse, ApiBadRequestResponse } from '@nestjs/swagger';
import { StockMovement } from './entities/stock-movement.entity';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
  };
}

@Controller('stock-movement')
@ApiBearerAuth()
@ApiTags('stock-movement')
export class StockMovementController {
  constructor(
    private readonly stockMovementService: StockMovementService,
  ) {}

  @Post()
  @ApiCreatedResponse({ type: StockMovement, description: 'Movimiento creado exitosamente' })
  @ApiBadRequestResponse({ description: 'Stock insuficiente o datos inválidos' })
  @ApiNotFoundResponse({ description: 'Stock no encontrado' })
  create(
    @Body() createStockMovementDto: CreateStockMovementDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.stockMovementService.create(
      createStockMovementDto,
      request.user.userId,
    );
  }

  @Get()
  @ApiOkResponse({ type: [StockMovement], description: 'Lista de movimientos de stock' })
  findAll() {
    return this.stockMovementService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ type: StockMovement, description: 'Movimiento encontrado' })
  @ApiNotFoundResponse({ description: 'Movimiento no encontrado' })
  findOne(@Param('id') id: string) {
    return this.stockMovementService.findOne(id);
  }

  @Get('stock/:stockId')
  @ApiOkResponse({ type: [StockMovement], description: 'Movimientos del stock encontrado' })
  @ApiNotFoundResponse({ description: 'No se encontraron movimientos para este stock' })
  findByStock(@Param('stockId') stockId: string) {
    return this.stockMovementService.findByStock(stockId);
  }

  @Patch(':id')
  @ApiOkResponse({ type: StockMovement, description: 'Movimiento actualizado' })
  @ApiNotFoundResponse({ description: 'Movimiento no encontrado' })
  update(
    @Param('id') id: string,
    @Body() updateStockMovementDto: UpdateStockMovementDto,
  ) {
    return this.stockMovementService.update(id, updateStockMovementDto);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Movimiento eliminado' })
  @ApiNotFoundResponse({ description: 'Movimiento no encontrado' })
  remove(@Param('id') id: string) {
    return this.stockMovementService.remove(id);
  }
}
