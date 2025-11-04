import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {UserEntity} from "./entities/user.entity";
import {TaskEntity} from "../tasks/entities/task.entity";

interface CreateUserDto {
  email: string;
  name: string;
  password: string;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepo: Repository<UserEntity>,
    @InjectRepository(TaskEntity)
    private readonly tasksRepo: Repository<TaskEntity>,
  ) {}

  async create(dto: CreateUserDto): Promise<UserEntity> {
    const user = this.usersRepo.create(dto);
    return await this.usersRepo.save(user);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return await this.usersRepo.findOne({ where: { email } });
  }

  async findById(id: number): Promise<UserEntity | null> {
    return await this.usersRepo.findOne({ where: { id } });
  }

  async findAll(): Promise<UserEntity[]> {
    return await this.usersRepo.find();
  }

  async remove(id: number): Promise<void> {
    await this.usersRepo.delete(id);
  }

  async getUserTasks(userId: number): Promise<TaskEntity[]> {
    return this.tasksRepo
      .createQueryBuilder('task')
      .leftJoinAndSelect('task.owner', 'owner')
      .leftJoinAndSelect('task.users', 'taskUser')
      .leftJoinAndSelect('taskUser.user', 'user')
      .where('owner.id = :userId', { userId })
      .orWhere('user.id = :userId', { userId })
      .getMany();
  }

}
