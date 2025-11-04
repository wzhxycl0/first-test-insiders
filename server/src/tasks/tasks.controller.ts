import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  async create(@Body() body: any) {
    return this.tasksService.create(body);
  }

  @Get('user/:userId')
  async getByUser(@Param('userId') userId: number) {
    return this.tasksService.findByUser(userId);
  }

  @Patch(':id')
  async update(@Param('id') id: number, @Body() body: any) {
    return this.tasksService.update(+id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return this.tasksService.remove(+id);
  }
}
