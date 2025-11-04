'use client';

import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Button, Checkbox } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { api } from '@/lib/api';
import React, {Fragment, useState} from 'react';
import { Task } from "../page";

interface TaskTableProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

interface TaskForm {
  name: string;
  description?: string;
}

export default function TaskTable({ tasks, setTasks }: TaskTableProps) {
  const { control, handleSubmit, formState: { errors } } = useForm<TaskForm>();
  const [editTaskId, setEditTaskId] = useState<number | null>(null);

  const onEditSubmit = async (taskId: number, data: TaskForm) => {
    try {
      const res = await api.patch<Task>(`/tasks/${taskId}`, data);
      setTasks(tasks.map(t => t.id === taskId ? res.data : t));
      setEditTaskId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (taskId: number) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleCompleted = async (task: Task) => {
    if (!task.id) return;

    try {
      const res = await api.patch<Task>(`/tasks/${task.id}`, { completed: !task.completed });
      setTasks(tasks.map(t => t.id === task.id ? res.data : t));
    } catch (err) {
      console.error(err);
    }
  };


  return (
    <TableContainer sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Task</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Completed</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map(task => (
            <Fragment key={task.id}>
              <TableRow key={task.id}>
                <TableCell>
                  {editTaskId === task.id ? (
                    <Controller
                      name="name"
                      control={control}
                      defaultValue={task.name}
                      rules={{ required: true, maxLength: 100 }}
                      render={({ field }) => (
                        <TextField {...field} size="small" error={!!errors.name} helperText={errors.name ? "Required / max 100 chars" : ""} />
                      )}
                    />
                  ) : task.name}
                </TableCell>

                <TableCell>
                  {editTaskId === task.id ? (
                    <Controller
                      name="description"
                      control={control}
                      defaultValue={task.description || ""}
                      rules={{ maxLength: 4096 }}
                      render={({ field }) => (
                        <TextField {...field} size="small" multiline rows={2} error={!!errors.description} helperText={errors.description ? "Max 4096 chars" : ""} />
                      )}
                    />
                  ) : task.description || '-'}
                </TableCell>

                <TableCell>
                  <Checkbox checked={task.completed} onChange={() => toggleCompleted(task)} />
                </TableCell>

                <TableCell align="right">
                  {editTaskId === task.id ? (
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                      <Button size="small" variant="outlined" onClick={handleSubmit((data) => onEditSubmit(task.id, data))}>Confirm</Button>
                      <Button size="small" variant="outlined" color="secondary" onClick={() => setEditTaskId(null)}>Cancel</Button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                      <Button size="small" variant="outlined" onClick={() => setEditTaskId(task.id)}>Edit</Button>
                      <Button size="small" variant="outlined" color="error" onClick={() => handleDelete(task.id)}>Delete</Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            </Fragment>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
