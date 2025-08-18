import { IsString, IsOptional, IsBoolean, IsDateString, IsArray, ArrayNotEmpty } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsOptional()
  @IsArray()
  tags?: string[]; // nombres de tags
}
