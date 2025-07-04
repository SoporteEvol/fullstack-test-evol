/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Task } from './entities/task.entity';
import { TagsModule } from '../tags/tags.module';

@Module({
  imports: [SequelizeModule.forFeature([Task]), TagsModule],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
