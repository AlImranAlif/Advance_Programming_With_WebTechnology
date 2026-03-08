import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module';
import { CustomerModule } from './customer/customer.module';
import { ManagerModule} from './manager/manager.module';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [AdminModule,CustomerModule,ManagerModule,TypeOrmModule.forRoot(
    {
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username:'postgres',
      password: 'alif42',
      database: 'labtask3',
      autoLoadEntities:true,
      synchronize:true,
     // logging: true
    }
,
  )

  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
