import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Task } from './models/tasks.model';
import { TaskService } from './services/tasks.service';
import { TasksController } from './controllers/tasks.controller';
import { TagsController } from './controllers/tags.controller';
import { TaskRepository } from './repositories/tasks.repository';

@Module({
  imports: [SequelizeModule.forFeature([Task])],
  controllers: [TasksController, TagsController],
  providers: [TaskService, TaskRepository],
  exports: [TaskService],
})
export class TasksModule {}
