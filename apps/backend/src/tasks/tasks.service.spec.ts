import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
  let service: TasksService;

  // Mocks basicos de modelos sequelize
  const taskModel: any = {
    findAll: jest.fn(),
    findByPk: jest.fn(),
    create: jest.fn(),
    destroy: jest.fn(),
  };
  const tagModel: any = {
    findOne: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    service = new TasksService(taskModel, tagModel);
  });

  it('findAll filtra y mapea tags a string[]', async () => {
    taskModel.findAll.mockResolvedValue([
      {
        id: 1, title: 'A', description: '', completed: false,
        dueDate: null, createdAt: new Date(), updatedAt: new Date(),
        tags: [{ name: 'backend' }, { name: 'infra' }]
      }
    ]);

    const out = await service.findAll({
      completed: 'false',
      search: 'A',
      sortBy: 'createdAt',
      order: 'DESC'
    });

    expect(taskModel.findAll).toHaveBeenCalled();
    expect(out[0].tags).toEqual(['backend', 'infra']);
  });

  it('update lanza 404 si no existe', async () => {
    taskModel.findByPk.mockResolvedValue(null);
    await expect(service.update(999, { title: 'X' } as any))
      .rejects.toThrow(NotFoundException);
  });

  it('update actualiza y reemplaza tags si llegan', async () => {
    const saved: any = {
      id: 1,
      title: 'Old',
      description: 'D',
      completed: false,
      dueDate: null,
      update: jest.fn().mockResolvedValue(null),
      $set: jest.fn().mockResolvedValue(null),
      tags: [{ name: 'old' }],
    };
    taskModel.findByPk.mockResolvedValue(saved);
    tagModel.findOne
      .mockResolvedValueOnce(null) // backend no existe
      .mockResolvedValueOnce(null) // frontend no existe

    tagModel.create
      .mockResolvedValueOnce({ id: 10, name: 'backend' })
      .mockResolvedValueOnce({ id: 11, name: 'frontend' })

    // stub de retorno final
    const ret = {
      id: 1, title: 'New', description: 'D', completed: true, dueDate: null,
      createdAt: new Date(), updatedAt: new Date(), tags: ['backend', 'frontend']
    };
    // sobrescribo findOne del service para no re-mockear todo el include
    (service as any).findOne = jest.fn().mockResolvedValue(ret);

    const out = await service.update(1, { title: 'New', completed: true, tags: ['backend', 'frontend'] } as any);

    expect(saved.update).toHaveBeenCalledWith(expect.objectContaining({ title: 'New', completed: true }));
    expect(saved.$set).toHaveBeenCalledWith('tags', [10, 11]);
    expect(out.tags).toEqual(['backend', 'frontend']);
  });

  it('remove lanza 404 si no borra filas', async () => {
    taskModel.destroy.mockResolvedValue(0);
    await expect(service.remove(1)).rejects.toThrow(NotFoundException);
  });

  it('remove borra y devuelve {deleted:true}', async () => {
    taskModel.destroy.mockResolvedValue(1);
    const out = await service.remove(1);
    expect(out).toEqual({ deleted: true });
  });
});
