import React, { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Chip,
  Avatar,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  Paper,
  LinearProgress,
} from "@mui/material";
import {
  VoiceChat as VoiceChatIcon,
  People as FamilyIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Add as AddIcon,
  Group as GroupIcon,
  RecordVoiceOver as RecordIcon,
  Favorite as HeartIcon,
  Share as ShareIcon,
  Download as DownloadIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";

const SharedStoriesPage = () => {
  // const { t } = useLanguage(); // Prepared for future translations
  const [selectedStory, setSelectedStory] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [storyDialogOpen, setStoryDialogOpen] = useState(false);

  // Mock shared stories data
  const sharedStories = [
    {
      id: "1",
      title: "Our Family's Summer Vacation",
      description:
        "Everyone shares their favorite moments from our trip to the mountains",
      contributors: [
        {
          name: "Mom",
          avatar: "👩",
          voiceNote:
            "The sunrise from the cabin was absolutely breathtaking...",
        },
        {
          name: "Dad",
          avatar: "👨",
          voiceNote: "I loved fishing by the lake with the kids...",
        },
        {
          name: "Sarah",
          avatar: "👧",
          voiceNote:
            "Building sandcastles and collecting shells was so much fun...",
        },
        {
          name: "Mike",
          avatar: "👦",
          voiceNote: "The campfire stories and s'mores were the best part...",
        },
      ],
      duration: "12:34",
      createdAt: "2024-01-15",
      theme: "vacation",
      status: "completed",
      likes: 15,
      color: "#4CAF50",
    },
    {
      id: "2",
      title: "Grandma's 80th Birthday",
      description: "Family members share their favorite memories of Grandma",
      contributors: [
        {
          name: "Grandma",
          avatar: "👵",
          voiceNote:
            "I'm so grateful for all the love from my beautiful family...",
        },
        {
          name: "John",
          avatar: "👨",
          voiceNote:
            "Mom always made the best apple pies and gave the warmest hugs...",
        },
        {
          name: "Lisa",
          avatar: "👩",
          voiceNote:
            "Her bedtime stories were magical and filled with wisdom...",
        },
        {
          name: "Emma",
          avatar: "👧",
          voiceNote:
            "Grandma taught me how to knit and shared so many stories...",
        },
      ],
      duration: "18:45",
      createdAt: "2024-01-10",
      theme: "birthday",
      status: "completed",
      likes: 23,
      color: "#FF6B6B",
    },
    {
      id: "3",
      title: "Dad's Retirement Celebration",
      description: "Colleagues and family celebrate Dad's 35-year career",
      contributors: [
        {
          name: "Dad",
          avatar: "👨",
          voiceNote: "These 35 years have been an incredible journey...",
        },
        {
          name: "Boss",
          avatar: "👔",
          voiceNote: "Tom has been an inspiration to everyone in the office...",
        },
        {
          name: "Mom",
          avatar: "👩",
          voiceNote: "I'm so proud of everything he's accomplished...",
        },
      ],
      duration: "25:12",
      createdAt: "2024-01-05",
      theme: "achievement",
      status: "in-progress",
      likes: 8,
      color: "#2196F3",
    },
    {
      id: "4",
      title: "Wedding Anniversary Stories",
      description:
        "25 years of love - family and friends share their favorite moments",
      contributors: [
        {
          name: "Mom",
          avatar: "👩",
          voiceNote: "Our first dance still gives me butterflies...",
        },
        {
          name: "Dad",
          avatar: "👨",
          voiceNote: "Best decision I ever made was asking you to marry me...",
        },
        {
          name: "Best Friend",
          avatar: "👭",
          voiceNote: "I knew they were perfect for each other from day one...",
        },
      ],
      duration: "16:28",
      createdAt: "2023-12-28",
      theme: "love",
      status: "completed",
      likes: 31,
      color: "#E91E63",
    },
  ];

  const storyTemplates = [
    {
      title: "Family Vacation",
      icon: "🏖️",
      description: "Collect everyone's favorite travel moments",
    },
    {
      title: "Birthday Celebration",
      icon: "🎂",
      description: "Birthday wishes and memories",
    },
    {
      title: "Holiday Traditions",
      icon: "🎄",
      description: "Share your family's special traditions",
    },
    {
      title: "Achievement Milestone",
      icon: "🏆",
      description: "Celebrate accomplishments together",
    },
    {
      title: "Wedding Anniversary",
      icon: "💒",
      description: "Love stories and anniversary wishes",
    },
    {
      title: "New Baby",
      icon: "👶",
      description: "Welcome messages for the newest family member",
    },
  ];

  const handlePlayStory = (story) => {
    setSelectedStory(story);
    setIsPlaying(true);
    // Simulate playing the combined story
  };

  const handleStopStory = () => {
    setIsPlaying(false);
    setSelectedStory(null);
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
            🎙️ Shared Stories
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Combine family voices into beautiful shared narratives
          </Typography>
        </Box>
      </motion.div>

      {/* Currently Playing Story */}
      {selectedStory && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Paper
            sx={{
              p: 3,
              mb: 4,
              background: `linear-gradient(135deg, ${selectedStory.color}20, ${selectedStory.color}10)`,
              border: `2px solid ${selectedStory.color}40`,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar
                  sx={{
                    backgroundColor: selectedStory.color,
                    width: 56,
                    height: 56,
                  }}
                >
                  <VoiceChatIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 600, color: "#2E3A59" }}
                  >
                    {selectedStory.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedStory.contributors.length} voices •{" "}
                    {selectedStory.duration}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton
                  onClick={
                    isPlaying
                      ? handleStopStory
                      : () => handlePlayStory(selectedStory)
                  }
                  sx={{ backgroundColor: selectedStory.color, color: "white" }}
                >
                  {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </IconButton>
                <IconButton>
                  <ShareIcon />
                </IconButton>
                <IconButton>
                  <DownloadIcon />
                </IconButton>
              </Box>
            </Box>
            {isPlaying && (
              <Box sx={{ mt: 2 }}>
                <LinearProgress
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: `${selectedStory.color}20`,
                    "& .MuiLinearProgress-bar": {
                      backgroundColor: selectedStory.color,
                    },
                  }}
                />
                <Typography variant="caption" sx={{ mt: 1, display: "block" }}>
                  Playing combined story...
                </Typography>
              </Box>
            )}
          </Paper>
        </motion.div>
      )}

      {/* Stories Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {sharedStories.map((story, index) => (
          <Grid item xs={12} md={6} key={story.id}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                sx={{
                  height: "100%",
                  position: "relative",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    transition: "transform 0.2s ease",
                    boxShadow: `0 8px 25px ${story.color}30`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      mb: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar sx={{ backgroundColor: story.color }}>
                        <GroupIcon />
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, color: "#2E3A59" }}
                        >
                          {story.title}
                        </Typography>
                        <Chip
                          label={story.status}
                          size="small"
                          color={
                            story.status === "completed" ? "success" : "warning"
                          }
                          sx={{ mt: 0.5 }}
                        />
                      </Box>
                    </Box>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                    >
                      <HeartIcon sx={{ fontSize: 16, color: "#ff4757" }} />
                      <Typography variant="caption">{story.likes}</Typography>
                    </Box>
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {story.description}
                  </Typography>

                  <Typography
                    variant="subtitle2"
                    sx={{ mb: 1, color: "#2E3A59" }}
                  >
                    Contributors ({story.contributors.length}):
                  </Typography>
                  <Box
                    sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}
                  >
                    {story.contributors.map((contributor, idx) => (
                      <Chip
                        key={idx}
                        label={contributor.name}
                        avatar={
                          <Avatar sx={{ fontSize: "0.8rem" }}>
                            {contributor.avatar}
                          </Avatar>
                        }
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: 2,
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      Duration: {story.duration}
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<PlayIcon />}
                      onClick={() => handlePlayStory(story)}
                      sx={{
                        backgroundColor: story.color,
                        "&:hover": {
                          backgroundColor: story.color,
                          filter: "brightness(0.9)",
                        },
                      }}
                    >
                      Play Story
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Story Templates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Paper sx={{ p: 3 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 600, mb: 3, color: "#2E3A59" }}
          >
            ✨ Create New Shared Story
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Choose a template to start collecting family voices around a theme
          </Typography>
          <Grid container spacing={2}>
            {storyTemplates.map((template, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  <Card
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        transition: "transform 0.2s ease",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                      },
                    }}
                  >
                    <CardContent sx={{ textAlign: "center", p: 2 }}>
                      <Typography variant="h4" sx={{ mb: 1 }}>
                        {template.icon}
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, mb: 1, color: "#2E3A59" }}
                      >
                        {template.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {template.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </motion.div>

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
        onClick={() => setStoryDialogOpen(true)}
      >
        <AddIcon />
      </Fab>

      {/* Create Story Dialog */}
      <Dialog
        open={storyDialogOpen}
        onClose={() => setStoryDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Create New Shared Story</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Start by recording your voice message, then invite family members to
            add their voices to create a beautiful shared narrative.
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
            <Button variant="outlined" startIcon={<RecordIcon />}>
              Record Your Voice
            </Button>
            <Button variant="outlined" startIcon={<FamilyIcon />}>
              Invite Family
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStoryDialogOpen(false)}>Cancel</Button>
          <Button variant="contained">Get Started</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SharedStoriesPage;
