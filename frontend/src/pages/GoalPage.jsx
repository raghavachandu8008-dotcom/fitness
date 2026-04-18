import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  Container, 
  Title, 
  Text, 
  Button, 
  Group, 
  Paper, 
  Stack, 
  TextInput, 
  NumberInput, 
  Modal, 
  SimpleGrid,
  ActionIcon,
  Progress,
  Badge,
  Box,
  RingProgress
} from '@mantine/core';
import { Plus, Trash2, Edit3, Target, CheckCircle2, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GoalPage = () => {
  const { user } = useContext(AuthContext);
  const [goals, setGoals] = useState([]);
  const [formData, setFormData] = useState({
    goalType: '', targetValue: 0, currentValue: 0, unit: '', deadline: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (user) {
      const stored = localStorage.getItem('fakeGoals');
      if (stored) setGoals(JSON.parse(stored));
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    let updatedGoals = [...goals];
    if (isEditing) {
      updatedGoals = updatedGoals.map(g => g.id === currentId ? { ...g, ...formData } : g);
    } else {
      updatedGoals = [{ id: Date.now().toString(), userId: user.id, ...formData }, ...updatedGoals];
    }
    localStorage.setItem('fakeGoals', JSON.stringify(updatedGoals));
    setGoals(updatedGoals);
    setOpened(false);
    resetForm();
  };

  const handleDelete = (id) => {
    const updatedGoals = goals.filter(g => g.id !== id);
    localStorage.setItem('fakeGoals', JSON.stringify(updatedGoals));
    setGoals(updatedGoals);
  };

  const handleEdit = (goal) => {
    setIsEditing(true);
    setCurrentId(goal.id);
    setFormData({ ...goal });
    setOpened(true);
  };

  const resetForm = () => {
    setFormData({ goalType: '', targetValue: 0, currentValue: 0, unit: '', deadline: '' });
    setIsEditing(false);
    setCurrentId(null);
  };

  return (
    <Container size="xl" py="xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Group justify="space-between" mb="xl">
          <Stack gap={0}>
            <Title order={1} fw={900}>Fitness Goals</Title>
            <Text c="dimmed">Set targets, stay consistent, celebrate wins.</Text>
          </Stack>
          <Button 
            onClick={() => { resetForm(); setOpened(true); }} 
            leftSection={<Plus size={18} />}
            color="teal"
            radius="md"
            size="md"
            component={motion.button}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            New Goal
          </Button>
        </Group>

        <Modal 
          opened={opened} 
          onClose={() => setOpened(false)} 
          title={<Title order={3}>{isEditing ? 'Update Goal' : 'Create New Goal'}</Title>}
          radius="md"
        >
          <form onSubmit={handleSubmit}>
            <Stack gap="md">
              <TextInput label="Goal Description" value={formData.goalType} onChange={(e) => setFormData({...formData, goalType: e.target.value})} placeholder="e.g. Run Marathon, Lose Weight" required radius="md" />
              <Group grow>
                <NumberInput label="Target Value" value={formData.targetValue} onChange={(v) => setFormData({...formData, targetValue: v})} required radius="md" />
                <NumberInput label="Current Progress" value={formData.currentValue} onChange={(v) => setFormData({...formData, currentValue: v})} required radius="md" />
              </Group>
              <TextInput label="Unit" value={formData.unit} onChange={(e) => setFormData({...formData, unit: e.target.value})} placeholder="e.g. km, kg, sessions" required radius="md" />
              <TextInput label="Deadline" type="date" value={formData.deadline} onChange={(e) => setFormData({...formData, deadline: e.target.value})} required radius="md" />
              <Button type="submit" fullWidth color="teal" mt="md" radius="md">{isEditing ? 'Update' : 'Create'}</Button>
            </Stack>
          </form>
        </Modal>

        <AnimatePresence mode="popLayout">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl">
            {goals.map((goal) => {
              const progress = Math.min((goal.currentValue / goal.targetValue) * 100, 100);
              const isCompleted = progress === 100;

              return (
                <motion.div
                  key={goal.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Paper p="xl" radius="md" withBorder>
                    <Group justify="space-between" mb="lg">
                      <Group gap="md">
                        <Box p="sm" style={{ backgroundColor: isCompleted ? 'var(--mantine-color-green-light)' : 'var(--mantine-color-teal-light)', borderRadius: '12px' }}>
                          {isCompleted ? <Trophy size={24} color="var(--mantine-color-green-6)" /> : <Target size={24} color="var(--mantine-color-teal-6)" />}
                        </Box>
                        <Stack gap={0}>
                          <Title order={4}>{goal.goalType}</Title>
                          <Text size="xs" c="dimmed">Deadline: {goal.deadline}</Text>
                        </Stack>
                      </Group>
                      <Group gap={5}>
                        <ActionIcon variant="subtle" color="blue" onClick={() => handleEdit(goal)}><Edit3 size={18} /></ActionIcon>
                        <ActionIcon variant="subtle" color="red" onClick={() => handleDelete(goal.id)}><Trash2 size={18} /></ActionIcon>
                      </Group>
                    </Group>

                    <Stack gap="xs">
                      <Group justify="space-between">
                        <Text fw={700} size="sm">{goal.currentValue} / {goal.targetValue} <Text component="span" fw={400} c="dimmed">{goal.unit}</Text></Text>
                        <Text size="sm" fw={700} c={isCompleted ? 'green' : 'teal'}>{Math.round(progress)}%</Text>
                      </Group>
                      <Progress 
                        value={progress} 
                        color={isCompleted ? 'green' : 'teal'} 
                        size="xl" 
                        radius="xl" 
                        animated={!isCompleted}
                        striped={!isCompleted}
                      />
                    </Stack>

                    {isCompleted && (
                      <Group mt="md" gap="xs" c="green.6">
                        <CheckCircle2 size={16} />
                        <Text size="sm" fw={700}>Goal Accomplished!</Text>
                      </Group>
                    )}
                  </Paper>
                </motion.div>
              );
            })}
          </SimpleGrid>
        </AnimatePresence>

        {goals.length === 0 && (
          <Paper p={50} radius="md" withBorder style={{ textAlign: 'center', background: 'transparent', borderStyle: 'dashed' }}>
            <Target size={48} color="var(--mantine-color-dark-3)" style={{ marginBottom: '1rem' }} />
            <Text c="dimmed" size="lg">No goals set yet. Aim for greatness!</Text>
            <Button variant="outline" color="teal" mt="md" radius="md" onClick={() => setOpened(true)}>Set your first goal</Button>
          </Paper>
        )}
      </motion.div>
    </Container>
  );
};

export default GoalPage;
