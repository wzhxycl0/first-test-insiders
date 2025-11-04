import {Controller, Get, Param} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id/tasks')
  async getUserTasks(@Param('id') id: string) {
    const userId = Number(id);
    return this.usersService.getUserTasks(userId);
  }
}
