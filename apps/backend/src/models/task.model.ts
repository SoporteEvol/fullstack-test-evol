import { Table, Column, DataType, Model, BelongsToMany } from 'sequelize-typescript';
import { Tag } from './tag.model';
import { TaskTag } from './taskTag.model';

// modelo task para manejar las tareas
@Table({ tableName: 'tasks' })
export class Task extends Model<Task> {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  id!: number;

  @Column({ type: DataType.STRING, allowNull: false })
  title!: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  description?: string;

  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  completed!: boolean;

  @Column({ type: DataType.DATE, allowNull: true })
  dueDate?: Date | null;

  // timestamps
  @Column({ type: DataType.DATE, allowNull: false, defaultValue: DataType.NOW })
  createdAt!: Date;

  @Column({ type: DataType.DATE, allowNull: false, defaultValue: DataType.NOW })
  updatedAt!: Date;

  // relacion muchos a muchos con tags
  @BelongsToMany(() => Tag, () => TaskTag)
  tags!: Array<Tag & { TaskTag: TaskTag }>;
}
