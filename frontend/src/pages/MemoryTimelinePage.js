import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
  Paper,
  Fab,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from "@mui/lab";
import {
  Timeline as TimelineIcon,
  Memory as MemoryIcon,
  Favorite as HeartIcon,
  Photo as PhotoIcon,
  VoiceChat as VoiceIcon,
  VideoCall as VideoIcon,
  Note as NoteIcon,
  CalendarToday as CalendarIcon,
  FilterList as FilterIcon,
  Search as SearchIcon,
  TrendingUp as TrendingIcon,
  People as FamilyIcon,
  Nature as NatureIcon,
  Flight as TravelIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Home as HomeIcon,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";

const MemoryTimelinePage = () => {
  // const { t } = useLanguage(); // Prepared for future translations
  const [selectedYear, setSelectedYear] = useState("2024");
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Mock timeline memories data
  const timelineMemories = {
    2024: [
      {
        id: "1",
        date: "January 15, 2024",
        title: "New Year Family Gathering",
        content:
          "Everyone came together for a beautiful New Year celebration. We shared hopes and dreams for 2024.",
        type: "family",
        media: "photo",
        emotion: "joy",
        tags: ["family", "celebration", "new-year"],
        color: "#FF6B6B",
      },
      {
        id: "2",
        date: "February 14, 2024",
        title: "Valentine's Day Surprise",
        content:
          "Received the most beautiful bouquet and had a romantic dinner. Felt so loved and cherished.",
        type: "love",
        media: "photo",
        emotion: "love",
        tags: ["romance", "surprise", "flowers"],
        color: "#E91E63",
      },
      {
        id: "3",
        date: "March 20, 2024",
        title: "Spring Garden Blooming",
        content:
          "The garden came alive with beautiful spring flowers. Spent the morning planting new roses.",
        type: "nature",
        media: "photo",
        emotion: "peace",
        tags: ["garden", "flowers", "spring"],
        color: "#4CAF50",
      },
      {
        id: "4",
        date: "April 10, 2024",
        title: "Grandchild's First Steps",
        content:
          "Little Emma took her first steps today! Such a precious milestone captured on video.",
        type: "family",
        media: "video",
        emotion: "joy",
        tags: ["grandchild", "milestone", "first-steps"],
        color: "#FF9800",
      },
      {
        id: "5",
        date: "May 25, 2024",
        title: "Mountain Hiking Adventure",
        content:
          "Completed the challenging mountain trail. The view from the top was absolutely breathtaking.",
        type: "adventure",
        media: "photo",
        emotion: "accomplishment",
        tags: ["hiking", "mountain", "achievement"],
        color: "#2196F3",
      },
    ],
    2023: [
      {
        id: "6",
        date: "December 25, 2023",
        title: "Christmas Morning Magic",
        content:
          "Woke up to the most beautiful snowy Christmas morning. The kids' faces were priceless opening gifts.",
        type: "family",
        media: "video",
        emotion: "joy",
        tags: ["christmas", "family", "snow", "gifts"],
        color: "#F44336",
      },
      {
        id: "7",
        date: "November 24, 2023",
        title: "Thanksgiving Gratitude",
        content:
          "Gathered with three generations around the dinner table. So grateful for family and traditions.",
        type: "family",
        media: "photo",
        emotion: "gratitude",
        tags: ["thanksgiving", "family", "gratitude"],
        color: "#FF9800",
      },
      {
        id: "8",
        date: "October 15, 2023",
        title: "Autumn Leaves Photography",
        content:
          "Spent the afternoon capturing the beautiful fall colors. Nature's artwork at its finest.",
        type: "nature",
        media: "photo",
        emotion: "wonder",
        tags: ["autumn", "photography", "leaves"],
        color: "#FF5722",
      },
      {
        id: "9",
        date: "September 5, 2023",
        title: "Retirement Party",
        content:
          "Celebrated 35 years of career with colleagues and family. New chapter begins!",
        type: "achievement",
        media: "photo",
        emotion: "pride",
        tags: ["retirement", "achievement", "career"],
        color: "#3F51B5",
      },
    ],
  };

  const years = Object.keys(timelineMemories);
  const currentMemories = timelineMemories[selectedYear] || [];

  const filteredMemories =
    selectedFilter === "all"
      ? currentMemories
      : currentMemories.filter((memory) => memory.type === selectedFilter);

  const getMediaIcon = (media) => {
    switch (media) {
      case "photo":
        return <PhotoIcon />;
      case "video":
        return <VideoIcon />;
      case "voice":
        return <VoiceIcon />;
      default:
        return <NoteIcon />;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "family":
        return <FamilyIcon />;
      case "nature":
        return <NatureIcon />;
      case "travel":
        return <TravelIcon />;
      case "work":
        return <WorkIcon />;
      case "school":
        return <SchoolIcon />;
      case "home":
        return <HomeIcon />;
      default:
        return <MemoryIcon />;
    }
  };

  const memoryStats = {
    totalMemories: currentMemories.length,
    photoMemories: currentMemories.filter((m) => m.media === "photo").length,
    videoMemories: currentMemories.filter((m) => m.media === "video").length,
    favoriteMemories: currentMemories.filter(
      (m) => m.emotion === "joy" || m.emotion === "love",
    ).length,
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
            📅 Memory Timeline
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Journey through your precious memories across the years
          </Typography>
        </Box>
      </motion.div>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={6} md={3}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card
              sx={{
                textAlign: "center",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
              }}
            >
              <CardContent>
                <MemoryIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                  {memoryStats.totalMemories}
                </Typography>
                <Typography variant="body2">Total Memories</Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        <Grid item xs={6} md={3}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card
              sx={{
                textAlign: "center",
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                color: "white",
              }}
            >
              <CardContent>
                <PhotoIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                  {memoryStats.photoMemories}
                </Typography>
                <Typography variant="body2">Photos</Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        <Grid item xs={6} md={3}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card
              sx={{
                textAlign: "center",
                background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                color: "white",
              }}
            >
              <CardContent>
                <VideoIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                  {memoryStats.videoMemories}
                </Typography>
                <Typography variant="body2">Videos</Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        <Grid item xs={6} md={3}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card
              sx={{
                textAlign: "center",
                background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                color: "white",
              }}
            >
              <CardContent>
                <HeartIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                  {memoryStats.favoriteMemories}
                </Typography>
                <Typography variant="body2">Favorites</Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Controls */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Select Year</InputLabel>
              <Select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                label="Select Year"
              >
                {years.map((year) => (
                  <MenuItem key={year} value={year}>
                    📅 {year}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Filter by Type</InputLabel>
              <Select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                label="Filter by Type"
              >
                <MenuItem value="all">🌟 All Memories</MenuItem>
                <MenuItem value="family">👨‍👩‍👧‍👦 Family</MenuItem>
                <MenuItem value="nature">🌿 Nature</MenuItem>
                <MenuItem value="love">💕 Love</MenuItem>
                <MenuItem value="adventure">🏔️ Adventure</MenuItem>
                <MenuItem value="achievement">🏆 Achievement</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
              <Button variant="outlined" startIcon={<SearchIcon />}>
                Search
              </Button>
              <Button variant="outlined" startIcon={<FilterIcon />}>
                Advanced Filter
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <Timeline position="alternate">
          <AnimatePresence>
            {filteredMemories.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <TimelineItem>
                  <TimelineSeparator>
                    <TimelineDot
                      sx={{
                        backgroundColor: memory.color,
                        width: 60,
                        height: 60,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {getTypeIcon(memory.type)}
                    </TimelineDot>
                    {index < filteredMemories.length - 1 && (
                      <TimelineConnector sx={{ height: 60 }} />
                    )}
                  </TimelineSeparator>
                  <TimelineContent>
                    <Card
                      sx={{
                        mb: 2,
                        "&:hover": {
                          transform: "translateY(-2px)",
                          transition: "transform 0.2s ease",
                          boxShadow: `0 8px 25px ${memory.color}30`,
                        },
                      }}
                    >
                      <CardContent>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            mb: 2,
                          }}
                        >
                          <Box>
                            <Typography
                              variant="h6"
                              sx={{ fontWeight: 600, color: "#2E3A59", mb: 1 }}
                            >
                              {memory.title}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                              }}
                            >
                              <CalendarIcon sx={{ fontSize: 14 }} />
                              {memory.date}
                            </Typography>
                          </Box>
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <Avatar
                              sx={{
                                backgroundColor: memory.color + "20",
                                color: memory.color,
                                width: 32,
                                height: 32,
                              }}
                            >
                              {getMediaIcon(memory.media)}
                            </Avatar>
                            <IconButton size="small">
                              <HeartIcon sx={{ color: "#ff4757" }} />
                            </IconButton>
                          </Box>
                        </Box>

                        <Typography
                          variant="body1"
                          sx={{ mb: 2, lineHeight: 1.6 }}
                        >
                          {memory.content}
                        </Typography>

                        <Box
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 1,
                            mb: 2,
                          }}
                        >
                          {memory.tags.map((tag) => (
                            <Chip
                              key={tag}
                              label={tag}
                              size="small"
                              sx={{
                                backgroundColor: memory.color + "20",
                                color: memory.color,
                                border: `1px solid ${memory.color}40`,
                              }}
                            />
                          ))}
                        </Box>

                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Chip
                            label={memory.emotion}
                            size="small"
                            sx={{
                              backgroundColor: memory.color,
                              color: "white",
                              textTransform: "capitalize",
                            }}
                          />
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <Tooltip title="View Details">
                              <IconButton size="small">
                                <MemoryIcon />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Share Memory">
                              <IconButton size="small">
                                <TrendingIcon />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </TimelineContent>
                </TimelineItem>
              </motion.div>
            ))}
          </AnimatePresence>
        </Timeline>
      </motion.div>

      {/* Empty State */}
      {filteredMemories.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Paper sx={{ p: 6, textAlign: "center" }}>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
              No memories found for {selectedYear}
              {selectedFilter !== "all" && ` in ${selectedFilter} category`}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try selecting a different year or filter to see your memories
            </Typography>
          </Paper>
        </motion.div>
      )}

      {/* Floating Action Button */}
      <Fab
        color="primary"
        sx={{
          position: "fixed",
          bottom: 16,
          right: 16,
          backgroundColor: "#2E3A59",
          "&:hover": { backgroundColor: "#1A2332" },
        }}
      >
        <TimelineIcon />
      </Fab>
    </Container>
  );
};

export default MemoryTimelinePage;
