/* eslint-disable prettier/prettier */
import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { Tag } from '../tags/entities/tag.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Op } from 'sequelize';

describe('TasksService', () => {
  let service: TasksService;

  const mockTaskModel = {
    create: jest.fn(),
    findAll: jest.fn(),
    findByPk: jest.fn(),
  };

  const mockTagModel = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getModelToken(Task),
          useValue: mockTaskModel,
        },
        {
          provide: getModelToken(Tag),
          useValue: mockTagModel,
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a task with valid tags', async () => {
      const dto: CreateTaskDto = {
        title: 'Test task',
        description: 'desc',
        completed: false,
        tags: ['trabajo', 'personal'],
        dueDate: new Date().toISOString(),
      };

      mockTagModel.findAll.mockResolvedValue([
        { dataValues: { name: 'trabajo' } },
        { dataValues: { name: 'personal' } },
      ]);

      const createdTask = { id: 1, ...dto };
      mockTaskModel.create.mockResolvedValue(createdTask);

      const result = await service.create(dto);

      expect(mockTagModel.findAll).toHaveBeenCalledWith({
        where: { name: { [Op.in]: ['trabajo', 'personal'] } },
      });

      expect(mockTaskModel.create).toHaveBeenCalledWith({
        title: dto.title,
        description: dto.description,
        completed: dto.completed,
        dueDate: dto.dueDate,
        tags: ['trabajo', 'personal'],
      });

      expect(result).toEqual(createdTask);
    });

    it('should throw BadRequestException if any tag is invalid', async () => {
      const dto: CreateTaskDto = {
        title: 'Tarea',
        description: 'desc',
        completed: true,
        dueDate: new Date().toISOString(),
        tags: ['trabajo', 'invalido'],
      };

      mockTagModel.findAll.mockResolvedValue([
        { dataValues: { name: 'trabajo' } },
      ]);

      await expect(service.create(dto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('findAll', () => {
    it('should return tasks', async () => {
      const tasks = [{ id: 1, title: 'task' }];
      mockTaskModel.findAll.mockResolvedValue(tasks);

      const result = await service.findAll();

      expect(result).toEqual(tasks);
    });
  });

  describe('update', () => {
    it('should update a task', async () => {
      const task = {
        update: jest.fn().mockResolvedValue({ id: 1, title: 'updated' }),
      };
      mockTaskModel.findByPk.mockResolvedValue(task);

      const dto: UpdateTaskDto = { title: 'updated' };
      const result = await service.update(1, dto);

      expect(task.update).toHaveBeenCalledWith(dto);
      expect(result).toEqual({ id: 1, title: 'updated' });
    });

    it('should return null if task not found', async () => {
      mockTaskModel.findByPk.mockResolvedValue(null);

      const result = await service.update(1, { title: 'no update' });

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should remove a task', async () => {
      const task = {
        destroy: jest.fn().mockResolvedValue(undefined),
      };
      mockTaskModel.findByPk.mockResolvedValue(task);

      const result = await service.remove(1);

      expect(result).toEqual({ message: 'Task 1 deleted' });
    });

    it('should return not found message if task not found', async () => {
      mockTaskModel.findByPk.mockResolvedValue(null);

      const result = await service.remove(99);

      expect(mockTaskModel.findByPk).toHaveBeenCalledWith(99);
      expect(result).toEqual({ message: 'Task 99 not found' });
    });
  });
});
