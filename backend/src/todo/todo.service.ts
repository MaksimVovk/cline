import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
  // Simple in-memory cache for frequently accessed data
  private cache: Map<string, Todo[]> = new Map();
  private cacheTimestamp: Map<string, number> = new Map();
  private readonly CACHE_TTL = 30000; // 30 seconds cache TTL

  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
  ) {}

  private getCacheKey(): string {
    return 'todos:all';
  }

  private isCacheValid(key: string): boolean {
    const timestamp = this.cacheTimestamp.get(key);
    if (!timestamp) return false;
    return Date.now() - timestamp < this.CACHE_TTL;
  }

  private invalidateCache(): void {
    this.cache.clear();
    this.cacheTimestamp.clear();
  }

  async findAll(): Promise<Todo[]> {
    const cacheKey = this.getCacheKey();
    
    // Check cache first
    if (this.isCacheValid(cacheKey)) {
      const cached = this.cache.get(cacheKey);
      if (cached) return cached;
    }

    // Query with efficient ordering
    const todos = await this.todoRepository.find({
      order: {
        created_at: 'DESC',
      },
    });

    // Update cache
    this.cache.set(cacheKey, todos);
    this.cacheTimestamp.set(cacheKey, Date.now());

    return todos;
  }

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const todo = this.todoRepository.create(createTodoDto);
    const saved = await this.todoRepository.save(todo);
    
    // Invalidate cache after mutation
    this.invalidateCache();
    
    return saved;
  }

  async update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.findOne(id);
    Object.assign(todo, updateTodoDto);
    const saved = await this.todoRepository.save(todo);
    
    // Invalidate cache after mutation
    this.invalidateCache();
    
    return saved;
  }

  async toggle(id: number): Promise<Todo> {
    const todo = await this.findOne(id);
    todo.is_completed = !todo.is_completed;
    const saved = await this.todoRepository.save(todo);
    
    // Invalidate cache after mutation
    this.invalidateCache();
    
    return saved;
  }

  async remove(id: number): Promise<void> {
    const result = await this.todoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    
    // Invalidate cache after mutation
    this.invalidateCache();
  }

  async findOne(id: number): Promise<Todo> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    return todo;
  }
}