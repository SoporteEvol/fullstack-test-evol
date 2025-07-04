/* eslint-disable prettier/prettier */
import { BadRequestException, Injectable } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { InjectModel } from '@nestjs/sequelize';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Op } from 'sequelize';
import { Tag } from '../tags/entities/tag.entity';
import { GetTasksFilters } from 'src/types';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task) private taskModel: typeof Task,
    @InjectModel(Tag)
    private tagModel: typeof Tag,
  ) {}

  async create(createTaskDto: CreateTaskDto) {
    const { tags, ...rest } = createTaskDto;

    const foundTags = await this.tagModel.findAll({
      where: {
        name: {
          [Op.in]: tags,
        },
      },
    });

    const foundTagNames = foundTags.map((tag) => tag.dataValues.name);
    const invalidTags = tags.filter((tag) => !foundTagNames.includes(tag));

    if (invalidTags.length > 0) {
      throw new BadRequestException(
        `Tags inválidos: ${invalidTags.join(', ')}`,
      );
    }

    const task = await this.taskModel.create({
      ...rest,
      tags: foundTagNames,
    });
    return task;
  }

  async findAll(filters?: GetTasksFilters) {
    const whereClause: Record<string, any> = {};

    if (filters?.completed === undefined && filters?.dueDate === undefined) {
      return this.taskModel.findAll();
    }

    if (filters.completed !== undefined) {
      whereClause.completed = filters.completed;
    }

    if (filters.dueDate) {
      whereClause.dueDate = { [Op.lte]: filters.dueDate };
    }

    const tasks = await this.taskModel.findAll({ where: whereClause });
    return tasks;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    const task = await this.taskModel.findByPk(id);
    if (!task) return null;

    return task.update(updateTaskDto);
  }

  async remove(id: number) {
    const task = await this.taskModel.findByPk(id);
    if (!task) return { message: `Task ${id} not found` };

    await task.destroy();
    return { message: `Task ${id} deleted` };
  }
}
