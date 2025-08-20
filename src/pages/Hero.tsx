import React from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  IconButton,
  Fade,
  Zoom,
  useTheme,
} from '@mui/material';
import {
  GitHub,
  LinkedIn,
  Email,
  Download,
  ArrowDownward,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';
import { FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import { SiExpress, SiMysql, SiJavascript } from 'react-icons/si';

const Hero = () => {
  const theme = useTheme();

  const socialLinks = [
    { icon: <GitHub />, url: 'https://github.com/banalashabaz', label: 'GitHub' },
    { icon: <LinkedIn />, url: 'https://www.linkedin.com/in/banalashabazali', label: 'LinkedIn' },
    { icon: <Email />, url: 'mailto:banalashabazali@example.com', label: 'Email' },
  ];

  const techIcons = [
    { icon: <FaReact />, name: 'React', delay: 0.2 },
    { icon: <FaNodeJs />, name: 'Node.js', delay: 0.4 },
    { icon: <SiExpress />, name: 'Express', delay: 0.6 },
    { icon: <SiMysql />, name: 'MySQL', delay: 0.8 },
    { icon: <SiJavascript />, name: 'JavaScript', delay: 1.0 },
    { icon: <FaDatabase />, name: 'Database', delay: 1.2 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 50%, #00bcd4 100%)`,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingY:5
      }}
    >
      {/* Animated background elements */}
      <ParticleBackground />
  
      
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center" sx={{ minHeight: '100vh' }}>
          <Grid item xs={12} md={7}>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants}>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    mb: 2,
                    fontWeight: 300,
                    letterSpacing: '0.1em',
                  }}
                >
                  👋 Hello, I'm
                </Typography>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Typography
                  variant="h2"
                  component="h1"
                  sx={{
                    color: 'white',
                    fontWeight: 700,
                    mb: 1,
                    fontSize: { xs: '2.5rem', md: '4rem' },
                    background: 'linear-gradient(45deg, #ffffff 30%, #e3f2fd 90%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                Banala Shabaz Ali
                </Typography>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Typography
                  variant="h4"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontWeight: 400,
                    mb: 3,
                    fontSize: { xs: '1.5rem', md: '2.2rem' },
                  }}
                >
                  Full-Stack Developer
                </Typography>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    mb: 4,
                    fontSize: '1.3rem',
                    lineHeight: 1.6,
                    maxWidth: 600,
                  }}
                >
                  Building seamless web experiences from frontend to backend.
                  Passionate about creating scalable, user-centric applications
                  that solve real-world problems with modern technologies.
                </Typography>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                  variant="contained"
                  size="large"
                  startIcon={<Download />}
                  sx={{
                    backgroundColor: 'white',
                    color: 'primary.main',
                    px: 4,
                    py: 2,
                    fontSize: '1.2rem',
                    fontWeight: 600,
                    borderRadius: '50px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
                    },
                    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                >
                  Download Resume
                </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                  component={Link}
                  to="/projects"
                  variant="outlined"
                  size="large"
                  sx={{
                    color: 'white',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                    borderWidth: '2px',
                    px: 4,
                    py: 2,
                    fontSize: '1.2rem',
                    fontWeight: 600,
                    borderRadius: '50px',
                    backdropFilter: 'blur(10px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      borderColor: 'white',
                      boxShadow: '0 8px 32px rgba(255,255,255,0.2)',
                    },
                    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                >
                  View My Work
                </Button>
                </motion.div>
              </Box>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <Box sx={{ display: 'flex', gap: 2 }}>
                {socialLinks.map((social, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.7 + index * 0.1 }}
                  >
                    {/* <a href="https://github.com/banalashabaz"> */}

                    <IconButton
                    component="a"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      width: 56,
                      height: 56,
                      cursor:"pointer",
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.25)',
                        boxShadow: '0 8px 32px rgba(255,255,255,0.2)',
                      },
                      transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                       position: 'relative', zIndex: 1
                    }}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </IconButton>
                    {/* </a> */}
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 3,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                {techIcons.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: tech.delay, duration: 0.6 }}
                    whileHover={{ 
                      scale: 1.2, 
                      rotate: 360,
                      transition: { duration: 0.6 }
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        p: 2,
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '20px',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        minWidth: 80,
                        minHeight: 80,
                        cursor: 'pointer',
                      }}
                    >
                      <Box sx={{ fontSize: '2rem', color: 'white', mb: 1 }}>
                        {tech.icon}
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'rgba(255, 255, 255, 0.8)',
                          fontWeight: 500,
                          fontSize: '0.7rem',
                        }}
                      >
                        {tech.name}
                      </Typography>
                    </Box>
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          </Grid>
        </Grid>

 
      </Container>
    </Box>
  );
};

export default Hero;