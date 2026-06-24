import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config'
import { ProductsModule } from './products/products.module';
import { SupplierModule } from './supplier/supplier.module';
import { ClientModule } from './client/client.module';
import { CategoryModule } from './category/category.module';
import { DocumentTypeModule } from './document-type/document-type.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +(process.env.DB_PORT as string),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: true,
      synchronize: true
    }),
    ProductsModule,
    SupplierModule,
    ClientModule,
    CategoryModule,
    DocumentTypeModule
  ],
})
export class AppModule {}
