import { IsOptional, IsBoolean, IsDateString, IsIn } from 'class-validator';
import { Transform } from 'class-transformer';

export class FilterTasksDto {
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return undefined;
  })
  completed?: boolean;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsOptional()
  @IsIn(['title', 'createdAt', 'dueDate', 'completed'])
  sortBy?: 'title' | 'createdAt' | 'dueDate' | 'completed' = 'createdAt';

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}
