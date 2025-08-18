import { Controller, Get } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Tag } from '../models/tag.model';

@Controller('api/tags')
export class TagsController {
  constructor(@InjectModel(Tag) private tagModel: typeof Tag) {}

  @Get()
  async findAll() {
    const rows = await this.tagModel.findAll({ order: [['name','ASC']] });
    return rows.map(r => r.name);
  }
}
