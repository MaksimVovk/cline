import { IsString, IsISO8601, MinLength } from 'class-validator';

export class CreateTodoDto {
  @IsString()
  @MinLength(1, { message: 'Title must be at least 1 character long' })
  title: string;

  @IsISO8601({}, { message: 'due_date must be a valid ISO8601 date string' })
  due_date: string;
}