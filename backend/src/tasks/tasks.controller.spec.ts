/* eslint-disable prettier/prettier */
import { BadRequestException } from '@nestjs/common';
import { Op } from 'sequelize';
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { Tag } from '../tags/entities/tag.entity';
import { CreateTaskDto } from './dto/create-task.dto';

describe('TasksService', () => {
  let service: TasksService;

  const mockTaskModel = {
    create: jest.fn(),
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
        where: {
          name: {
            [Op.in]: dto.tags,
          },
        },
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

    it('should throw BadRequestException if some tags are invalid', async () => {
      const dto: CreateTaskDto = {
        title: 'Test task',
        description: 'desc',
        completed: false,
        tags: ['trabajo', 'invalido'],
        dueDate: new Date().toISOString(),
      };

      mockTagModel.findAll.mockResolvedValue([
        { dataValues: { name: 'trabajo' } },
      ]);

      await expect(service.create(dto)).rejects.toThrow(BadRequestException);

      expect(mockTagModel.findAll).toHaveBeenCalledWith({
        where: {
          name: {
            [Op.in]: dto.tags,
          },
        },
      });

      expect(mockTaskModel.create).not.toHaveBeenCalled();
    });
  });
});
