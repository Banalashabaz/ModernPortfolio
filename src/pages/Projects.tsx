import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  CardActions,
  Tabs,
  Tab,
} from '@mui/material';
import { GitHub, Launch } from '@mui/icons-material';
import AnimatedSection from '../components/AnimatedSection';
import ParticleBackground from '../components/ParticleBackground';
import theme from '../theme/theme';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'fullstack' | 'frontend' | 'backend' | 'wordpress'>('all');

  const projects = [
    {
      id: 1,
      title: 'Furni store',
      description:
        'FurniStore is your one-stop destination for stylish, high-quality furniture that transforms your home into a reflection of your lifestyle. From modern sofas and elegant dining sets to space-saving storage solutions, FurniStore offers a curated selection of pieces designed to fit every taste and budget.',
      image:
        'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['React.js','html','js','css'],
      githubUrl: 'https://github.com/banalashabaz/FurniStore',
      liveUrl: 'https://demo.com',
      category: 'frontend',
    },
    {
      id: 2,
      title: 'MR DOCTOR',
      description:
        'Mr. Doctor is a smart, easy-to-use medical appointment booking app that connects you with certified doctors, clinics, and hospitals in just seconds. Whether it’s a general consultation or a specialist visit, Mr. Doctor helps you find, book, and manage appointments — all from the comfort of your home.',
      image:
        'https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://demo.com',
      category: 'fullstack',
    },
    {
      id: 3,
      title: 'StreamVault ',
      description:
        'Stream Vault is your personal gateway to a vast universe of movies, TV shows, and exclusive content — all in one beautifully designed app.',
      image:
        'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['React js ','Html','Js', 'CSS3'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://demo.com',
      category: 'fontend',
    },
    {
      id: 4,
      title: 'Omni Foods',
      description:
        'OmniFoods is your ultimate food delivery companion — bringing your favorite meals, local restaurants, and everyday essentials right to your doorstep. From quick bites to gourmet dishes, OmniFoods connects you to a wide variety of cuisines with just a few taps.',
      image:
        'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Node.js', 'Express.js', 'MySQL', 'JWT'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://demo.com',
      category: 'frontend',
    },
    {
      id: 5,
      title: 'Travelsite',
      description:
        'TravelSite is your all-in-one travel companion, designed to make exploring the world easier, smarter, and more exciting. Whether you are planning your next vacation, a weekend getaway, or a business trip',
      image:
        'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Html','css'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://demo.com',
      category: 'frontend',
    }
   
  ];

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'fullstack', label: 'Full Stack' },
    { value: 'frontend', label: 'Frontend' },


  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };

  const handleCategoryChange = (
    event: React.SyntheticEvent,
    newValue: 'all' | 'fullstack' | 'frontend' | 'backend' | 'wordpress',
  ) => {
    setSelectedCategory(newValue);
  };

  return (
    <Box
      sx={{
        py: 8,
          minHeight: '100vh',
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 50%, #00bcd4 100%)`,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <ParticleBackground />
      <Container maxWidth="lg">
        <AnimatedSection>
          <Typography
            variant="h3"
            component="h2"
            sx={{
              textAlign: 'center',
              mb: 2,
              fontWeight: 700,
              color: 'text.primary',
              position: 'relative',
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: -10,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 60,
                height: 4,
                backgroundColor: 'primary.main',
                borderRadius: 2,
              },
              color:"lightsteelblue"
            }}
          >
            My Projects
          </Typography>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Typography
            variant="body1"
            sx={{
              textAlign: 'center',
              mb: 6,
              color: 'text.secondary',
              fontSize: '1.1rem',
              maxWidth: 600,
              mx: 'auto',
              color:"white"
            }}
          >
            Here are some of my recent projects showcasing my skills in full-stack
            development, from frontend interfaces to backend APIs and WordPress
            solutions.
          </Typography>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
            <Tabs
              value={selectedCategory}
              onChange={handleCategoryChange}
              centered
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontSize: '1rem',
                  fontWeight: 600,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: 'primary.main',
                    transform: 'translateY(-2px)',
                  },
                  color:"white"
                },
              }}
            >
              {categories.map((category) => (
                <Tab
                  key={category.value}
                  label={category.label}
                  value={category.value}
                />
              ))}
            </Tabs>
          </Box>
        </AnimatedSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={selectedCategory} // Animate on filter change
        >
          <Grid container spacing={4}>
            {filteredProjects.map((project) => (
              <Grid item xs={12} md={6} lg={4} key={project.id}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems:"center",
                        borderRadius: 3,
                        overflow: 'hidden',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                        transition:
                          'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                        cursor: 'pointer',
                        width:"400px"
                      }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                      >
                        <CardMedia
                          component="img"
                          height="200"
                          image={project.image}
                          alt={project.title}
                          sx={{ transition: 'transform 0.4s ease' }}
                        />
                      </motion.div>
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{
                            fontWeight: 600,
                            mb: 2,
                            color: 'text.primary',
                          }}
                        >
                          {project.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'text.secondary',
                            mb: 2,
                            lineHeight: 1.6,
                          }}
                        >
                          {project.description}
                        </Typography>
                        <Box
                          sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 1,
                            mb: 2,
                          }}
                        >
                          {project.technologies.map((tech, techIndex) => (
                            <motion.div
                              key={techIndex}
                              whileHover={{ scale: 1.1 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Chip
                                label={tech}
                                size="small"
                                sx={{
                                  backgroundColor: 'primary.light',
                                  color: 'white',
                                  fontWeight: 500,
                                  cursor: 'pointer',
                                }}
                              />
                            </motion.div>
                          ))}
                        </Box>
                      </CardContent>
                      <CardActions sx={{ p: 2, pt: 0 }}>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            size="small"
                            startIcon={<GitHub />}
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{ mr: 1 }}
                          >
                            Code
                          </Button>
                        </motion.div>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            size="small"
                            startIcon={<Launch />}
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outlined"
                          >
                            Live Demo
                          </Button>
                        </motion.div>
                      </CardActions>
                    </Card>
                  </motion.div>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Projects;
