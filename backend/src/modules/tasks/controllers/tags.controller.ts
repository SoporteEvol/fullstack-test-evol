import { Controller, Get } from '@nestjs/common';
import { TaskService } from '../services/tasks.service';

@Controller('api/tags')
export class TagsController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  async getTags(): Promise<string[]> {
    return this.taskService.getTags();
  }
}
