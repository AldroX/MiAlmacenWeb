import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../../generated/prisma/client';

@Injectable()
export class CategoryService {
  constructor( private readonly prismaService: PrismaService){

  }
  async create(createCategoryDto: CreateCategoryDto, userId: string) {
    return this.prismaService.category.create({
      data: {
        ...createCategoryDto,
        userId,
      },
    });
  }

  async findAll() {
     try{
       const findCategorys = await this.prismaService.category.findMany({})
       return findCategorys
     }catch(error:any){
        console.log(error)
     }
  }

  async findOne(id: string) {
     const findCategory = await this.prismaService.category.findUnique({
      where: {
        id
      }
     })
     if(!findCategory) throw new NotFoundException(`Categoria con el ${id} no encontrada`)
     
     return findCategory 
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    try {
      return await this.prismaService.category.update({
        where: { id },
        data: updateCategoryDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Categoría con id ${id} no encontrada`);
      }

      throw error;
    }
  }

  async remove(id: string) {
    try{
      const category = await this.prismaService.category.delete({
        where:{id}
      })
      return { message: 'Miembro eliminado satisfactoriamente' };
    }catch(error:any){
       if (error.code === 'P2025') {
        throw new NotFoundException(
          `El elemento que tratas de eliminar no existe`,
        );
      }
      throw error;
    }
  }
}
