import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  Container, 
  Grid, 
  Paper, 
  Text, 
  Title, 
  Group, 
  RingProgress, 
  Stack, 
  Button, 
  NumberInput, 
  Select, 
  Badge,
  Box,
  SimpleGrid
} from '@mantine/core';
import { 
  Activity, 
  Flame, 
  Droplets, 
  Target, 
  UserCheck, 
  Footprints, 
  Moon,
  TrendingUp,
  Award
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { motion } from 'framer-motion';

const COLORS = ['#20c997', '#339af0', '#fcc419', '#ff922b', '#ff6b6b'];

const DashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ totalWorkouts: 0, caloriesBurned: 0, bmi: 22.5 });
  const [waterGlasses, setWaterGlasses] = useState(0);
  const [steps, setSteps] = useState(0);
  const [stepInput, setStepInput] = useState(0);
  const [sleepData, setSleepData] = useState({ hours: 0, quality: 'Average' });
  const [chartData, setChartData] = useState([]);
  const [pieData, setPieData] = useState([]);

  const waterGoal = 8;
  const stepsGoal = 10000;

  useEffect(() => {
    const todayStr = new Date().toDateString();
    const storedWater = localStorage.getItem('waterTracker_' + todayStr);
    if (storedWater) setWaterGlasses(parseInt(storedWater));
    const storedSteps = localStorage.getItem('stepsTracker_' + todayStr);
    if (storedSteps) setSteps(parseInt(storedSteps));
    const storedSleep = localStorage.getItem('sleepTracker_' + todayStr);
    if (storedSleep) setSleepData(JSON.parse(storedSleep));

    if (user) {
      const stored = localStorage.getItem('fakeWorkouts');
      const workouts = stored ? JSON.parse(stored) : [];
      const totalWorkouts = workouts.length;
      const workoutCalories = workouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0);
      const stepCalories = Math.round((storedSteps ? parseInt(storedSteps) : 0) * 0.04);
      
      let bmi = 22.5;
      if (user.user_metadata?.height && user.user_metadata?.weight) {
        const h = user.user_metadata.height / 100;
        bmi = (user.user_metadata.weight / (h * h)).toFixed(1);
      }
      setStats({ totalWorkouts, caloriesBurned: workoutCalories + stepCalories, bmi });

      const groupedByDate = workouts.reduce((acc, w) => {
        acc[w.workoutDate] = (acc[w.workoutDate] || 0) + w.caloriesBurned;
        return acc;
      }, {});
      setChartData(Object.keys(groupedByDate).sort().map(d => ({ date: d.substring(5), calories: groupedByDate[d] })));

      const groupedByType = workouts.reduce((acc, w) => {
        acc[w.workoutType] = (acc[w.workoutType] || 0) + 1;
        return acc;
      }, {});
      setPieData(Object.keys(groupedByType).map(t => ({ name: t, value: groupedByType[t] })));
    }
  }, [user]);

  const handleWaterClick = (val) => {
    setWaterGlasses(val);
    localStorage.setItem('waterTracker_' + new Date().toDateString(), val.toString());
  };

  const handleStepSubmit = () => {
    setSteps(stepInput);
    localStorage.setItem('stepsTracker_' + new Date().toDateString(), stepInput.toString());
    const stored = localStorage.getItem('fakeWorkouts');
    const workouts = stored ? JSON.parse(stored) : [];
    const workoutCalories = workouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0);
    setStats(prev => ({ ...prev, caloriesBurned: workoutCalories + Math.round(stepInput * 0.04) }));
  };

  const stepPercentage = Math.min((steps / stepsGoal) * 100, 100);

  return (
    <Container size="xl" py="xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Group justify="space-between" mb="xl">
          <Stack gap={0}>
            <Title order={1} fw={900}>Health Dashboard</Title>
            <Text c="dimmed">Welcome back, {user?.user_metadata?.name || 'Athlete'}! Your fitness journey continues.</Text>
          </Stack>
          <Badge size="xl" variant="light" color="teal" leftSection={<Award size={16} />}>Daily streak: 5 days</Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" mb="xl">
          <StatCard title="Total Workouts" value={stats.totalWorkouts} icon={Activity} color="teal" />
          <StatCard title="Calories Burned" value={`${stats.caloriesBurned} kcal`} icon={Flame} color="orange" />
          <StatCard title="Current BMI" value={stats.bmi} icon={UserCheck} color="blue" />
        </SimpleGrid>

        <Grid gutter="lg" mb="xl">
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Paper p="xl" radius="md" withBorder style={{ height: '100%' }}>
              <Group justify="space-between" mb="lg">
                <Title order={3}>Activity Analytics</Title>
                <TrendingUp color="var(--mantine-color-teal-6)" />
              </Group>
              <Box h={300}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--mantine-color-dark-4)" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--mantine-color-dark-7)', 
                        border: '1px solid var(--mantine-color-dark-4)',
                        borderRadius: '8px'
                      }} 
                    />
                    <Line type="monotone" dataKey="calories" stroke="var(--mantine-color-teal-6)" strokeWidth={4} dot={{ r: 4, fill: 'var(--mantine-color-teal-6)' }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper p="xl" radius="md" withBorder>
              <Title order={3} mb="lg">Daily Steps</Title>
              <Stack align="center" gap="xl">
                <RingProgress
                  size={180}
                  thickness={16}
                  roundCaps
                  sections={[{ value: stepPercentage, color: 'teal' }]}
                  label={
                    <Stack gap={0} align="center">
                      <Text fw={700} size="xl">{steps.toLocaleString()}</Text>
                      <Text size="xs" c="dimmed">Steps</Text>
                    </Stack>
                  }
                />
                <Group grow style={{ width: '100%' }}>
                  <NumberInput value={stepInput} onChange={setStepInput} placeholder="Add steps" radius="md" />
                  <Button onClick={handleStepSubmit} variant="light" color="teal" radius="md">Update</Button>
                </Group>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
          <Paper p="xl" radius="md" withBorder>
            <Group mb="md"><Droplets color="var(--mantine-color-blue-6)" /><Title order={4}>Hydration</Title></Group>
            <SimpleGrid cols={4} spacing="xs">
              {[...Array(waterGoal)].map((_, i) => (
                <ActionIcon 
                  key={i} 
                  size="xl" 
                  variant={i < waterGlasses ? 'filled' : 'outline'} 
                  color="blue" 
                  onClick={() => handleWaterClick(i + 1)}
                  radius="md"
                >
                  <Droplets size={20} />
                </ActionIcon>
              ))}
            </SimpleGrid>
            <Text size="sm" mt="md" c="dimmed">{waterGlasses}/{waterGoal} glasses consumed today</Text>
          </Paper>

          <Paper p="xl" radius="md" withBorder>
            <Group mb="md"><Moon color="var(--mantine-color-grape-6)" /><Title order={4}>Sleep</Title></Group>
            <Stack gap="xs">
              <NumberInput label="Hours Slept" value={sleepData.hours} onChange={(v) => setSleepData(p => ({...p, hours: v}))} radius="md" />
              <Select label="Quality" data={['Poor', 'Average', 'Excellent']} value={sleepData.quality} onChange={(v) => setSleepData(p => ({...p, quality: v}))} radius="md" />
              <Button fullWidth variant="light" color="grape" radius="md">Save Sleep</Button>
            </Stack>
          </Paper>

          <Paper p="xl" radius="md" withBorder component={motion.div} whileHover={{ scale: 1.02 }}>
            <Stack align="center" justify="center" h="100%">
              <Target size={48} color="var(--mantine-color-teal-6)" />
              <Title order={3}>Set New Goals</Title>
              <Text size="sm" c="dimmed" ta="center">Aim higher and track your long-term fitness achievements.</Text>
              <Button component={Link} to="/goals" variant="filled" color="teal" radius="md" fullWidth>Go to Goals</Button>
            </Stack>
          </Paper>
        </SimpleGrid>
      </motion.div>
    </Container>
  );
};

const StatCard = ({ title, value, icon: Icon, color }) => (
  <Paper p="xl" radius="md" withBorder component={motion.div} whileHover={{ y: -5, boxShadow: 'var(--mantine-shadow-md)' }}>
    <Group justify="space-between">
      <Stack gap={0}>
        <Text c="dimmed" size="xs" tt="uppercase" fw={700}>{title}</Text>
        <Text fw={900} size="xl">{value}</Text>
      </Stack>
      <Box p="md" style={{ backgroundColor: `var(--mantine-color-${color}-light)`, borderRadius: '12px', color: `var(--mantine-color-${color}-6)` }}>
        <Icon size={24} />
      </Box>
    </Group>
  </Paper>
);

const ActionIcon = ({ children, onClick, ...props }) => (
  <Box component={motion.button} whileTap={{ scale: 0.9 }} onClick={onClick} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
    <Paper withBorder {...props} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '44px', width: '44px', ...props.style }}>
      {children}
    </Paper>
  </Box>
);

export default DashboardPage;
