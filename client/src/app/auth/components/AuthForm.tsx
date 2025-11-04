'use client';

import { SubmitHandler, useForm } from 'react-hook-form';
import { Button, TextField } from '@mui/material';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { FormData } from '../types';

interface AuthFormProps {
  authType: 'login' | 'register';
  setAuthType: (type: 'login' | 'register') => void;
}

export default function AuthForm({ authType, setAuthType }: AuthFormProps) {
  const { setAuthorized, setUser } = useAuthStore();
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      const endpoint = authType === 'register' ? '/auth/register' : '/auth/login';
      const res = await api.post(endpoint, data, { withCredentials: true });

      if (res.data.user) {
        setAuthorized(true);
        setUser(res.data.user);
        router.push('/');
      }
    } catch (err: any) {
      console.error('Error:', err.response?.data || err.message);
    }
  };

  return (
    <>
      {authType === 'register' && (
        <TextField
          label="Name"
          variant="outlined"
          {...register('name', { required: 'Name required', maxLength: { value: 20, message: 'Max 20 chars' } })}
          error={!!errors.name}
          helperText={errors.name?.message as string}
        />
      )}

      <TextField
        label="Email"
        variant="outlined"
        {...register('email', { required: 'Email required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
        error={!!errors.email}
        helperText={errors.email?.message as string}
      />

      <TextField
        label="Password"
        type="password"
        variant="outlined"
        {...register('password', { required: 'Password required', minLength: 8, maxLength: 20 })}
        error={!!errors.password}
        helperText={errors.password?.message as string}
      />

      <Button variant="outlined" onClick={handleSubmit(onSubmit)}>
        {authType === 'register' ? 'Register' : 'Login'}
      </Button>

      <Button variant="text" onClick={() => setAuthType(authType === 'register' ? 'login' : 'register')}>
        {authType === 'register' ? 'Already have an account? Login' : "Don't have an account? Register"}
      </Button>
    </>
  );
}
