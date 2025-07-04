/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  Query,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { Task } from './entities/task.entity';

@ApiTags('Tasks')
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva tarea' })
  @ApiResponse({
    status: 201,
    description: 'Tarea creada correctamente',
    type: Task,
  })
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las tareas con filtros' })
  @ApiQuery({ name: 'completed', required: false, type: Boolean })
  @ApiQuery({
    name: 'dueDate',
    required: false,
    type: String,
    description: 'Fecha en formato ISO',
  })
  @ApiResponse({ status: 200, description: 'Lista de tareas', type: [Task] })
  findAll(
    @Query('completed') completed?: string,
    @Query('dueDate') dueDate?: string,
  ) {
    let completedFilter: boolean | undefined;
    if (completed === 'true') completedFilter = true;
    else if (completed === 'false') completedFilter = false;

    let dueDateFilter: Date | undefined;
    if (dueDate) {
      const date = new Date(dueDate);
      if (!isNaN(date.getTime())) {
        dueDateFilter = date;
      }
    }

    return this.tasksService.findAll({
      completed: completedFilter,
      dueDate: dueDateFilter,
    });
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una tarea' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Tarea actualizada', type: Task })
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(+id, updateTaskDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una tarea' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Tarea eliminada' })
  remove(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }
}
