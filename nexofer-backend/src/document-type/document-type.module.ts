import { Module } from '@nestjs/common';
import { DocumentTypeService } from './document-type.service';
import { DocumentTypeController } from './document-type.controller';
import { DocumentType } from './entities/document-type.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [DocumentTypeController],
  providers: [DocumentTypeService],
  imports: [TypeOrmModule.forFeature([ DocumentType ])]
})
export class DocumentTypeModule {}
