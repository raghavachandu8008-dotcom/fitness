import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  Group, 
  Button, 
  Text, 
  Box, 
  ActionIcon, 
  useMantineColorScheme, 
  useComputedColorScheme,
  Container
} from '@mantine/core';
import { 
  Activity, 
  LogOut, 
  LayoutDashboard, 
  Target, 
  Sun, 
  Moon 
} from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <Box 
      component={motion.nav}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      style={{ 
        height: '70px', 
        display: 'flex', 
        alignItems: 'center', 
        borderBottom: '1px solid var(--mantine-color-default-border)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: 'var(--mantine-color-body)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <Container size="xl" style={{ width: '100%' }}>
        <Group justify="space-between" h="100%">
          <Group gap="xs" component={Link} to="/dashboard" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ rotate: 15 }}>
              <Activity size={28} color="var(--mantine-color-teal-6)" />
            </motion.div>
            <Text fw={900} size="xl" visibleFrom="xs">FitTrack<span style={{ color: 'var(--mantine-color-teal-6)' }}>Pro</span></Text>
          </Group>

          <Group gap="md">
            <Group gap={5} visibleFrom="sm">
              {[
                { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
                { label: 'Workouts', path: '/workouts', icon: Activity },
                { label: 'Goals', path: '/goals', icon: Target },
              ].map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  variant={isActive(item.path) ? 'light' : 'subtle'}
                  color="teal"
                  leftSection={<item.icon size={18} />}
                  radius="md"
                >
                  {item.label}
                </Button>
              ))}
            </Group>

            <Group gap="xs">
              <ActionIcon
                onClick={() => setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light')}
                variant="default"
                size="lg"
                aria-label="Toggle color scheme"
                radius="md"
              >
                {computedColorScheme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </ActionIcon>

              <Button 
                onClick={handleLogout} 
                variant="filled" 
                color="red" 
                radius="md"
                leftSection={<LogOut size={18} />}
              >
                Logout
              </Button>
            </Group>
          </Group>
        </Group>
      </Container>
    </Box>
  );
};

export default Navbar;
