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
  Badge,
  Box,
  Divider
} from '@mantine/core';
import { Plus, Trash2, Edit3, Calendar, Clock, Flame, Dumbbell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WorkoutPage = () => {
  const { user } = useContext(AuthContext);
  const [workouts, setWorkouts] = useState([]);
  const [formData, setFormData] = useState({
    workoutType: '', duration: 0, caloriesBurned: 0, workoutDate: new Date().toISOString().split('T')[0]
  });
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (user) fetchWorkouts();
  }, [user]);

  const fetchWorkouts = () => {
    const stored = localStorage.getItem('fakeWorkouts');
    setWorkouts(stored ? JSON.parse(stored) : []);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let updatedWorkouts = [...workouts];
    if (isEditing) {
      updatedWorkouts = updatedWorkouts.map(w => w.id === currentId ? { ...w, ...formData } : w);
    } else {
      updatedWorkouts = [{ id: Date.now().toString(), userId: user.id, ...formData }, ...updatedWorkouts];
    }
    localStorage.setItem('fakeWorkouts', JSON.stringify(updatedWorkouts));
    setWorkouts(updatedWorkouts);
    setOpened(false);
    resetForm();
  };

  const handleDelete = (id) => {
    const updatedWorkouts = workouts.filter(w => w.id !== id);
    localStorage.setItem('fakeWorkouts', JSON.stringify(updatedWorkouts));
    setWorkouts(updatedWorkouts);
  };

  const handleEdit = (workout) => {
    setIsEditing(true);
    setCurrentId(workout.id);
    setFormData({ ...workout });
    setOpened(true);
  };

  const resetForm = () => {
    setFormData({ workoutType: '', duration: 0, caloriesBurned: 0, workoutDate: new Date().toISOString().split('T')[0] });
    setIsEditing(false);
    setCurrentId(null);
  };

  return (
    <Container size="xl" py="xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Group justify="space-between" mb="xl">
          <Stack gap={0}>
            <Title order={1} fw={900}>Your Workouts</Title>
            <Text c="dimmed">Every drop of sweat is a step towards your goal.</Text>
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
            Add Workout
          </Button>
        </Group>

        <Modal 
          opened={opened} 
          onClose={() => setOpened(false)} 
          title={<Title order={3}>{isEditing ? 'Edit Workout' : 'Add New Workout'}</Title>}
          radius="md"
          size="md"
        >
          <form onSubmit={handleSubmit}>
            <Stack gap="md">
              <TextInput label="Workout Type" value={formData.workoutType} onChange={(e) => setFormData({...formData, workoutType: e.target.value})} placeholder="e.g. Running, Yoga, Weightlifting" required radius="md" />
              <Group grow>
                <NumberInput label="Duration (mins)" value={formData.duration} onChange={(v) => setFormData({...formData, duration: v})} required radius="md" />
                <NumberInput label="Calories Burned" value={formData.caloriesBurned} onChange={(v) => setFormData({...formData, caloriesBurned: v})} required radius="md" />
              </Group>
              <TextInput label="Date" type="date" value={formData.workoutDate} onChange={(e) => setFormData({...formData, workoutDate: e.target.value})} required radius="md" />
              <Button type="submit" fullWidth color="teal" mt="md" radius="md">{isEditing ? 'Update' : 'Save'}</Button>
            </Stack>
          </form>
        </Modal>

        <AnimatePresence mode="popLayout">
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
            {workouts.map((workout) => (
              <motion.div
                key={workout.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Paper p="xl" radius="md" withBorder style={{ position: 'relative' }}>
                  <Group justify="space-between" mb="md">
                    <Badge color="teal" variant="light" size="lg" leftSection={<Dumbbell size={14} />}>
                      {workout.workoutType}
                    </Badge>
                    <Group gap={5}>
                      <ActionIcon variant="subtle" color="blue" onClick={() => handleEdit(workout)}><Edit3 size={18} /></ActionIcon>
                      <ActionIcon variant="subtle" color="red" onClick={() => handleDelete(workout.id)}><Trash2 size={18} /></ActionIcon>
                    </Group>
                  </Group>

                  <Stack gap="sm">
                    <Group gap="xs" c="dimmed"><Calendar size={16} /><Text size="sm">{workout.workoutDate}</Text></Group>
                    <Divider variant="dashed" />
                    <Group justify="space-between">
                      <Group gap="xs">
                        <Box p={8} style={{ backgroundColor: 'var(--mantine-color-blue-light)', borderRadius: '8px' }}><Clock size={18} color="var(--mantine-color-blue-6)" /></Box>
                        <Stack gap={0}>
                          <Text size="xs" c="dimmed" tt="uppercase" fw={700}>Duration</Text>
                          <Text fw={700}>{workout.duration} mins</Text>
                        </Stack>
                      </Group>
                      <Group gap="xs">
                        <Box p={8} style={{ backgroundColor: 'var(--mantine-color-orange-light)', borderRadius: '8px' }}><Flame size={18} color="var(--mantine-color-orange-6)" /></Box>
                        <Stack gap={0}>
                          <Text size="xs" c="dimmed" tt="uppercase" fw={700}>Burned</Text>
                          <Text fw={700}>{workout.caloriesBurned} kcal</Text>
                        </Stack>
                      </Group>
                    </Group>
                  </Stack>
                </Paper>
              </motion.div>
            ))}
          </SimpleGrid>
        </AnimatePresence>

        {workouts.length === 0 && (
          <Paper p={50} radius="md" withBorder style={{ textAlign: 'center', backgroundColor: 'transparent', borderStyle: 'dashed' }}>
            <Dumbbell size={48} color="var(--mantine-color-dark-3)" style={{ marginBottom: '1rem' }} />
            <Text c="dimmed" size="lg">No workouts logged yet. Your first session is waiting!</Text>
            <Button variant="outline" color="teal" mt="md" radius="md" onClick={() => setOpened(true)}>Log your first workout</Button>
          </Paper>
        )}
      </motion.div>
    </Container>
  );
};

export default WorkoutPage;
