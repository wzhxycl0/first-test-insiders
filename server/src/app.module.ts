import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import {UserEntity} from "./users/entities/user.entity";
import {TypeOrmModule} from "@nestjs/typeorm";
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';
import {TaskEntity} from "./tasks/entities/task.entity";

@Module({
  imports: [UsersModule, TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'postgres',
    database: 'first_test_insiders',
    entities: [UserEntity, TaskEntity],
    synchronize: true,
  }), AuthModule, TasksModule],
})
export class AppModule {}
