'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Paper, Typography, Button } from '@mui/material';
import axios from 'axios';

interface Task {
  id: number;
  name: string;
  description?: string;
  userId: number;
}

export default function TaskDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    if (!params.id) return;

    axios.get<Task>(`http://localhost:3001/tasks/${params.id}`, { withCredentials: true })
      .then(res => setTask(res.data))
      .catch(err => console.error(err));
  }, [params.id]);

  if (!task) return <Typography>Loading...</Typography>;

  return (
    <Paper sx={{ padding: 5 }}>
      <Typography variant="h4">{task.name}</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        {task.description || 'No description'}
      </Typography>

      <Button sx={{ mt: 2 }} variant="outlined" onClick={() => router.push('/')}>
        Back to tasks
      </Button>
    </Paper>
  );
}
