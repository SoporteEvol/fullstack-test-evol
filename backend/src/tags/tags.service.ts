/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { Tag } from './entities/tag.entity';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class TagsService {
  constructor(
    @InjectModel(Tag)
    private tagModel: typeof Tag,
  ) {}
  findAll() {
    return this.tagModel.findAll();
  }
}
