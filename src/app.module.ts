import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PurchaseBillsModule } from './purchase-bills/purchase-bills.module';
import { DatabaseModule } from './Database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV || 'dev'}`,
    }),
    DatabaseModule,
    AuthModule,
    PurchaseBillsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
