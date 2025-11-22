import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  IconButton,
  Avatar,
  Divider,
  Paper,
  Grid,
  Skeleton,
} from "@mui/material";
import {
  ArrowBack as BackIcon,
  Edit as EditIcon,
  Share as ShareIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  AccessTime as TimeIcon,
  EmojiEmotions as EmotionIcon,
  Image as ImageIcon,
  AudioFile as AudioIcon,
  VideoFile as VideoIcon,
  Psychology as AIIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";

const MemoryDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [memory, setMemory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiInsights, setAiInsights] = useState(null);

  useEffect(() => {
    // Mock data - replace with API call
    const mockMemory = {
      id: parseInt(id),
      title: "Lunch with Sarah at the new café",
      content: `Had such a wonderful time catching up with Sarah today. The café had the most beautiful garden seating, and we talked for hours about everything and nothing. The lavender latte was incredible!

The weather was perfect - warm but not too hot, with a gentle breeze that made the outdoor seating feel magical. Sarah told me about her new job and how excited she is about the creative opportunities. We reminisced about our college days and laughed until our sides hurt.

The café itself was like something out of a fairy tale. Hanging plants everywhere, string lights creating a cozy ambiance, and the most delicious pastries. I had their signature lavender honey scone that practically melted in my mouth.

We made plans to come back next month when they're launching their evening menu. It's moments like these that remind me how precious friendship is and how important it is to make time for the people who matter.`,
      emotion: "happy",
      tags: ["friends", "food", "café", "nostalgia", "nature"],
      date: new Date("2024-01-15"),
      isFavorite: true,
      mediaType: "image",
      color: "#a8b3ff",
      location: "Garden Café Downtown",
      weather: "Sunny, 72°F",
      people: ["Sarah Johnson"],
      mood: "Joyful and grateful",
    };

    const mockInsights = {
      sentiment: "Very Positive",
      keyEmotions: ["Joy", "Gratitude", "Nostalgia", "Contentment"],
      themes: ["Friendship", "Food & Dining", "Nature", "Memories"],
      suggestions: [
        "Consider reaching out to Sarah more often",
        "Try visiting more outdoor cafés",
        "Document more friendship moments",
        "Explore lavender-flavored foods",
      ],
      relatedMemories: [
        "Coffee date with Emma",
        "Sarah's birthday celebration",
        "Weekend brunch adventures",
      ],
    };

    setTimeout(() => {
      setMemory(mockMemory);
      setAiInsights(mockInsights);
      setLoading(false);
    }, 1000);
  }, [id]);

  const getMediaIcon = (type) => {
    switch (type) {
      case "image":
        return <ImageIcon />;
      case "audio":
        return <AudioIcon />;
      case "video":
        return <VideoIcon />;
      default:
        return <EmotionIcon />;
    }
  };

  const toggleFavorite = () => {
    setMemory((prev) => ({ ...prev, isFavorite: !prev.isFavorite }));
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Skeleton
          variant="rectangular"
          height={200}
          sx={{ borderRadius: 4, mb: 3 }}
        />
        <Skeleton variant="text" height={40} sx={{ mb: 2 }} />
        <Skeleton variant="text" height={300} sx={{ mb: 3 }} />
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Skeleton
              variant="rectangular"
              height={150}
              sx={{ borderRadius: 2 }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Skeleton
              variant="rectangular"
              height={150}
              sx={{ borderRadius: 2 }}
            />
          </Grid>
        </Grid>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <IconButton onClick={() => navigate("/memories")} sx={{ mr: 2 }}>
            <BackIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Memory Details
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton
              onClick={toggleFavorite}
              sx={{ color: memory.isFavorite ? "#ff6b6b" : "action.disabled" }}
            >
              {memory.isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
            <IconButton>
              <ShareIcon />
            </IconButton>
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => navigate(`/memories/${id}/edit`)}
              sx={{ textTransform: "none" }}
            >
              Edit
            </Button>
          </Box>
        </Box>
      </motion.div>

      {/* Memory Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <Card
          sx={{
            mb: 4,
            background: `linear-gradient(135deg, ${memory.color}15, ${memory.color}05)`,
            border: `1px solid ${memory.color}30`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Color Bar */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 6,
              background: `linear-gradient(90deg, ${memory.color}, ${memory.color}80)`,
            }}
          />

          <CardContent sx={{ p: 4, pt: 5 }}>
            {/* Header */}
            <Box
              sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 3 }}
            >
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  backgroundColor: `${memory.color}30`,
                  color: memory.color,
                }}
              >
                {getMediaIcon(memory.mediaType)}
              </Avatar>

              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                  {memory.title}
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
                  <Chip
                    icon={<EmotionIcon />}
                    label={memory.emotion}
                    sx={{
                      backgroundColor: `${memory.color}20`,
                      color: memory.color,
                      fontWeight: 500,
                    }}
                  />
                  <Chip
                    icon={<TimeIcon />}
                    label={format(memory.date, "PPP")}
                    variant="outlined"
                    sx={{
                      borderColor: `${memory.color}50`,
                      color: memory.color,
                    }}
                  />
                  {memory.location && (
                    <Chip
                      label={memory.location}
                      variant="outlined"
                      sx={{
                        borderColor: `${memory.color}50`,
                        color: memory.color,
                      }}
                    />
                  )}
                </Box>
              </Box>
            </Box>

            {/* Content */}
            <Typography
              variant="body1"
              sx={{
                lineHeight: 1.8,
                mb: 4,
                fontSize: "1.1rem",
                color: "text.primary",
                whiteSpace: "pre-line",
              }}
            >
              {memory.content}
            </Typography>

            {/* Tags */}
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
              {memory.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={`#${tag}`}
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: `${memory.color}50`,
                    color: memory.color,
                    "&:hover": {
                      backgroundColor: `${memory.color}10`,
                    },
                    cursor: "pointer",
                  }}
                />
              ))}
            </Box>

            {/* Metadata */}
            <Divider sx={{ my: 3 }} />
            <Grid container spacing={3}>
              {memory.weather && (
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                  >
                    Weather
                  </Typography>
                  <Typography variant="body2">{memory.weather}</Typography>
                </Grid>
              )}
              {memory.people && memory.people.length > 0 && (
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                  >
                    People
                  </Typography>
                  {memory.people.map((person) => (
                    <Chip
                      key={person}
                      label={person}
                      size="small"
                      sx={{ mr: 0.5, mb: 0.5 }}
                    />
                  ))}
                </Grid>
              )}
              {memory.mood && (
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                  >
                    Mood
                  </Typography>
                  <Typography variant="body2">{memory.mood}</Typography>
                </Grid>
              )}
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Insights */}
      {aiInsights && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Card sx={{ p: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  mr: 2,
                  background:
                    "linear-gradient(135deg, #a8b3ff 0%, #ffb3d9 100%)",
                }}
              >
                <AIIcon />
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                AI Insights
              </Typography>
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper
                  sx={{
                    p: 3,
                    backgroundColor: "rgba(168, 179, 255, 0.1)",
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 2 }}
                  >
                    Sentiment Analysis
                  </Typography>
                  <Chip
                    label={aiInsights.sentiment}
                    sx={{
                      backgroundColor: "#4ade80",
                      color: "white",
                      fontWeight: 500,
                    }}
                  />
                </Paper>

                <Paper
                  sx={{ p: 3, backgroundColor: "rgba(255, 179, 217, 0.1)" }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 2 }}
                  >
                    Key Emotions
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {aiInsights.keyEmotions.map((emotion) => (
                      <Chip
                        key={emotion}
                        label={emotion}
                        size="small"
                        sx={{
                          backgroundColor: "rgba(255, 179, 217, 0.3)",
                          color: "#d946ef",
                        }}
                      />
                    ))}
                  </Box>
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper
                  sx={{
                    p: 3,
                    backgroundColor: "rgba(179, 255, 230, 0.1)",
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 2 }}
                  >
                    Themes
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {aiInsights.themes.map((theme) => (
                      <Chip
                        key={theme}
                        label={theme}
                        size="small"
                        sx={{
                          backgroundColor: "rgba(179, 255, 230, 0.3)",
                          color: "#059669",
                        }}
                      />
                    ))}
                  </Box>
                </Paper>

                <Paper
                  sx={{ p: 3, backgroundColor: "rgba(255, 216, 155, 0.1)" }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 2 }}
                  >
                    Suggestions
                  </Typography>
                  {aiInsights.suggestions.map((suggestion, index) => (
                    <Typography
                      key={index}
                      variant="body2"
                      sx={{ mb: 1, color: "text.secondary" }}
                    >
                      • {suggestion}
                    </Typography>
                  ))}
                </Paper>
              </Grid>

              <Grid item xs={12}>
                <Paper
                  sx={{ p: 3, backgroundColor: "rgba(168, 179, 255, 0.05)" }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, mb: 2 }}
                  >
                    Related Memories
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {aiInsights.relatedMemories.map((relatedMemory) => (
                      <Chip
                        key={relatedMemory}
                        label={relatedMemory}
                        onClick={() => {
                          /* Navigate to related memory */
                        }}
                        sx={{
                          cursor: "pointer",
                          "&:hover": {
                            backgroundColor: "rgba(168, 179, 255, 0.2)",
                          },
                        }}
                      />
                    ))}
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Card>
        </motion.div>
      )}
    </Container>
  );
};

export default MemoryDetailsPage;
