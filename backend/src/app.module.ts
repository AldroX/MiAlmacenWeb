import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { CategoryModule } from './modules/category/category.module';
import { APP_GUARD } from '@nestjs/core';
import { JwAuthGuard } from './common/guards/jwt-auth.guard';
import { UnitModule } from './modules/unit/unit.module';
import { ProductsModule } from './modules/products/products.module';
import { VariantModule } from './modules/variant/variant.module';
import { PrismaModule } from './prisma/prisma.module';
import { StockModule } from './modules/stock/stock.module';
import { StockMovementModule } from './modules/stock-movement/stock-movement.module';



@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../.env'],
    }),
    UserModule,
    AuthModule,
    CategoryModule,
    UnitModule,
    ProductsModule,
    VariantModule,
    PrismaModule,
    StockModule,
    StockMovementModule
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwAuthGuard
    },
  ],
})
export class AppModule {}
