import { Table, Column, Model, ForeignKey } from 'sequelize-typescript';
import { Task } from './task.model';
import { Tag } from './tag.model';

@Table({ tableName: 'task_tags', timestamps: false })
export class TaskTag extends Model<TaskTag> {
  @ForeignKey(() => Task)
  @Column
  taskId!: number;

  @ForeignKey(() => Tag)
  @Column
  tagId!: number;
}
