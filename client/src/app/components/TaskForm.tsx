'use client';

import { TextField, Button } from '@mui/material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { TaskForm } from '../types';

interface Props {
  onSubmit: SubmitHandler<TaskForm>;
}

export default function TaskFormComponent({ onSubmit }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<TaskForm>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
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
  );
}
