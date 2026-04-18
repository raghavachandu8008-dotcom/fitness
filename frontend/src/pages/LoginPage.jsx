import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  TextInput, 
  PasswordInput, 
  Paper, 
  Title, 
  Text, 
  Container, 
  Button, 
  Stack, 
  Box,
  Group,
  Divider,
  ActionIcon,
  useMantineColorScheme,
  useComputedColorScheme
} from '@mantine/core';
import { Activity, Mail, Lock, UserPlus, LogIn, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) navigate('/dashboard');
  };

  return (
    <Box style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: 'var(--mantine-color-body)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Orbs */}
      <Box style={{ position: 'absolute', top: '-10%', right: '-10%', width: '40%', height: '40%', borderRadius: '50%', background: 'radial-gradient(circle, var(--mantine-color-teal-9) 0%, transparent 70%)', opacity: 0.1, zIndex: 0 }} />
      <Box style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '40%', height: '40%', borderRadius: '50%', background: 'radial-gradient(circle, var(--mantine-color-blue-9) 0%, transparent 70%)', opacity: 0.1, zIndex: 0 }} />

      <Container size={420} style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Box ta="center" mb="xl">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              style={{ display: 'inline-block' }}
            >
              <Activity size={48} color="var(--mantine-color-teal-6)" />
            </motion.div>
            <Title fw={900} size={32} mt="md">Welcome Back</Title>
            <Text c="dimmed" size="sm">Continue your fitness journey today</Text>
          </Box>

          <Paper p={30} radius="md" withBorder shadow="xl">
            <form onSubmit={handleSubmit}>
              <Stack>
                <TextInput 
                  label="Email Address" 
                  placeholder="hello@fittrack.com" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                  leftSection={<Mail size={16} />}
                  radius="md"
                />
                <PasswordInput 
                  label="Password" 
                  placeholder="Your secure password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                  leftSection={<Lock size={16} />}
                  radius="md"
                />
                <Button type="submit" fullWidth mt="xl" color="teal" radius="md" size="md" leftSection={<LogIn size={18} />}>
                  Sign In
                </Button>
              </Stack>
            </form>

            <Divider label="OR" labelPosition="center" my="lg" />

            <Text c="dimmed" size="sm" ta="center">
              Don't have an account?{' '}
              <Link to="/register" style={{ color: 'var(--mantine-color-teal-6)', fontWeight: 700, textDecoration: 'none' }}>
                Join Today
              </Link>
            </Text>
          </Paper>

          <Group justify="center" mt="xl">
            <ActionIcon
              onClick={() => setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light')}
              variant="default"
              size="lg"
              radius="md"
            >
              {computedColorScheme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </ActionIcon>
          </Group>
        </motion.div>
      </Container>
    </Box>
  );
};

export default LoginPage;
