import React from "react";
import { motion } from "framer-motion";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Avatar,
  useTheme,
} from "@mui/material";
import AnimatedSection from "../components/AnimatedSection";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaWordpress,
} from "react-icons/fa";
import { SiExpress, SiMysql } from "react-icons/si";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ParticleBackground from "../components/ParticleBackground";

const About = () => {
  const theme = useTheme();

  const techStack = [
    {
      name: "HTML5",
      color: "#E34F26",
      icon: <FaHtml5 aria-label="HTML5 icon" />,
    },
    {
      name: "CSS3",
      color: "#1572B6",
      icon: <FaCss3Alt aria-label="CSS3 icon" />,
    },
    {
      name: "JavaScript",
      color: "#F7DF1E",
      icon: <FaJs aria-label="JavaScript icon" />,
    },
    {
      name: "React.js",
      color: "#61DAFB",
      icon: <FaReact aria-label="React.js icon" />,
    },
    {
      name: "Node.js",
      color: "#339933",
      icon: <FaNodeJs aria-label="Node.js icon" />,
    },
    {
      name: "Express.js",
      color: "#000000",
      icon: <SiExpress aria-label="Express.js icon" />,
    },
    {
      name: "MySQL",
      color: "#4479A1",
      icon: <SiMysql aria-label="MySQL icon" />,
    },
    {
      name: "Material UI",
      color: "#007FFF",
      icon: (
        <AutoAwesomeIcon sx={{ fontSize: 20 }} aria-label="Material UI icon" />
      ),
    },
    {
      name: "WordPress",
      color: "#21759B",
      icon: <FaWordpress aria-label="WordPress icon" />,
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.12,
        when: "beforeChildren",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <Box
      sx={{
        py: 10,
        backgroundColor: "background.default",
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 50%, #00bcd4 100%)`,
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ParticleBackground />
      <Container maxWidth="lg">
        <AnimatedSection>
          <Typography
            variant="h3"
            component="h2"
            sx={{
              textAlign: "center",
              mb: 8,
              fontWeight: 700,
              color: "text.primary",
              position: "relative",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: -12,
                left: "50%",
                transform: "translateX(-50%)",
                width: 80,
                height: 5,
                backgroundColor: "primary.main",
                borderRadius: 3,
                boxShadow: `0 0 8px ${theme.palette.primary.main}`,
              },
            }}
          >
            About Me
          </Typography>
        </AnimatedSection>

        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={4}>
            <AnimatedSection direction="left" delay={0.2}>
              <Box sx={{ textAlign: "center" }}>
                <motion.div
                  whileHover={{ scale: 1.07, rotate: 3 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <Avatar
                    src="https://avatars.githubusercontent.com/u/169428368?v=4"
                    alt="Banala Shabaz Ali"
                    sx={{
                      width: 260,
                      height: 260,
                      mx: "auto",
                      mb: 3,
                      // border: `6px`,
                      boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                      border: " 4px solid transparent",
                      borderRadius: " 12px",
                      background:
                        " linear-gradient(white, white) padding-box,linear-gradient(90deg, #00f0ff, #ff00e0) border-box",
                    }}
                  />
                </motion.div>
              </Box>
            </AnimatedSection>
          </Grid>

          <Grid item xs={12} md={8}>
            <AnimatedSection direction="right" delay={0.4}>
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    mb: 4,
                    fontWeight: 700,
                    color: "primary.main",
                    letterSpacing: 1,
                    color: "gold",
                  }}
                >
                  Hello, I'm BANALA SHABAZ ALI
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    mb: 3,
                    fontSize: "1.15rem",
                    lineHeight: 1.8,
                    color: "white",
                  }}
                >
                  I'm a passionate Full Stack Developer  creating dynamic, responsive web applications.
                  My journey in web development started with a curiosity about
                  how websites work, and it has evolved into a career dedicated
                  to building exceptional digital experiences.
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    mb: 1,
                    fontSize: "1.15rem",
                    lineHeight: 1.8,
                    color: "text.secondary",
                    color: "white",
                  }}
                >
                  I specialize in modern JavaScript frameworks, particularly
                  React.js, and have extensive experience with Node.js and
                  Express.js for backend development. I'm passionate about clean
                  code, user experience, and staying up-to-date with the latest
                  web technologies.
                </Typography>
              </Box>
            </AnimatedSection>
          </Grid>
        </Grid>

        <AnimatedSection delay={0.7}>
          <Card
            sx={{
              mt: 8,
              // backgroundColor: '',
              background: "rgba(255, 255, 255, 0.15)", // semi-transparent white
              backdropFilter: "blur(10px)", // blur effect behind the glass
              WebkitBackdropFilter: "blur(10px)", // for Safari support
              borderRadius: 3,
              border: "1px solid rgba(255, 255, 255, 0.3)", // subtle border
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
              padding: 3,
              boxShadow: "0 12px 32px rgba(0,0,0,0.12)",
              borderRadius: 4,
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 6 } }}>
              <Typography
                variant="h5"
                sx={{
                  mb: 4,
                  fontWeight: 700,
                  color: "text.primary",
                  textAlign: "center",
                  letterSpacing: 1.2,
                  color: "pink",
                }}
              >
                Tech Stack
              </Typography>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                aria-live="polite"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 16,
                  justifyContent: "center",
                }}
              >
                {techStack.map((tech) => (
                  <motion.div
                    key={tech.name}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.15,
                      y: -6,
                      boxShadow: `0 8px 15px ${tech.color}88`,
                      transition: { duration: 0.3, ease: "easeOut" },
                    }}
                    style={{
                      backgroundColor: tech.color,
                      color: "white",
                      fontWeight: 700,
                      fontSize: "1rem",
                      borderRadius: 30,
                      padding: "8px 18px",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      cursor: "pointer",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
                      userSelect: "none",
                      minWidth: 130,
                      justifyContent: "center",
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${tech.name} technology`}
                  >
                    <Box
                      sx={{
                        fontSize: 24,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {tech.icon}
                    </Box>
                    <span>{tech.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </CardContent>
          </Card>
        </AnimatedSection>
      </Container>
    </Box>
  );
};

export default About;
