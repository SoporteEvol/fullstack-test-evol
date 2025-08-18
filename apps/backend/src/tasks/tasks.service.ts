import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Task } from '../models/task.model';
import { Tag } from '../models/tag.model';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task) private taskModel: typeof Task,
    @InjectModel(Tag) private tagModel: typeof Tag,
  ) {}

  /**
   * Lista de tareas con filtros opcionales.
   * - completed (true/false)
   * - rango de fechas (dueFrom / dueTo)
   * - busqueda por titulo/descripcion (search)
   * - tag por nombre
   * - orden dinamico por sortBy + order
   */
  async findAll(query: any) {
    const { completed, tag, search, dueFrom, dueTo, sortBy = 'createdAt', order = 'DESC' } = query;

    // armo el where en base a lo que venga. Mantengo flexible para no romper
    const where: any = {};
    if (completed !== undefined) where.completed = completed === 'true';

    // rango por fecha de vencimiento
    if (dueFrom || dueTo) {
      where.dueDate = {};
      if (dueFrom) where.dueDate[Op.gte] = new Date(dueFrom);
      if (dueTo) where.dueDate[Op.lte] = new Date(dueTo);
    }

    // busqueda full-text simple (ILIKE es de Postgres, case-insensitive)
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // join con Tags. Si viene ?tag=foo, lo vuelvo inner join (required)
    const include: any = [{ model: Tag, through: { attributes: [] } }];
    if (tag) {
      include[0].where = { name: tag };
      include[0].required = true;
    }

    // Nota: sortBy y order vienen de la UI; confio en DTO/validacion para evitar valores raros
    // TODO (mejorable): whitelistear sortBy/order para mas seguridad a futuro
    const items = await this.taskModel.findAll({ where, include, order: [[sortBy, order]] });

    // devuelvo una vista "plana" (tags como string[]) para simplificar el FE
    return items.map(t => ({
      id: t.id,
      title: t.title,
      description: t.description,
      completed: t.completed,
      dueDate: t.dueDate,
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
      tags: t.tags?.map(x => x.name) || []
    }));
  }

  /**
   * Crea una tarea y asocia etiquetas si vienen en el DTO.
   * Normalizo tags (lowercase/trim) para evitar duplicados tipo "Work" vs "work".
   */
  // create()
  async create(dto: CreateTaskDto) {
    const payload = {
      title: dto.title,
      description: dto.description,
      completed: dto.completed ?? false,
      dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
    };
    // 👇 cast para evitar TS2345 con sequelize-typescript
    const task = await this.taskModel.create(payload as any);

    if (dto.tags?.length) {
      const tags = await Promise.all(dto.tags.map((name) => this.findOrCreateTag(name)));
      await task.$set('tags', tags.map(t => t.id));
    }
    return this.findOne(task.id);
  }

  /**
   * Actualiza una tarea existente. Permito actualizacion parcial (merge con valores previos).
   * Si llegan tags, reemplazo el set completo de asociaciones (set, no add).
   */
  // update()
  async update(id: number, dto: UpdateTaskDto) {
    const task = await this.taskModel.findByPk(id, { include: [Tag] });
    if (!task) throw new NotFoundException('Task not found');

    await task.update({
      title: dto.title ?? task.title,
      description: dto.description ?? task.description,
      completed: dto.completed ?? task.completed,
      dueDate: dto.dueDate ? new Date(dto.dueDate) : task.dueDate,
    } as any); // 👈 cast aqui

    if (dto.tags) {
      const tags = await Promise.all(dto.tags.map((name) => this.findOrCreateTag(name)));
      await task.$set('tags', tags.map(t => t.id));
    }
    return this.findOne(task.id);
  }

  /**
   * Elimina una tarea por id. Si no existe, 404.
   */
  async remove(id: number) {
    const rows = await this.taskModel.destroy({ where: { id } });
    if (!rows) throw new NotFoundException('Task not found');
    return { deleted: true };
  }

  /**
   * Busca una tarea por id y la devuelve con sus tags "plana".
   * Mantengo consistencia con el shape de findAll.
   */
  async findOne(id: number) {
    const t = await this.taskModel.findByPk(id, { include: [Tag] });
    if (!t) throw new NotFoundException('Task not found');
    return {
      id: t.id,
      title: t.title,
      description: t.description,
      completed: t.completed,
      dueDate: t.dueDate,
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
      tags: t.tags?.map(x => x.name) || []
    };
  }

  /**
   * Helper para normalizar y crear/encontrar un tag.
   * Uso lower-case + trim para que " Backend " y "backend" sean el mismo.
   */
  async findOrCreateTag(name: string) {
    const normalized = name.trim().toLowerCase();
    let tag = await this.tagModel.findOne({ where: { name: normalized } });
    if (!tag) {
      tag = await this.tagModel.create({ name: normalized } as any);
    }
    return tag;
  }



}
