import React from "react";
import { motion } from "framer-motion";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Fade,
} from "@mui/material";
import { Code, Storage, Web, Build } from "@mui/icons-material";
import AnimatedSection from "../components/AnimatedSection";
import theme from "../theme/theme";
import ParticleBackground from "../components/ParticleBackground";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Web />,
      color: "#2196F3",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "JavaScript", level: 92 },
        { name: "React.js", level: 88 },
        { name: "Material UI", level: 85 },
      ],
    },
    {
      title: "Backend Development",
      icon: <Code />,
      color: "#4CAF50",
      skills: [
        { name: "Node.js", level: 87 },
        { name: "Express.js", level: 85 },
        { name: "RESTful APIs", level: 90 },
        { name: "Authentication", level: 88 },
      ],
    },
    {
      title: "Database & Storage",
      icon: <Storage />,
      color: "#FF9800",
      skills: [
        { name: "MySQL", level: 82 },
        { name: "Database Design", level: 80 },
        { name: "Query Optimization", level: 75 },
      ],
    },
    {
      title: "Tools & Others",
      icon: <Build />,
      color: "#9C27B0",
      skills: [
        { name: "WordPress", level: 85 },
        { name: "Git & GitHub", level: 90 },
        { name: "Responsive Design", level: 92 },
        { name: "Performance Optimization", level: 80 },
      ],
    },
  ];

  const certifications = [
    "React Developer Certification",
    "Node.js Certified Developer",
    "MySQL Database Administration",
    "WordPress Developer Certification",
    "JavaScript ES6+ Specialist",
  ];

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
    <Box
      sx={{
        py: 8,
        // backgroundColor: "background.default",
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
              mb: 2,
              fontWeight: 700,
              color: "text.primary",
              position: "relative",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: -10,
                left: "50%",
                transform: "translateX(-50%)",
                width: 60,
                height: 4,
                backgroundColor: "primary.main",
                borderRadius: 2,
              },
              color:"pink"
            }}
          >
            Skills & Expertise
          </Typography>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Typography
            variant="body1"
            sx={{
              textAlign: "center",
              mb: 6,
              color: "text.secondary",
              fontSize: "1.1rem",
              maxWidth: 600,
              mx: "auto",
              color: "white",
            }}
          >
            A comprehensive overview of my technical skills and proficiency
            levels across different areas of web development.
          </Typography>
        </AnimatedSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Grid container spacing={4} sx={{ mb: 6 }}>
            {skillCategories.map((category, index) => (
              <Grid item xs={12} md={6} key={index}>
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
                        height: "100%",
                        background: "rgba(255, 255, 255, 0.15)", 
                        backdropFilter: "blur(10px)", 
                        WebkitBackdropFilter: "blur(10px)", 
                        border: "1px solid rgba(255, 255, 255, 0.3)", 
                        padding: 3,
                        borderRadius: 4,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                        transition:
                          "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.5 + index * 0.1,
                            duration: 0.5,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              mb: 3,
                            }}
                          >
                            <motion.div
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.6 }}
                            >
                              <Box
                                sx={{
                                  backgroundColor: category.color,
                                  color: "white",
                                  borderRadius: "50%",
                                  p: 1,
                                  mr: 2,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                                }}
                              >
                                {category.icon}
                              </Box>
                            </motion.div>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 600,
                                color: "text.primary",
                              }}
                            >
                              {category.title}
                            </Typography>
                          </Box>
                        </motion.div>

                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skillIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.7 + skillIndex * 0.1,
                              duration: 0.5,
                            }}
                          >
                            <Box sx={{ mb: 2 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  mb: 1,
                                }}
                              >
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: 500,
                                    color: "text.primary",
                                  }}
                                >
                                  {skill.name}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: "text.secondary",
                                  }}
                                >
                                  {skill.level}%
                                </Typography>
                              </Box>
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{
                                  delay: 0.8 + skillIndex * 0.1,
                                  duration: 1,
                                }}
                              >
                                <LinearProgress
                                  variant="determinate"
                                  value={skill.level}
                                  sx={{
                                    height: 8,
                                    borderRadius: 4,
                                    backgroundColor: "grey.200",
                                    "& .MuiLinearProgress-bar": {
                                      backgroundColor: category.color,
                                      borderRadius: 4,
                                      transition: "transform 1s ease-in-out",
                                    },
                                  }}
                                />
                              </motion.div>
                            </Box>
                          </motion.div>
                        ))}
                      </CardContent>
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

export default Skills;
