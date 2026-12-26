import { Injectable } from '@nestjs/common';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UnitService {

  constructor(
    private readonly prismaService: PrismaService
  ) {

  }
  create(createUnitDto: CreateUnitDto) {
    try {
      return this.prismaService.unit.create({
        data: { ...createUnitDto }
      })
    } catch (error) {
      console.log(error)
    }
  }

  async findAll() {
    try {
      const units = await this.prismaService.unit.findMany({})
      return units
    } catch (error) {
      console.log(error)
    }
  }

  async findOne(id: string) {
    try {
      const unitfind = await this.prismaService.unit.findUnique({
        where: { id }
      })
      return unitfind
    } catch (error) {
      console.log(error)
    }
  }

  async update(id: string, updateUnitDto: UpdateUnitDto) {
    try{
       return this.prismaService.unit.update({
        where: {id},
        data: updateUnitDto
       })
    }catch(error){
       console.log(error)
    }
  }

  remove(id: string) {
     try{
       return this.prismaService.unit.delete({
        where: {id}
       })
     }
     catch(error){
      console.log(error)
     }
  }
}
