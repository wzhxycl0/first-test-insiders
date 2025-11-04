'use client';

import { useAuthStore } from '@/store/useAuthStore';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Paper, Typography, Button, TextField } from '@mui/material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { api } from '@/lib/api';
import TaskTable from "@/app/components/TaskTable";

interface TaskForm {
  name: string;
  description?: string;
}

export interface Task {
  id: number;
  name: string;
  description?: string;
  userId: number;
  completed: boolean;
}

export default function HomePage() {
  const { isAuthorized, user } = useAuthStore();
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [addNewTask, setAddNewTask] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TaskForm>();

  useEffect(() => {
    if (!isAuthorized) return router.push('/auth');
    if (user?.id) {
      api.get<Task[]>(`/tasks/user/${user.id}`)
        .then(res => setTasks(res.data))
        .catch(console.error);
    }
  }, [isAuthorized, user]);

  const onSubmit: SubmitHandler<TaskForm> = async (data) => {
    if (!user?.id) return;

    try {
      const res = await api.post<Task>('/tasks', { ...data, userId: user.id });
      setTasks([...tasks, res.data]);
      reset();
      setAddNewTask(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Paper sx={{ padding: 5, display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h4" sx={{ textAlign: 'center' }}>
        Welcome {user?.name}
      </Typography>

      <Typography variant="h5" sx={{ mt: 2 }}>Your tasks</Typography>

      <TaskTable tasks={tasks} setTasks={setTasks} />

      {!addNewTask && (
        <Button sx={{ mt: 2 }} variant="text" onClick={() => setAddNewTask(true)}>
          Add new task
        </Button>
      )}

      {addNewTask && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 2 }}
        >
          <TextField
            label="Task name"
            variant="outlined"
            {...register("name", { required: "Task name is required", maxLength: { value: 100, message: "Max 100 chars" } })}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            label="Description (optional)"
            variant="outlined"
            multiline
            rows={4}
            {...register("description", { maxLength: { value: 4096, message: "Max 4096 chars" } })}
            error={!!errors.description}
            helperText={errors.description?.message}
          />
          <Button type="submit" variant="text">Confirm</Button>
        </form>
      )}
    </Paper>
  );
}
