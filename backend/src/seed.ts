/* eslint-disable prettier/prettier */
import { Sequelize } from 'sequelize-typescript';
import * as dotenv from 'dotenv';
import { Task } from './tasks/entities/task.entity';
import { envs } from './config/env';
import { Tag } from './tags/entities/tag.entity';

dotenv.config();

const sequelize = new Sequelize({
  dialect: 'postgres',
  host: envs.DB_HOST || 'localhost',
  port: envs.DB_PORT || 5432,
  username: envs.DB_USERNAME || 'postgres',
  password: envs.DB_PASSWORD || 'postgres',
  database: envs.DB_NAME || 'my_database',
  models: [Task, Tag],
  logging: false,
});

const tagNames = [
  'trabajo',
  'personal',
  'urgente',
  'casa',
  'idea',
  'estudio',
  'prioridad-baja',
  'prioridad-media',
  'prioridad-alta',
];

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Conexión a DB establecida');

    await sequelize.sync({ force: true });
    console.log('Base de datos sincronizada');

    await Tag.bulkCreate(tagNames.map((name) => ({ name }) as Tag));
    console.log('Tags creados');

    const allTags = await Tag.findAll();
    const allTagNames = allTags.map((tag) => tag.dataValues.name);

    const tasks = Array.from({ length: 15 }).map((_, i) => {
      const tagsForTask = allTagNames
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.floor(Math.random() * 2) + 2);

      return {
        title: `Tarea número ${i + 1}`,
        description: `Descripción de la tarea ${i + 1}`,
        completed: i % 3 === 0,
        tags: tagsForTask,
        dueDate: new Date(Date.now() + i * 86400000).toISOString(),
      };
    });

    await Task.bulkCreate(tasks);
    console.log('Tareas creadas con éxito');

    process.exit();
  } catch (error) {
    console.error('Error durante la seed', error);
    process.exit(1);
  }
}

seed()
  .then(() => {
    console.log('Seed ejecutado correctamente');
  })
  .catch((err) => {
    console.error('Error al ejecutar seed:', err);
  });
