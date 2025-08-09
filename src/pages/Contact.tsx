import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  IconButton,
  Alert,
  Fade,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  GitHub,
  LinkedIn,
  Send,
} from '@mui/icons-material';
import AnimatedSection from '../components/AnimatedSection';
import theme from '../theme/theme';
import ParticleBackground from '../components/ParticleBackground';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [showAlert, setShowAlert] = useState(false);

  const contactInfo = [
    {
      icon: <Email />,
      title: 'Email',
      value: 'banalashabazalli@example.com',
      link: 'mailto:banalashabazalli@example.com',
    },
    {
      icon: <Phone />,
      title: 'Phone',
      value: '+91 9949689660',
      link: 'tel:+91 9949689660',
    },
    {
      icon: <LocationOn />,
      title: 'Location',
      value: 'Anantapur, Andhrapradesh',
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: <GitHub />,
      name: 'GitHub',
      url: 'https://github.com/banalashabaz',
    },
    {
      icon: <LinkedIn />,
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/banalashabazali',
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setShowAlert(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
    
    // Hide alert after 5 seconds
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };

  return (
    <Box sx={{ py: 8, backgroundColor: 'background.default' ,
        //  backgroundColor: "background.default",
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 50%, #00bcd4 100%)`,
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        color:"black"}}>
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
               color:"lightgoldenrodyellow"
            }}
          >
            Get In Touch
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
            I'm always interested in hearing about new opportunities and projects.
            Let's discuss how we can work together!
          </Typography>
        </AnimatedSection>

        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Alert severity="success" sx={{ mb: 4 }}>
              Thank you for your message! I'll get back to you soon.
            </Alert>
          </motion.div>
        )}

        <Grid container spacing={6}>
          <Grid item xs={12} md={8}>
            <AnimatedSection delay={0.4}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <Card sx={{ borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 3,
                      fontWeight: 600,
                      color: 'black',
                    }}
                  >
                    Send a Message
                  </Typography>
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Box component="form" onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <motion.div variants={itemVariants}>
                          <TextField
                          fullWidth
                          label="Your Name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          variant="outlined"
                          sx={{color:"black"}}
                        />
                        </motion.div>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <motion.div variants={itemVariants}>
                          <TextField
                          fullWidth
                          label="Email Address"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          variant="outlined"
                        />
                        </motion.div>
                      </Grid>
                      <Grid item xs={12}>
                        <motion.div variants={itemVariants}>
                          <TextField
                          fullWidth
                          label="Subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          variant="outlined"
                        />
                        </motion.div>
                      </Grid>
                      <Grid item xs={12}>
                        <motion.div variants={itemVariants}>
                          <TextField
                          fullWidth
                          label="Message"
                          name="message"
                          multiline
                          rows={6}
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          variant="outlined"
                        />
                        </motion.div>
                      </Grid>
                      <Grid item xs={12}>
                        <motion.div
                          variants={itemVariants}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          startIcon={<Send />}
                          sx={{
                            px: 4,
                            py: 1.5,
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            borderRadius: '50px',
                            boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)',
                            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                          }}
                        >
                          Send Message
                        </Button>
                        </motion.div>
                      </Grid>
                    </Grid>
                  </Box>
                  </motion.div>
                </CardContent>
              </Card>
              </motion.div>
            </AnimatedSection>
          </Grid>

          <Grid item xs={12} md={4}>
            <AnimatedSection delay={0.6}>
              <Box>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card sx={{ mb: 4, borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        mb: 3,
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      Contact Information
                    </Typography>
                    {contactInfo.map((info, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                        whileHover={{ x: 5 }}
                      >
                        <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mb: 2,
                          '&:last-child': { mb: 0 },
                          cursor: info.link ? 'pointer' : 'default',
                        }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Box
                          sx={{
                            backgroundColor: 'primary.main',
                            color: 'white',
                            borderRadius: '50%',
                            p: 1,
                            mr: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 15px rgba(25, 118, 210, 0.3)',
                          }}
                        >
                          {info.icon}
                        </Box>
                        </motion.div>
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'text.secondary',
                              mb: 0.5,
                            }}
                          >
                            {info.title}
                          </Typography>
                          {info.link ? (
                            <Typography
                              variant="body1"
                              component="a"
                              href={info.link}
                              sx={{
                                color: 'primary.main',
                                textDecoration: 'none',
                                fontWeight: 500,
                                '&:hover': {
                                  textDecoration: 'underline',
                                },
                              }}
                            >
                              {info.value}
                            </Typography>
                          ) : (
                            <Typography
                              variant="body1"
                              sx={{
                                color: 'text.primary',
                                fontWeight: 500,
                              }}
                            >
                              {info.value}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card sx={{ borderRadius: 3, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        mb: 3,
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      Follow Me
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {socialLinks.map((social, index) => (
                        <motion.div
                          key={index}
                          whileHover={{ scale: 1.2, y: -3 }}
                          whileTap={{ scale: 0.9 }}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                        >
                          <IconButton
                          component="a"
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            backgroundColor: 'primary.main',
                            color: 'white',
                            boxShadow: '0 4px 15px rgba(25, 118, 210, 0.3)',
                            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                          }}
                        >
                          {social.icon}
                        </IconButton>
                        </motion.div>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
                </motion.div>
              </Box>
            </AnimatedSection>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;