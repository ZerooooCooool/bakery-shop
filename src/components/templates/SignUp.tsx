import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import type {LoginData} from "../../utils/app-types.ts";

type Props = { func: (data: LoginData) => void | Promise<void> };

export default function SignUp({ func }: Props) {
  const [login, setLogin] = React.useState('');
  const [password, setPassword] = React.useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await func({ login, password });
  };

  return (
    <Box sx={{ minHeight: 'calc(100dvh - 120px)', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <CssBaseline />
      <Card sx={{ p: 4, width: 360, maxWidth: '90vw' }}>
        <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
          Sign up
        </Typography>
        <Box component="form" onSubmit={onSubmit}>
          <Stack spacing={2}>
            <TextField label="Email" type="email" value={login} onChange={(e) => setLogin(e.target.value)} required fullWidth/>
            <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth/>
            <Button type="submit" variant="contained" fullWidth>Sign up</Button>
            <Divider />
            <Typography variant="body2" sx={{ textAlign: 'center' }}>
              Уже есть аккаунт? <Link href="/login">Sign in</Link>
            </Typography>
          </Stack>
        </Box>
      </Card>
    </Box>
  );
}