import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Chip,
  Avatar,
  LinearProgress,
  Paper,
} from "@mui/material";
import {
  SentimentSatisfied as HappyIcon,
  SentimentDissatisfied as SadIcon,
  SentimentNeutral as NeutralIcon,
  Favorite as LoveIcon,
  Psychology as ThinkingIcon,
  Lightbulb as InsightIcon,
  TrendingUp as TrendingUpIcon,
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";

const EmotionalCompassPage = () => {
  // const { t } = useLanguage(); // Prepared for future translations

  // Mock emotional data
  const emotionalData = {
    currentMood: "Happy",
    weeklyTrend: "+15%",
    dominantEmotions: [
      { emotion: "Joy", percentage: 35, color: "#FFD700", icon: <HappyIcon /> },
      {
        emotion: "Peace",
        percentage: 25,
        color: "#87CEEB",
        icon: <NeutralIcon />,
      },
      { emotion: "Love", percentage: 20, color: "#FF69B4", icon: <LoveIcon /> },
      {
        emotion: "Gratitude",
        percentage: 15,
        color: "#98FB98",
        icon: <InsightIcon />,
      },
      {
        emotion: "Nostalgia",
        percentage: 5,
        color: "#DDA0DD",
        icon: <ThinkingIcon />,
      },
    ],
    weeklyPattern: [
      { day: "Mon", mood: 7, memories: 3 },
      { day: "Tue", mood: 8, memories: 5 },
      { day: "Wed", mood: 6, memories: 2 },
      { day: "Thu", mood: 9, memories: 4 },
      { day: "Fri", mood: 8, memories: 6 },
      { day: "Sat", mood: 9, memories: 8 },
      { day: "Sun", mood: 7, memories: 4 },
    ],
    insights: [
      "You feel most joyful on weekends when spending time with family",
      "Your mood improves significantly after creating new memories",
      "Tuesday and Thursday are your most emotionally balanced days",
      "Nature-related memories bring you the most peace",
    ],
  };

  const getMoodColor = (mood) => {
    if (mood >= 8) return "#4CAF50";
    if (mood >= 6) return "#FF9800";
    return "#f44336";
  };

  const getMoodIcon = (mood) => {
    if (mood >= 8) return <HappyIcon />;
    if (mood >= 6) return <NeutralIcon />;
    return <SadIcon />;
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h3"
            sx={{ fontWeight: 600, color: "#2E3A59", mb: 2 }}
          >
            🧭 Emotional Compass
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Track your emotional patterns and discover insights about your
            well-being
          </Typography>
        </Box>
      </motion.div>

      {/* Current Mood Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                textAlign: "center",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 2,
                    backgroundColor: "rgba(255,255,255,0.2)",
                  }}
                >
                  <HappyIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                  {emotionalData.currentMood}
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Current Emotional State
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card
              sx={{
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                color: "white",
                textAlign: "center",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 2,
                    backgroundColor: "rgba(255,255,255,0.2)",
                  }}
                >
                  <TrendingUpIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                  {emotionalData.weeklyTrend}
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Weekly Improvement
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={4}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card
              sx={{
                background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                color: "white",
                textAlign: "center",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 2,
                    backgroundColor: "rgba(255,255,255,0.2)",
                  }}
                >
                  <CalendarIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                  7 Days
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Tracking Period
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Emotional Breakdown */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card>
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 600, mb: 3, color: "#2E3A59" }}
                >
                  Emotional Distribution
                </Typography>
                {emotionalData.dominantEmotions.map((emotion, index) => (
                  <Box key={emotion.emotion} sx={{ mb: 2 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 1,
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Avatar
                          sx={{
                            width: 32,
                            height: 32,
                            backgroundColor: emotion.color + "20",
                            color: emotion.color,
                          }}
                        >
                          {emotion.icon}
                        </Avatar>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {emotion.emotion}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {emotion.percentage}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={emotion.percentage}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: emotion.color + "20",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: emotion.color,
                          borderRadius: 4,
                        },
                      }}
                    />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card>
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 600, mb: 3, color: "#2E3A59" }}
                >
                  Weekly Mood Pattern
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 2,
                  }}
                >
                  {emotionalData.weeklyPattern.map((day, index) => (
                    <Box key={day.day} sx={{ textAlign: "center", flex: 1 }}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mb: 1 }}
                      >
                        {day.day}
                      </Typography>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: day.mood * 10 }}
                        transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                      >
                        <Box
                          sx={{
                            width: 24,
                            height: day.mood * 10,
                            backgroundColor: getMoodColor(day.mood),
                            borderRadius: 2,
                            mx: "auto",
                            mb: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                          }}
                        >
                          {getMoodIcon(day.mood)}
                        </Box>
                      </motion.div>
                      <Typography variant="caption" color="text.secondary">
                        {day.memories} memories
                      </Typography>
                    </Box>
                  ))}
                </Box>
                <Box
                  sx={{
                    mt: 2,
                    display: "flex",
                    gap: 2,
                    justifyContent: "center",
                  }}
                >
                  <Chip
                    size="small"
                    label="Happy (8-10)"
                    sx={{ backgroundColor: "#4CAF5020", color: "#4CAF50" }}
                  />
                  <Chip
                    size="small"
                    label="Neutral (6-7)"
                    sx={{ backgroundColor: "#FF980020", color: "#FF9800" }}
                  />
                  <Chip
                    size="small"
                    label="Low (1-5)"
                    sx={{ backgroundColor: "#f4433620", color: "#f44336" }}
                  />
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Paper sx={{ p: 3 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 600, mb: 3, color: "#2E3A59" }}
          >
            💡 Emotional Insights
          </Typography>
          <Grid container spacing={2}>
            {emotionalData.insights.map((insight, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                >
                  <Card
                    sx={{
                      backgroundColor: "#f8f9fa",
                      border: "1px solid #e9ecef",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        transition: "transform 0.2s ease",
                      },
                    }}
                  >
                    <CardContent>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 2,
                        }}
                      >
                        <Avatar
                          sx={{
                            backgroundColor: "#2E3A59",
                            width: 32,
                            height: 32,
                          }}
                        >
                          <InsightIcon sx={{ fontSize: 18 }} />
                        </Avatar>
                        <Typography
                          variant="body2"
                          sx={{ flex: 1, lineHeight: 1.6 }}
                        >
                          {insight}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </motion.div>
    </Container>
  );
};

export default EmotionalCompassPage;
