import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('TasksController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /api/tasks - debe crear una tarea', async () => {
    const dto = {
      title: 'Tarea de integración',
      description: 'Test de integración',
      completed: false,
      tags: ['test'],
      dueDate: new Date(),
    };
    const res = await request(app.getHttpServer())
      .post('/api/tasks')
      .send(dto)
      .expect(201);

    expect(res.body.title).toBe(dto.title);
    expect(res.body.completed).toBe(false);
  });

  it('GET /api/tasks - debe obtener todas las tareas', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/tasks')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
  });

  it('PUT /api/tasks/:id - debe actualizar una tarea', async () => {
    // Primero crea una tarea
    const createRes = await request(app.getHttpServer())
      .post('/api/tasks')
      .send({
        title: 'Actualizar tarea',
        description: 'Desc',
        completed: false,
        tags: [],
        dueDate: new Date(),
      });
    const id = createRes.body.id;

    // Ahora actualiza la tarea
    const updateRes = await request(app.getHttpServer())
      .put(`/api/tasks/${id}`)
      .send({ title: 'Tarea actualizada' })
      .expect(200);

    expect(updateRes.body.title).toBe('Tarea actualizada');
  });

  it('DELETE /api/tasks/:id - debe eliminar una tarea', async () => {
    // Primero crea una tarea
    const createRes = await request(app.getHttpServer())
      .post('/api/tasks')
      .send({
        title: 'Eliminar tarea',
        description: 'Desc',
        completed: false,
        tags: [],
        dueDate: new Date(),
      });
    const id = createRes.body.id;

    // Ahora elimina la tarea
    await request(app.getHttpServer()).delete(`/api/tasks/${id}`).expect(204);
  });

  it('GET /api/tags - debe obtener los tags únicos', async () => {
    const res = await request(app.getHttpServer()).get('/api/tags').expect(200);

    expect(Array.isArray(res.body)).toBe(true);
  });
});
