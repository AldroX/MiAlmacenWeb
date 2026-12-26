import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { StockService } from './stock.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { ApiBearerAuth, ApiTags, ApiCreatedResponse, ApiOkResponse, ApiNotFoundResponse, ApiBadRequestResponse } from '@nestjs/swagger';
import { Stock } from './entities/stock.entity';

@Controller('stock')
@ApiBearerAuth()
@ApiTags('stock')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Post()
  @ApiCreatedResponse({ type: Stock, description: 'Stock creado exitosamente' })
  @ApiBadRequestResponse({ description: 'Datos inválidos o la variante ya tiene stock' })
  create(@Body() createStockDto: CreateStockDto) {
    return this.stockService.create(createStockDto);
  }

  @Get()
  @ApiOkResponse({ type: [Stock], description: 'Lista de registros de stock' })
  findAll() {
    return this.stockService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ type: Stock, description: 'Stock encontrado' })
  @ApiNotFoundResponse({ description: 'Stock no encontrado' })
  findOne(@Param('id') id: string) {
    return this.stockService.findOne(id);
  }

  @Get('variant/:variantId')
  @ApiOkResponse({ type: Stock, description: 'Stock de la variante encontrado' })
  @ApiNotFoundResponse({ description: 'No se encontró stock para esta variante' })
  findByVariant(@Param('variantId') variantId: string) {
    return this.stockService.findByVariant(variantId);
  }

  @Patch(':id')
  @ApiOkResponse({ type: Stock, description: 'Stock actualizado' })
  @ApiNotFoundResponse({ description: 'Stock no encontrado' })
  update(
    @Param('id') id: string,
    @Body() updateStockDto: UpdateStockDto,
  ) {
    return this.stockService.update(id, updateStockDto);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Stock eliminado' })
  @ApiNotFoundResponse({ description: 'Stock no encontrado' })
  remove(@Param('id') id: string) {
    return this.stockService.remove(id);
  }
}
