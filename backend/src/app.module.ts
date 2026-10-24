import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { CategoryModule } from './modules/category/category.module';
import { APP_GUARD } from '@nestjs/core';
import { JwAuthGuard } from './common/guards/jwt-auth.guard';
import { UnitModule } from './modules/unit/unit.module';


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
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwAuthGuard
    }
  ],
})
export class AppModule {}
