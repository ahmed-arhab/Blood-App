import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma.module';
import { AuthModule } from './auth/auth.module';
import { DonorsModule } from './donors/donors.module';

@Module({
  imports: [PrismaModule, AuthModule, DonorsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
