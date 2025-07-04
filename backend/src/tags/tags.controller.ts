/* eslint-disable prettier/prettier */
import { Controller, Get } from '@nestjs/common';
import { TagsService } from './tags.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Tags')
@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}
  @Get()
  @ApiOperation({ summary: 'Obtener todas las etiquetas disponibles' })
  @ApiResponse({
    status: 200,
    description: 'Lista de etiquetas',
    type: [String],
  })
  findAll() {
    return this.tagsService.findAll();
  }
}
