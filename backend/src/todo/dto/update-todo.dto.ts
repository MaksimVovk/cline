import { IsString, IsOptional, IsISO8601, IsBoolean, MinLength } from 'class-validator';

export class UpdateTodoDto {
  @IsOptional()
  @IsString()
  @MinLength(1, { message: 'Title must be at least 1 character long' })
  title?: string;

  @IsOptional()
  @IsISO8601({}, { message: 'due_date must be a valid ISO8601 date string' })
  due_date?: string;

  @IsOptional()
  @IsBoolean()
  is_completed?: boolean;
}