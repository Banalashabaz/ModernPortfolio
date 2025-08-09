import React from 'react';

import { motion } from 'framer-motion';
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  Fade,
} from '@mui/material';

import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from '@mui/lab';

import { Work, School, Code } from '@mui/icons-material';

import AnimatedSection from '../components/AnimatedSection';
import ParticleBackground from '../components/ParticleBackground';
import theme from '../theme/theme';


const Experience = () => {
  const experiences = [
    {
      title: ' Full Stack Developer',
      company: 'Megaaopes solutions',
      period: '2025 - Present',
      type: 'work',
      description: ' web applications using React.js, Node.js, and MySQL. Mentor junior developers and architect scalable solutions for high-traffic applications.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Material UI','Wordpress'],
      icon: <Work />,
    },


    {
      title: 'Computer Science Degree',
      company: 'Anantha Lakshmi Institute of technology and Sciences',
      period: '2021 - 2024',
      type: 'education',
      description: 'Bachelor of Technology in civil engineering, Graduated with honors.',
      technologies: [],
      icon: <School />,
    },
    {
      title: 'Personal Projects',
      company: '',
      period: '2023-2024',
      type: 'freelance',
      description: 'Developed custom websites and web applications . Gained experience in designing and development.',
      technologies: ['WordPress', 'JavaScript', 'React js','express js','Node js', 'MySQL'],
      icon: <Code />,
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'work':
        return 'primary';
      case 'education':
        return 'secondary';
      case 'freelance':
        return 'success';
      default:
        return 'primary';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };

  return (
    <Box sx={{ py: 8, backgroundColor: 'background.default' ,   backgroundColor: "background.default",
            minHeight: "100vh",
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 50%, #00bcd4 100%)`,
            display: "flex",
            alignItems: "center",
            position: "relative",
            overflow: "hidden",}}>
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
              color:"palegreen",
            }}
          >
            Experience & Education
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
            My professional journey and educational background that shaped my expertise
            in full-stack web development.
          </Typography>
        </AnimatedSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Timeline position="alternate">
          {experiences.map((experience, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
                  whileHover={{ scale: 1.2 }}
                >
                  <TimelineDot 
                    color={getTypeColor(experience.type) as any} 
                    sx={{ 
                      p: 1,
                      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                    }}
                  >
                  {experience.icon}
                </TimelineDot>
                </motion.div>
                {index < experiences.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -4, transition: { duration: 0.3 } }}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card
                    sx={{
                      mb: 2,
                      borderRadius: 3,
                      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                      transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 600,
                          color: 'text.primary',
                          mb: 1,
                        }}
                      >
                        {experience.title}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 500,
                          mb: 1,
                        }}
                      >
                        {experience.company}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          mb: 2,
                        }}
                      >
                        {experience.period}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          mb: 2,
                          lineHeight: 1.6,
                        }}
                      >
                        {experience.description}
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {experience.technologies.map((tech, techIndex) => (
                          <motion.div
                            key={techIndex}
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Chip
                              label={tech}
                              size="small"
                              sx={{
                                backgroundColor: `${getTypeColor(experience.type)}.light`,
                                color: 'white',
                                fontWeight: 500,
                                cursor: 'pointer',
                              }}
                            />
                          </motion.div>
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                  </motion.div>
                </motion.div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Experience;