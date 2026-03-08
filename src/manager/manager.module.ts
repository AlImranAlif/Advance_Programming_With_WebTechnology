import { Module } from '@nestjs/common';
import { ManagerController } from './manager.controller';
import { ManagerService } from './manager.service';
import { ManagerEntity } from './manager.entity';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [TypeOrmModule.forFeature([ManagerEntity]),],
  controllers: [ManagerController],
  providers: [ManagerService],
})
export class ManagerModule {}