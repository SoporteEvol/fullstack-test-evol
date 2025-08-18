import { TaskService } from './tasks.service';
import { TaskRepository } from '../repositories/tasks.repository';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';
import { FilterTasksDto } from '../dto/filter-tasks.dto';

describe('TaskService', () => {
  let service: TaskService;
  let repository: TaskRepository;

  beforeEach(() => {
    repository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      getAllTags: jest.fn(),
    } as any;
    service = new TaskService(repository);
  });

  it('debería crear una tarea', async () => {
    const dto: CreateTaskDto = {
      title: 'Test',
      description: 'Desc',
      completed: false,
      tags: ['test'],
      dueDate: new Date().toISOString(),
    };
    (repository.create as jest.Mock).mockResolvedValue(dto);
    const result = await service.createTask(dto);
    expect(result).toEqual(dto);
    expect(repository.create).toHaveBeenCalled();
  });

  it('debería obtener todas las tareas', async () => {
    const filter: FilterTasksDto = {};
    const tasks = [
      {
        title: 'Test',
        description: 'Desc',
        completed: false,
        tags: ['test'],
        dueDate: new Date().toISOString(),
      },
    ];
    (repository.findAll as jest.Mock).mockResolvedValue(tasks);
    const result = await service.getAllTasks(filter);
    expect(result).toEqual(tasks);
    expect(repository.findAll).toHaveBeenCalledWith(filter);
  });

  it('debería obtener una tarea por id', async () => {
    const task = {
      title: 'Test',
      description: 'Desc',
      completed: false,
      tags: ['test'],
      dueDate: new Date().toISOString(),
    };
    (repository.findById as jest.Mock).mockResolvedValue(task);
    const result = await service.getTaskById(1);
    expect(result).toEqual(task);
    expect(repository.findById).toHaveBeenCalledWith(1);
  });

  it('debería actualizar una tarea', async () => {
    const dto: UpdateTaskDto = {
      title: 'Updated',
      description: 'Updated desc',
      completed: true,
      tags: ['updated'],
      dueDate: new Date().toISOString(),
    };
    (repository.update as jest.Mock).mockResolvedValue(dto);
    const result = await service.updateTask(1, dto);
    expect(result).toEqual(dto);
    expect(repository.update).toHaveBeenCalled();
  });

  it('debería eliminar una tarea', async () => {
    (repository.delete as jest.Mock).mockResolvedValue(true);
    const result = await service.deleteTask(1);
    expect(result).toBe(true);
    expect(repository.delete).toHaveBeenCalledWith(1);
  });

  it('debería obtener los tags', async () => {
    const tags = ['test', 'personal'];
    (repository.getAllTags as jest.Mock).mockResolvedValue(tags);
    const result = await service.getTags();
    expect(result).toEqual(tags);
    expect(repository.getAllTags).toHaveBeenCalled();
  });
});
