import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Task } from './models/task.model';
import { Tag } from './models/tag.model';
import { TaskTag } from './models/taskTag.model';
import { TasksController } from './tasks/tasks.controller';
import { TasksService } from './tasks/tasks.service';
import { TagsController } from './tags/tags.controller';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost', // Host DB (desde .env o valor por defecto)
      port: Number(process.env.DATABASE_PORT || 5432), 
      username: process.env.DATABASE_USER || 'postgres', 
      password: process.env.DATABASE_PASS || 'postgres', 
      database: process.env.DATABASE_NAME || 'evol_todo', 
      models: [Task, Tag, TaskTag], // Registro de los modelos que usarán Sequelize
      autoLoadModels: true, // Carga automática de modelos
      synchronize: false,   //  No sincronizar en producción (se usan migrations)
      logging: false        // Desactiva logs SQL en consola
    }),

    // Importar modelos específicos para usarlos en servicios y controladores
    SequelizeModule.forFeature([Task, Tag, TaskTag])
  ],

  // Controladores: definen las rutas de acceso HTTP (API REST)
  controllers: [TasksController, TagsController],

  // Proveedores/Servicios: lógica de negocio de la app
  providers: [TasksService],
})
export class AppModule {}
