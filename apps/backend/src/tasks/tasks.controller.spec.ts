import { TasksController } from './tasks.controller';

describe('TasksController', () => {
  const service: any = {
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  let controller: TasksController;

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new TasksController(service);
  });

  it('GET /api/tasks delega en service.findAll', async () => {
    service.findAll.mockResolvedValue([{ id: 1 }]);
    const out = await controller.findAll({ completed: 'true' });
    expect(service.findAll).toHaveBeenCalledWith({ completed: 'true' });
    expect(out).toEqual([{ id: 1 }]);
  });

  it('POST /api/tasks delega en service.create', async () => {
    service.create.mockResolvedValue({ id: 1, title: 'A' });
    const out = await controller.create({ title: 'A' } as any);
    expect(service.create).toHaveBeenCalled();
    expect(out.id).toBe(1);
  });

  it('PUT /api/tasks/:id delega en service.update', async () => {
    service.update.mockResolvedValue({ id: 5, title: 'B' });
    const out = await controller.update('5', { title: 'B' } as any);
    expect(service.update).toHaveBeenCalledWith(5, { title: 'B' });
    expect(out.id).toBe(5);
  });

  it('DELETE /api/tasks/:id delega en service.remove', async () => {
    service.remove.mockResolvedValue({ deleted: true });
    const out = await controller.remove('7');
    expect(service.remove).toHaveBeenCalledWith(7);
    expect(out).toEqual({ deleted: true });
  });
});
