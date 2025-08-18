import { Injectable, NotFoundException } from '@nestjs/common';
import { Op } from 'sequelize';
import { InjectModel } from '@nestjs/sequelize';
import { Task } from '../models/tasks.model';
import { FilterTasksDto } from '../dto/filter-tasks.dto';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

@Injectable()
export class TaskRepository {
  constructor(
    @InjectModel(Task)
    private readonly taskModel: typeof Task,
  ) {}

  async create(data: CreateTaskDto): Promise<Task> {
    const newTask = new Task();

    newTask.title = data.title;
    newTask.description = data.description ?? '';
    newTask.completed = data.completed ?? false;
    newTask.tags = data.tags ?? [];
    newTask.dueDate = data.dueDate ?? null;

    return await newTask.save();
  }

  async findAll(filterDto: FilterTasksDto): Promise<Task[]> {
    const {
      completed,
      dueDate,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = filterDto;
    const where: Record<string, any> = {};

    if (completed !== undefined) {
      where.completed = completed;
    }

    if (dueDate) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
        const year = Number(dueDate.slice(0, 4));
        const month = Number(dueDate.slice(5, 7)) - 1;
        const day = Number(dueDate.slice(8, 10));
        const start = new Date(year, month, day, 0, 0, 0, 0);
        const end = new Date(year, month, day, 23, 59, 59, 999);
        where.dueDate = { [Op.between]: [start, end] };
      } else {
        where.dueDate = dueDate;
      }
    }

    const validSortFields = ['title', 'createdAt', 'dueDate', 'completed'];
    const validSortOrders = ['ASC', 'DESC'];
    const orderField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const orderDirection = validSortOrders.includes(sortOrder)
      ? sortOrder
      : 'DESC';

    const tasks = await this.taskModel.findAll({
      where,
      order: [[orderField, orderDirection]],
    });
    if (tasks.length === 0) {
      throw new NotFoundException('No tasks found');
    }
    return tasks;
  }

  async findById(id: number): Promise<Task | null> {
    return this.taskModel.findByPk(id);
  }

  async update(id: number, data: UpdateTaskDto): Promise<Task> {
    const task = await this.findById(id);
    if (!task) throw new NotFoundException('Task not found');
    return await task.update(data);
  }

  async delete(id: number): Promise<boolean> {
    const task = await this.findById(id);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    await task.destroy();
    return true;
  }

  async getAllTags(): Promise<string[]> {
    const tasks = await this.taskModel.findAll();
    const tags = tasks.flatMap((task) => task.tags);
    if (tags.length === 0) {
      throw new NotFoundException('No tags found');
    }
    return [...new Set(tags)];
  }
}
