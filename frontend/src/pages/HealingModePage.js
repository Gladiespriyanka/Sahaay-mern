import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  CircularProgress,
  Chip,
  Button,
  Slider,
  FormControl,
  Select,
  MenuItem,
  Grid,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  FormControlLabel,
  Container,
  Fab,
  Tooltip,
} from "@mui/material";
import {
  PlayArrow,
  Pause,
  VolumeUp,
  VolumeOff,
  SkipNext,
  SkipPrevious,
  FilterList,
  Settings,
  Fullscreen,
  FullscreenExit,
  Mood,
  Nature,
  Star,
  People as Family,
  FlightTakeoff,
  EmojiEvents,
  Message,
  AutoAwesome,
} from "@mui/icons-material";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";

const HealingModePage = () => {
  // const { t } = useLanguage(); // Prepared for future translations
  const [currentMemoryIndex, setCurrentMemoryIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [backgroundMusic, setBackgroundMusic] = useState("calm");
  const [musicVolume, setMusicVolume] = useState(30);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [voiceType, setVoiceType] = useState("female-calm");
  const [selectedTags, setSelectedTags] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [visualEffects, setVisualEffects] = useState("petals");
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);

  const autoPlayRef = useRef(null);
  const speechSynthesisRef = useRef(null);

  // Mock healing memories data
  const {
    data: memories,
    isLoading,
    error,
  } = useQuery("healingMemories", async () => {
    return [
      {
        _id: "1",
        title: "Peaceful Garden Moments",
        description:
          "Walking through the beautiful rose garden on a warm spring morning, feeling the gentle breeze and hearing birds sing their sweet melodies.",
        content:
          "I remember the way the morning dew sparkled on the rose petals, and how the sweet fragrance filled the air. It was one of those perfect moments where everything felt right with the world.",
        tags: ["nature", "peace", "morning"],
        type: "text",
        mood: "peaceful",
        audioUrl: "/healing-audio1.mp3",
        imageUrl: "/garden.jpg",
        createdAt: "2024-01-15",
        emotionScore: 9,
      },
      {
        _id: "2",
        title: "Family Dinner Laughter",
        description:
          "The warmth of gathering around the dinner table with loved ones, sharing stories and laughter that filled our hearts with joy.",
        content:
          "Everyone was telling their funniest stories from the week. Grandma's laugh was so contagious that soon the whole table was in tears from laughing so hard. These are the moments that make life beautiful.",
        tags: ["family", "joy", "together"],
        type: "text",
        mood: "joyful",
        imageUrl: "/family-dinner.jpg",
        createdAt: "2024-01-10",
        emotionScore: 10,
      },
      {
        _id: "3",
        title: "Mountain Sunrise",
        description:
          "Watching the sun rise over the mountains during our camping trip, feeling grateful for the beauty of nature and the gift of a new day.",
        content:
          "The colors painted across the sky were unlike anything I'd ever seen. Orange, pink, and gold dancing together as the sun slowly emerged. In that moment, I felt truly alive and connected to something greater.",
        tags: ["nature", "travel", "gratitude"],
        type: "text",
        mood: "inspiring",
        imageUrl: "/mountain-sunrise.jpg",
        createdAt: "2024-01-05",
        emotionScore: 9,
      },
      {
        _id: "4",
        title: "Graduation Day Pride",
        description:
          "The moment I walked across the stage, seeing the pride in my family's eyes and feeling the weight of years of hard work finally paying off.",
        content:
          "All those late nights studying, the challenges overcome, the dreams that seemed impossible - it all led to this moment. Looking out at the crowd and seeing my family cheering, I knew that anything was possible.",
        tags: ["achievement", "family", "pride"],
        type: "text",
        mood: "triumphant",
        imageUrl: "/graduation.jpg",
        createdAt: "2023-12-20",
        emotionScore: 10,
      },
      {
        _id: "5",
        title: "Letter from My Daughter",
        description:
          "Reading a heartfelt letter from my daughter telling me how much I mean to her and how grateful she is for all our memories together.",
        content:
          "Mom, thank you for always believing in me, for your warm hugs when I needed them most, and for showing me what unconditional love looks like. You are my hero and my best friend.",
        tags: ["family", "love", "messages"],
        type: "text",
        mood: "loving",
        imageUrl: "/letter.jpg",
        createdAt: "2024-01-01",
        emotionScore: 10,
      },
      {
        _id: "6",
        title: "Beach Sunset Meditation",
        description:
          "Sitting on the beach watching the sunset, feeling the sand between my toes and the rhythm of the waves washing away all worries.",
        content:
          "The waves seemed to whisper ancient secrets of peace and serenity. As the sun painted the sky in brilliant colors, I felt all my stress melt away into the ocean.",
        tags: ["nature", "peace", "meditation"],
        type: "text",
        mood: "serene",
        imageUrl: "/beach-sunset.jpg",
        createdAt: "2023-12-15",
        emotionScore: 9,
      },
    ];
  });

  // Filter memories based on selected tags
  const filteredMemories =
    memories?.filter(
      (memory) =>
        selectedTags.length === 0 ||
        selectedTags.some((tag) => memory.tags.includes(tag)),
    ) || [];

  const currentMemory = filteredMemories[currentMemoryIndex];

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlay && isPlaying && filteredMemories.length > 0) {
      autoPlayRef.current = setInterval(() => {
        setCurrentMemoryIndex((prev) => (prev + 1) % filteredMemories.length);
      }, 8000); // 8 seconds per memory
    } else {
      clearInterval(autoPlayRef.current);
    }

    return () => clearInterval(autoPlayRef.current);
  }, [isAutoPlay, isPlaying, filteredMemories.length]);

  // Voice narration
  const speakMemory = (memory) => {
    if (!voiceEnabled || !window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(memory.content);
    utterance.rate = 0.8;
    utterance.pitch = voiceType.includes("female") ? 1.2 : 0.8;
    utterance.volume = 0.7;

    const voices = window.speechSynthesis.getVoices();
    const selectedVoice =
      voices.find((voice) =>
        voiceType.includes("female")
          ? voice.name.includes("Female")
          : voice.name.includes("Male"),
      ) || voices[0];

    if (selectedVoice) utterance.voice = selectedVoice;

    window.speechSynthesis.speak(utterance);
    speechSynthesisRef.current = utterance;
  };

  useEffect(() => {
    if (voiceEnabled && currentMemory && isPlaying) {
      setTimeout(() => {
        if (!window.speechSynthesis) return;

        const utterance = new SpeechSynthesisUtterance(currentMemory.content);
        utterance.rate = 0.8;
        utterance.pitch = voiceType.includes("female") ? 1.2 : 0.8;
        utterance.volume = 0.7;

        const voices = window.speechSynthesis.getVoices();
        const selectedVoice =
          voices.find((voice) =>
            voiceType.includes("female")
              ? voice.name.includes("Female")
              : voice.name.includes("Male"),
          ) || voices[0];

        if (selectedVoice) utterance.voice = selectedVoice;

        window.speechSynthesis.speak(utterance);
        speechSynthesisRef.current = utterance;
      }, 1000);
    }
  }, [currentMemory, voiceEnabled, isPlaying, voiceType]);

  // Background effects
  const getBackgroundEffect = () => {
    const effects = {
      petals: "🌸",
      stars: "⭐",
      clouds: "☁️",
      hearts: "💖",
      butterflies: "🦋",
    };
    return effects[visualEffects] || "🌸";
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying && voiceEnabled && currentMemory) {
      speakMemory(currentMemory);
    } else if (isPlaying && speechSynthesisRef.current) {
      window.speechSynthesis.cancel();
    }
  };

  const handleNext = () => {
    setCurrentMemoryIndex((prev) => (prev + 1) % filteredMemories.length);
    if (speechSynthesisRef.current) window.speechSynthesis.cancel();
  };

  const handlePrevious = () => {
    setCurrentMemoryIndex((prev) =>
      prev === 0 ? filteredMemories.length - 1 : prev - 1,
    );
    if (speechSynthesisRef.current) window.speechSynthesis.cancel();
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const backgroundMusicOptions = [
    { value: "calm", label: "Calm Instrumental", icon: "🎵" },
    { value: "nature", label: "Nature Sounds", icon: "🌿" },
    { value: "spiritual", label: "Spiritual Chants", icon: "🕉️" },
    { value: "hope", label: "Hopeful Melodies", icon: "🌅" },
    { value: "joy", label: "Joyful Harmonies", icon: "😊" },
    { value: "silence", label: "Peaceful Silence", icon: "🤫" },
  ];

  const tagOptions = [
    { value: "family", label: "Family", icon: <Family />, color: "#FF6B6B" },
    { value: "nature", label: "Nature", icon: <Nature />, color: "#4ECDC4" },
    {
      value: "travel",
      label: "Travel",
      icon: <FlightTakeoff />,
      color: "#45B7D1",
    },
    {
      value: "achievement",
      label: "Achievements",
      icon: <EmojiEvents />,
      color: "#F9CA24",
    },
    { value: "love", label: "Love", icon: <Star />, color: "#F0932B" },
    {
      value: "messages",
      label: "Messages",
      icon: <Message />,
      color: "#EB4D4B",
    },
    { value: "peace", label: "Peace", icon: <Mood />, color: "#6C5CE7" },
    { value: "joy", label: "Joy", icon: <AutoAwesome />, color: "#A29BFE" },
  ];

  const aiSuggestedSessions = [
    "Your Grandchildren Moments",
    "Trips You Loved Most",
    "Messages from Your Daughter",
    "Peaceful Nature Memories",
    "Family Celebration Highlights",
    "Achievements You're Proud Of",
  ];

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ ml: 2 }}>
          Loading healing memories...
        </Typography>
      </Box>
    );
  }

  if (error || !filteredMemories.length) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: "center" }}>
        <Typography variant="h5" color="text.secondary">
          No memories found. Start creating some beautiful moments to heal with.
        </Typography>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: isFullscreen ? "100vh" : "calc(100vh - 140px)",
        backgroundColor: isFullscreen ? "#000" : "transparent",
        overflow: "hidden",
      }}
    >
      {/* Animated Background Effects */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(135deg, 
            rgba(255, 182, 193, 0.1) 0%, 
            rgba(173, 216, 230, 0.1) 25%,
            rgba(221, 160, 221, 0.1) 50%,
            rgba(240, 230, 140, 0.1) 75%,
            rgba(255, 218, 185, 0.1) 100%)`,
          animation: "gradientShift 20s ease-in-out infinite",
          "@keyframes gradientShift": {
            "0%, 100%": { opacity: 0.3 },
            "50%": { opacity: 0.6 },
          },
        }}
      >
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              position: "absolute",
              fontSize: "24px",
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            {getBackgroundEffect()}
          </motion.div>
        ))}
      </Box>

      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 1, py: isFullscreen ? 2 : 4 }}
      >
        {!isFullscreen && (
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 300,
                color: "#2E3A59",
                mb: 2,
                textShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              Healing Mode 🌸
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
              Let peaceful memories soothe your soul
            </Typography>
          </Box>
        )}

        {/* Memory Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMemory?._id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <Card
              sx={{
                maxWidth: isFullscreen ? "90%" : 800,
                mx: "auto",
                mb: 4,
                borderRadius: 4,
                background: `linear-gradient(135deg, 
                  rgba(255, 255, 255, 0.95) 0%, 
                  rgba(248, 249, 250, 0.95) 100%)`,
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                overflow: "hidden",
              }}
            >
              {/* Memory Content */}
              <Box sx={{ position: "relative" }}>
                {currentMemory?.imageUrl && (
                  <Box
                    sx={{
                      height: isFullscreen ? 300 : 200,
                      background: `linear-gradient(45deg, #${Math.floor(Math.random() * 16777215).toString(16)}33, #${Math.floor(Math.random() * 16777215).toString(16)}33)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 6, repeat: Infinity }}
                      style={{
                        width: "100%",
                        height: "100%",
                        background: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(${currentMemory.imageUrl})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        display: "flex",
                        gap: 1,
                      }}
                    >
                      <Chip
                        label={currentMemory.mood}
                        size="small"
                        sx={{
                          backgroundColor: "rgba(255,255,255,0.9)",
                          textTransform: "capitalize",
                        }}
                      />
                      <Chip
                        label={`❤️ ${currentMemory.emotionScore}/10`}
                        size="small"
                        sx={{ backgroundColor: "rgba(255,255,255,0.9)" }}
                      />
                    </Box>
                  </Box>
                )}

                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 300,
                      color: "#2E3A59",
                      mb: 2,
                      textAlign: "center",
                    }}
                  >
                    {currentMemory?.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4A5568",
                      lineHeight: 1.8,
                      fontSize: "1.1rem",
                      textAlign: "center",
                      mb: 3,
                    }}
                  >
                    {currentMemory?.content}
                  </Typography>

                  {/* Tags */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      flexWrap: "wrap",
                      gap: 1,
                      mb: 3,
                    }}
                  >
                    {currentMemory?.tags.map((tag) => {
                      const tagOption = tagOptions.find((t) => t.value === tag);
                      return (
                        <Chip
                          key={tag}
                          label={tagOption?.label || tag}
                          icon={tagOption?.icon}
                          size="small"
                          sx={{
                            backgroundColor: tagOption?.color + "20",
                            color: tagOption?.color,
                            border: `1px solid ${tagOption?.color}40`,
                          }}
                        />
                      );
                    })}
                  </Box>

                  {/* Playback Controls */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <IconButton
                      onClick={handlePrevious}
                      sx={{
                        backgroundColor: "rgba(46, 58, 89, 0.1)",
                        "&:hover": { backgroundColor: "rgba(46, 58, 89, 0.2)" },
                      }}
                    >
                      <SkipPrevious />
                    </IconButton>

                    <IconButton
                      onClick={handlePlayPause}
                      sx={{
                        backgroundColor: "#2E3A59",
                        color: "white",
                        width: 64,
                        height: 64,
                        "&:hover": { backgroundColor: "#1A2332" },
                      }}
                    >
                      {isPlaying ? (
                        <Pause sx={{ fontSize: 32 }} />
                      ) : (
                        <PlayArrow sx={{ fontSize: 32 }} />
                      )}
                    </IconButton>

                    <IconButton
                      onClick={handleNext}
                      sx={{
                        backgroundColor: "rgba(46, 58, 89, 0.1)",
                        "&:hover": { backgroundColor: "rgba(46, 58, 89, 0.2)" },
                      }}
                    >
                      <SkipNext />
                    </IconButton>
                  </Box>

                  {/* Progress Indicator */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      mt: 2,
                      gap: 1,
                    }}
                  >
                    {filteredMemories.map((_, index) => (
                      <Box
                        key={index}
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          backgroundColor:
                            index === currentMemoryIndex
                              ? "#2E3A59"
                              : "rgba(46, 58, 89, 0.3)",
                          transition: "all 0.3s ease",
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Box>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Control Panel */}
        {!isFullscreen && (
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              backgroundColor: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)",
            }}
          >
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={4}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={isAutoPlay}
                      onChange={(e) => setIsAutoPlay(e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Auto Play"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={voiceEnabled}
                      onChange={(e) => setVoiceEnabled(e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Voice Narration"
                  sx={{ ml: 2 }}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <VolumeOff />
                  <Slider
                    value={musicVolume}
                    onChange={(e, value) => setMusicVolume(value)}
                    sx={{ flex: 1 }}
                    size="small"
                  />
                  <VolumeUp />
                </Box>
              </Grid>

              <Grid item xs={12} md={4}>
                <Box
                  sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}
                >
                  <Tooltip title="Filter Memories">
                    <IconButton onClick={() => setFilterDialogOpen(true)}>
                      <FilterList />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Settings">
                    <IconButton onClick={() => setSettingsDialogOpen(true)}>
                      <Settings />
                    </IconButton>
                  </Tooltip>
                  <Tooltip
                    title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                  >
                    <IconButton onClick={toggleFullscreen}>
                      {isFullscreen ? <FullscreenExit /> : <Fullscreen />}
                    </IconButton>
                  </Tooltip>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        )}

        {/* Floating Action Button for fullscreen mode */}
        {isFullscreen && (
          <Fab
            color="primary"
            sx={{ position: "fixed", bottom: 16, right: 16 }}
            onClick={toggleFullscreen}
          >
            <FullscreenExit />
          </Fab>
        )}
      </Container>

      {/* Filter Dialog */}
      <Dialog
        open={filterDialogOpen}
        onClose={() => setFilterDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Filter Memories</DialogTitle>
        <DialogContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Memory Tags
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
            {tagOptions.map((tag) => (
              <Chip
                key={tag.value}
                label={tag.label}
                icon={tag.icon}
                onClick={() => {
                  setSelectedTags((prev) =>
                    prev.includes(tag.value)
                      ? prev.filter((t) => t !== tag.value)
                      : [...prev, tag.value],
                  );
                }}
                variant={
                  selectedTags.includes(tag.value) ? "filled" : "outlined"
                }
                sx={{
                  backgroundColor: selectedTags.includes(tag.value)
                    ? tag.color + "40"
                    : "transparent",
                  borderColor: tag.color,
                  color: tag.color,
                }}
              />
            ))}
          </Box>

          <Typography variant="h6" sx={{ mb: 2 }}>
            AI Suggested Sessions
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {aiSuggestedSessions.map((session) => (
              <Button
                key={session}
                variant="outlined"
                startIcon={<AutoAwesome />}
                onClick={() => {
                  toast.info(`Starting "${session}" session...`);
                  setFilterDialogOpen(false);
                }}
                sx={{ justifyContent: "flex-start" }}
              >
                {session}
              </Button>
            ))}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedTags([])}>Clear All</Button>
          <Button onClick={() => setFilterDialogOpen(false)}>Done</Button>
        </DialogActions>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog
        open={settingsDialogOpen}
        onClose={() => setSettingsDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Healing Mode Settings</DialogTitle>
        <DialogContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Background Music
          </Typography>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <Select
              value={backgroundMusic}
              onChange={(e) => setBackgroundMusic(e.target.value)}
            >
              {backgroundMusicOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.icon} {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Typography variant="h6" sx={{ mb: 2 }}>
            Voice Narration
          </Typography>
          <FormControl fullWidth sx={{ mb: 3 }}>
            <Select
              value={voiceType}
              onChange={(e) => setVoiceType(e.target.value)}
            >
              <MenuItem value="female-calm">🎭 Female - Calm</MenuItem>
              <MenuItem value="female-gentle">🎭 Female - Gentle</MenuItem>
              <MenuItem value="male-calm">🎭 Male - Calm</MenuItem>
              <MenuItem value="male-gentle">🎭 Male - Gentle</MenuItem>
            </Select>
          </FormControl>

          <Typography variant="h6" sx={{ mb: 2 }}>
            Visual Effects
          </Typography>
          <FormControl fullWidth>
            <Select
              value={visualEffects}
              onChange={(e) => setVisualEffects(e.target.value)}
            >
              <MenuItem value="petals">🌸 Floating Petals</MenuItem>
              <MenuItem value="stars">⭐ Twinkling Stars</MenuItem>
              <MenuItem value="clouds">☁️ Drifting Clouds</MenuItem>
              <MenuItem value="hearts">💖 Loving Hearts</MenuItem>
              <MenuItem value="butterflies">🦋 Gentle Butterflies</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSettingsDialogOpen(false)}>Done</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HealingModePage;
