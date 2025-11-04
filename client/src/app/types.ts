export interface Task {
  id: number;
  name: string;
  description?: string;
  userId: number;
  completed: boolean;
}

export interface TaskForm {
  name: string;
  description?: string;
  completed?: boolean;
}
