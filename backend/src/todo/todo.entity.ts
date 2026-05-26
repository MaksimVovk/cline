import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm';

@Entity()
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Index()
  @Column()
  title: string;

  @Index()
  @Column({ default: false })
  is_completed: boolean;

  @Index()
  @Column({ type: 'text' })
  due_date: string;

  @Index()
  @CreateDateColumn()
  created_at: Date;
}