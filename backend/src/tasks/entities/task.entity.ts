/* eslint-disable prettier/prettier */
import {
  Table,
  Column,
  Model,
  DataType,
  AllowNull,
  Default,
} from 'sequelize-typescript';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';
import { ApiProperty } from '@nestjs/swagger';

@Table({
  tableName: 'tasks',
  timestamps: true,
})
export class Task extends Model<CreateTaskDto, UpdateTaskDto> {
  @AllowNull(false)
  @Column(DataType.STRING)
  @ApiProperty()
  title: string;

  @AllowNull(true)
  @Column(DataType.TEXT)
  @ApiProperty()
  description: string;

  @Default(false)
  @Column(DataType.BOOLEAN)
  @ApiProperty()
  completed: boolean;

  @AllowNull(true)
  @Column(DataType.ARRAY(DataType.STRING))
  @ApiProperty()
  tags: string[];

  @AllowNull(true)
  @Column(DataType.DATE)
  @ApiProperty()
  dueDate: Date;
}
