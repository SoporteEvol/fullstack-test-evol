/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Tag } from './entities/tag.entity';
import { TagsService } from './tags.service';
import { TagsController } from './tags.controller';

@Module({
  imports: [SequelizeModule.forFeature([Tag])],
  exports: [SequelizeModule],
  providers: [TagsService],
  controllers: [TagsController],
})
export class TagsModule {}
