import { Injectable } from '@nestjs/common';
import { Task } from '../models/tasks.model';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';
import { TaskRepository } from '../repositories/tasks.repository';
import { FilterTasksDto } from '../dto/filter-tasks.dto';

@Injectable()
export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async createTask(dto: CreateTaskDto): Promise<Task> {
    return await this.taskRepository.create(dto);
  }

  async getAllTasks(filterDto: FilterTasksDto): Promise<Task[]> {
    return await this.taskRepository.findAll(filterDto);
  }

  async getTaskById(id: number): Promise<Task | null> {
    return await this.taskRepository.findById(id);
  }

  async updateTask(id: number, dto: UpdateTaskDto): Promise<Task> {
    return await this.taskRepository.update(id, dto);
  }

  async deleteTask(id: number): Promise<boolean> {
    return await this.taskRepository.delete(id);
  }

  async getTags(): Promise<string[]> {
    return await this.taskRepository.getAllTags();
  }
}
