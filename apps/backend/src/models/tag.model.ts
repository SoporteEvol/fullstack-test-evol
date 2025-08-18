import { Table, Column, DataType, Model, BelongsToMany, Unique } from 'sequelize-typescript';
import { Task } from './task.model';
import { TaskTag } from './taskTag.model';

// modelo tag para asociar tareas con etiquetas
@Table({ tableName: 'tags' })
export class Tag extends Model<Tag> {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  id!: number;

  @Unique // nombre unico
  @Column({ type: DataType.STRING, allowNull: false })
  name!: string;

  // relacion muchos a muchos con tasks
  @BelongsToMany(() => Task, () => TaskTag)
  tasks!: Array<Task & { TaskTag: TaskTag }>;
}
