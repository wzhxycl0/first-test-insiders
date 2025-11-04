'use client';

import { useState } from 'react';
import { Paper, Typography } from '@mui/material';
import AuthForm from './components/AuthForm';

export default function AuthPage() {
  const [authType, setAuthType] = useState<'login' | 'register'>('register');

  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Paper sx={{ padding: '50px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Typography variant="h4">{authType === 'register' ? 'Register' : 'Login'}</Typography>
        <AuthForm authType={authType} setAuthType={setAuthType} />
      </Paper>
    </div>
  );
}
