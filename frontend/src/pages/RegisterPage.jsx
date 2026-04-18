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
  NumberInput,
  SimpleGrid,
  ActionIcon,
  useMantineColorScheme,
  useComputedColorScheme
} from '@mantine/core';
import { Activity, Mail, Lock, User, UserPlus, Ruler, Weight, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '', password: '', name: '', age: '', height: '', weight: ''
  });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await register(formData);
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
      overflow: 'hidden',
      padding: '2rem 0'
    }}>
      <Box style={{ position: 'absolute', top: '-10%', right: '-10%', width: '40%', height: '40%', borderRadius: '50%', background: 'radial-gradient(circle, var(--mantine-color-teal-9) 0%, transparent 70%)', opacity: 0.1, zIndex: 0 }} />
      <Box style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '40%', height: '40%', borderRadius: '50%', background: 'radial-gradient(circle, var(--mantine-color-blue-9) 0%, transparent 70%)', opacity: 0.1, zIndex: 0 }} />

      <Container size={500} style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box ta="center" mb="xl">
            <Activity size={48} color="var(--mantine-color-teal-6)" />
            <Title fw={900} size={32} mt="md">Start Your Journey</Title>
            <Text c="dimmed" size="sm">Create your personal health profile</Text>
          </Box>

          <Paper p={30} radius="md" withBorder shadow="xl">
            <form onSubmit={handleSubmit}>
              <Stack gap="md">
                <TextInput 
                  label="Full Name" 
                  name="name"
                  placeholder="John Doe" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  leftSection={<User size={16} />}
                  radius="md"
                />
                <TextInput 
                  label="Email Address" 
                  name="email"
                  placeholder="hello@fittrack.com" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  leftSection={<Mail size={16} />}
                  radius="md"
                />
                
                <SimpleGrid cols={2}>
                  <NumberInput 
                    label="Age" 
                    placeholder="25" 
                    value={formData.age} 
                    onChange={(v) => setFormData({...formData, age: v})}
                    required 
                    radius="md"
                  />
                  <PasswordInput 
                    label="Password" 
                    name="password"
                    placeholder="Min. 8 characters" 
                    value={formData.password} 
                    onChange={handleChange} 
                    required 
                    leftSection={<Lock size={16} />}
                    radius="md"
                  />
                </SimpleGrid>

                <SimpleGrid cols={2}>
                  <NumberInput 
                    label="Height (cm)" 
                    placeholder="175" 
                    value={formData.height} 
                    onChange={(v) => setFormData({...formData, height: v})}
                    required 
                    leftSection={<Ruler size={16} />}
                    radius="md"
                  />
                  <NumberInput 
                    label="Weight (kg)" 
                    placeholder="70" 
                    value={formData.weight} 
                    onChange={(v) => setFormData({...formData, weight: v})}
                    required 
                    leftSection={<Weight size={16} />}
                    radius="md"
                  />
                </SimpleGrid>

                <Button type="submit" fullWidth mt="xl" color="teal" radius="md" size="md" leftSection={<UserPlus size={18} />}>
                  Create Account
                </Button>
              </Stack>
            </form>

            <Divider label="OR" labelPosition="center" my="lg" />

            <Text c="dimmed" size="sm" ta="center">
              Already have an account?{' '}
              <Link to="/login" style={{ color: 'var(--mantine-color-teal-6)', fontWeight: 700, textDecoration: 'none' }}>
                Sign In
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

export default RegisterPage;
