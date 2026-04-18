import React from 'react';
import { Button, Container, Title, Text, Group, Box, SimpleGrid } from '@mantine/core';
import { ArrowRight, Dumbbell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <Box style={{ backgroundColor: '#F8F9FA', minHeight: '100vh', overflow: 'hidden', position: 'relative' }}>
      
      {/* Decorative Dots Pattern */}
      <div style={{
        position: 'absolute', top: '20%', left: '35%',
        width: '200px', height: '200px',
        backgroundImage: 'radial-gradient(#CBD5E1 2px, transparent 2px)',
        backgroundSize: '20px 20px', zIndex: 0
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '45%',
        width: '150px', height: '150px',
        backgroundImage: 'radial-gradient(#CBD5E1 2px, transparent 2px)',
        backgroundSize: '20px 20px', zIndex: 0
      }} />

      {/* Header */}
      <Container size="xl" style={{ position: 'relative', zIndex: 10, paddingTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Dumbbell size={32} color="#10B981" />
            <div style={{ fontWeight: 900, fontSize: '1.5rem', lineHeight: 1.1, color: '#1E293B' }}>
              FITTNESS<br/><span style={{ color: '#10B981' }}>FREAK</span>
            </div>
          </div>

          {/* Nav Links */}
          <Group gap="xl" visibleFrom="md">
            <Text fw={500} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ cursor: 'pointer', color: '#10B981' }}>Home</Text>
            <Text fw={500} c="dimmed" onClick={() => document.getElementById('features-section').scrollIntoView({ behavior: 'smooth' })} style={{ cursor: 'pointer', transition: 'color 0.2s' }}>Features</Text>
            <Text fw={500} c="dimmed" onClick={() => navigate('/login')} style={{ cursor: 'pointer', transition: 'color 0.2s' }}>Workouts</Text>
            <Text fw={500} c="dimmed" onClick={() => navigate('/login')} style={{ cursor: 'pointer', transition: 'color 0.2s' }}>Goals</Text>
            <Text fw={500} c="dimmed" onClick={() => navigate('/register')} style={{ cursor: 'pointer', transition: 'color 0.2s' }}>Pricing</Text>
          </Group>

          {/* Contact Button */}
          <Button variant="filled" color="dark" radius="md">Contact Us</Button>
        </div>
      </Container>

      {/* Hero Section */}
      <Container size="xl" style={{ position: 'relative', zIndex: 10, marginTop: '10vh' }}>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
          
          {/* Left Content */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Title order={1} style={{ fontSize: '4rem', fontWeight: 900, lineHeight: 1.1, color: '#1E293B', marginBottom: '1.5rem' }}>
              <span style={{ fontWeight: 300 }}>Build Your Body &</span><br/>
              Shape Yourself!
            </Title>
            <Text c="dimmed" size="lg" style={{ maxWidth: '500px', marginBottom: '2.5rem', lineHeight: 1.6 }}>
              Join our premium fitness facility and transform your life. Expert trainers, state-of-the-art equipment, and a supportive community wait for you.
            </Text>
            
            <Button 
              size="xl" 
              color="dark" 
              radius="md"
              rightSection={<ArrowRight size={20} />}
              style={{ width: 'fit-content' }}
              onClick={() => navigate('/register')}
            >
              Join Today
            </Button>
          </div>

          {/* Right Image Mask */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {/* Background Circle */}
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              backgroundColor: '#E2E8F0',
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              zIndex: 1,
              transform: 'scale(1.1) translate(-5%, 5%)'
            }} />
            
            <img 
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop" 
              alt="Fitness Athlete"
              style={{
                width: '100%',
                maxWidth: '500px',
                height: 'auto',
                aspectRatio: '3/4',
                objectFit: 'cover',
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                position: 'relative',
                zIndex: 2,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
              }}
            />
          </div>

        </SimpleGrid>
      </Container>

      {/* Real-time Features Section */}
      <Container id="features-section" size="xl" py={80} style={{ position: 'relative', zIndex: 10 }}>
        <Box ta="center" mb={50}>
          <Text fw={700} c="#10B981" tt="uppercase" ls={1}>Our Real-Time Tracking</Text>
          <Title order={2} style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1E293B' }}>Advanced Fitness Ecosystem</Title>
        </Box>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing={30}>
          <FeatureItem 
            icon={Dumbbell} 
            title="Workout Logging" 
            desc="Track every set and rep in real-time. Calculate calories burned instantly based on your session intensity." 
          />
          <FeatureItem 
            icon={ArrowRight} 
            title="Goal Tracking" 
            desc="Set long-term milestones for weight, strength, or endurance and watch your progress bars fill up as you succeed." 
          />
          <FeatureItem 
            icon={Dumbbell} 
            title="Smart Hydration" 
            desc="Log your water intake with a single tap. Stay optimized with personalized daily hydration suggestions." 
          />
          <FeatureItem 
            icon={Dumbbell} 
            title="Health Analytics" 
            desc="Visualize your journey with dynamic charts. Monitor your BMI and daily steps in one unified dashboard." 
          />
        </SimpleGrid>
      </Container>
    </Box>
  );
};

const FeatureItem = ({ icon: Icon, title, desc }) => (
  <Box p="xl" style={{ backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', transition: 'transform 0.3s' }}>
    <Box mb="md" p="sm" style={{ display: 'inline-block', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: '#10B981' }}>
      <Icon size={24} />
    </Box>
    <Title order={4} mb="xs" style={{ color: '#1E293B' }}>{title}</Title>
    <Text size="sm" c="dimmed" style={{ lineHeight: 1.6 }}>{desc}</Text>
  </Box>
);

export default LandingPage;
