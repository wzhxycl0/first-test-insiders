import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskEntity } from './entities/task.entity';
import { UserEntity } from '../users/entities/user.entity';

interface CreateTaskDto {
  name: string;
  description?: string;
  userId: number;
}

interface UpdateTaskDto {
  name?: string;
  description?: string;
}

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepo: Repository<TaskEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>
  ) {}

  async create(dto: CreateTaskDto) {
    const user = await this.userRepo.findOne({ where: { id: dto.userId } });
    if (!user) throw new NotFoundException('User not found');

    const task: Partial<TaskEntity> = {
      name: dto.name,
      description: dto.description,
      user,
    };
    return this.taskRepo.save(task);
  }

  async findByUser(userId: number) {
    return this.taskRepo.find({ where: { user: { id: userId } }, relations: ['user'] });
  }

  async update(id: number, dto: UpdateTaskDto) {
    const task = await this.taskRepo.findOne({ where: { id }, relations: ['user'] });
    if (!task) throw new NotFoundException('Task not found');

    Object.assign(task, dto);
    return this.taskRepo.save(task);
  }

  async remove(id: number) {
    const task = await this.taskRepo.findOne({ where: { id } });
    if (!task) throw new NotFoundException('Task not found');
    return this.taskRepo.remove(task);
  }
}
