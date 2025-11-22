import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Fab,
  ToggleButton,
  ToggleButtonGroup,
  Avatar,
  IconButton,
  Menu,
  MenuList,
  MenuItem as MenuItemComponent,
  Divider,
  Skeleton,
} from "@mui/material";
import {
  Search as SearchIcon,
  Add as AddIcon,
  FilterList as FilterIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  MoreVert as MoreIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Share as ShareIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  AccessTime as TimeIcon,
  EmojiEmotions as EmotionIcon,
  Image as ImageIcon,
  AudioFile as AudioIcon,
  VideoFile as VideoIcon,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";

const MemoriesPage = () => {
  const navigate = useNavigate();
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [filterEmotion, setFilterEmotion] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedMemory, setSelectedMemory] = useState(null);

  // Mock data - replace with API call
  useEffect(() => {
    const mockMemories = [
      {
        id: 1,
        title: "Lunch with Sarah at the new café",
        content:
          "Had such a wonderful time catching up with Sarah today. The café had the most beautiful garden seating, and we talked for hours about everything and nothing. The lavender latte was incredible!",
        emotion: "happy",
        tags: ["friends", "food", "café"],
        date: new Date("2024-01-15"),
        isFavorite: true,
        mediaType: "image",
        color: "#a8b3ff",
      },
      {
        id: 2,
        title: "Peaceful morning walk",
        content:
          "Started my day with a gentle walk through the park. The morning mist was lifting, and I could hear birds singing. Found a new trail that leads to a small pond.",
        emotion: "peaceful",
        tags: ["nature", "exercise", "morning"],
        date: new Date("2024-01-14"),
        isFavorite: false,
        mediaType: "audio",
        color: "#b3ffe6",
      },
      {
        id: 3,
        title: "Family dinner celebration",
        content:
          "Celebrated my grandson's birthday today. The whole family was together, and we shared so many laughs. His joy when he saw the train set was priceless.",
        emotion: "grateful",
        tags: ["family", "celebration", "birthday"],
        date: new Date("2024-01-13"),
        isFavorite: true,
        mediaType: "video",
        color: "#ffb3d9",
      },
      {
        id: 4,
        title: 'Reading "The Secret Garden"',
        content:
          "Spent the afternoon reading in my favorite corner by the window. The way the sunlight filtered through the curtains was magical. This book always brings back childhood memories.",
        emotion: "content",
        tags: ["books", "relaxation", "memories"],
        date: new Date("2024-01-12"),
        isFavorite: false,
        mediaType: "text",
        color: "#ffd89b",
      },
      {
        id: 5,
        title: "Gardening therapy session",
        content:
          "Spent the morning tending to my roses. There's something so therapeutic about working with soil and seeing things grow. The new buds are promising a beautiful spring.",
        emotion: "fulfilled",
        tags: ["gardening", "therapy", "nature"],
        date: new Date("2024-01-11"),
        isFavorite: false,
        mediaType: "image",
        color: "#b3ffe6",
      },
      {
        id: 6,
        title: "Video call with old friends",
        content:
          "Had a virtual reunion with college friends. Even though we're scattered across the country, it felt like no time had passed. Technology is amazing!",
        emotion: "nostalgic",
        tags: ["friends", "technology", "memories"],
        date: new Date("2024-01-10"),
        isFavorite: true,
        mediaType: "video",
        color: "#a8b3ff",
      },
    ];

    setTimeout(() => {
      setMemories(mockMemories);
      setLoading(false);
    }, 1000);
  }, []);

  const emotions = [
    "all",
    "happy",
    "peaceful",
    "grateful",
    "content",
    "fulfilled",
    "nostalgic",
    "excited",
    "calm",
  ];

  const emotionColors = {
    happy: "#ffb3d9",
    peaceful: "#b3ffe6",
    grateful: "#a8b3ff",
    content: "#ffd89b",
    fulfilled: "#b3ffe6",
    nostalgic: "#a8b3ff",
    excited: "#ffb3d9",
    calm: "#b3ffe6",
  };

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

  const filteredAndSortedMemories = memories
    .filter(
      (memory) =>
        memory.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        memory.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        memory.tags.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase()),
        ),
    )
    .filter(
      (memory) => filterEmotion === "all" || memory.emotion === filterEmotion,
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.date) - new Date(a.date);
        case "oldest":
          return new Date(a.date) - new Date(b.date);
        case "title":
          return a.title.localeCompare(b.title);
        case "emotion":
          return a.emotion.localeCompare(b.emotion);
        default:
          return 0;
      }
    });

  const handleMenuOpen = (event, memory) => {
    setMenuAnchor(event.currentTarget);
    setSelectedMemory(memory);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedMemory(null);
  };

  const toggleFavorite = (memoryId) => {
    setMemories((prev) =>
      prev.map((memory) =>
        memory.id === memoryId
          ? { ...memory, isFavorite: !memory.isFavorite }
          : memory,
      ),
    );
  };

  const MemoryCard = ({ memory, index }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
    >
      <Card
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: `linear-gradient(135deg, ${memory.color}15, ${memory.color}05)`,
          border: `1px solid ${memory.color}30`,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            boxShadow: `0 12px 40px ${memory.color}40`,
          },
        }}
      >
        {/* Header with emotion and media type */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: `linear-gradient(90deg, ${memory.color}, ${memory.color}80)`,
          }}
        />

        <CardContent sx={{ flexGrow: 1, pt: 3 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              mb: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  backgroundColor: `${memory.color}30`,
                  color: memory.color,
                }}
              >
                {getMediaIcon(memory.mediaType)}
              </Avatar>
              <Chip
                label={memory.emotion}
                size="small"
                sx={{
                  backgroundColor: `${emotionColors[memory.emotion] || memory.color}20`,
                  color: emotionColors[memory.emotion] || memory.color,
                  fontWeight: 500,
                }}
              />
            </Box>

            <Box>
              <IconButton
                size="small"
                onClick={() => toggleFavorite(memory.id)}
                sx={{
                  color: memory.isFavorite ? "#ff6b6b" : "action.disabled",
                }}
              >
                {memory.isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </IconButton>
              <IconButton
                size="small"
                onClick={(e) => handleMenuOpen(e, memory)}
              >
                <MoreIcon />
              </IconButton>
            </Box>
          </Box>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              cursor: "pointer",
            }}
            onClick={() => navigate(`/memories/${memory.id}`)}
          >
            {memory.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 3,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              lineHeight: 1.5,
            }}
          >
            {memory.content}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 2 }}>
            {memory.tags.slice(0, 3).map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                variant="outlined"
                sx={{
                  borderColor: `${memory.color}50`,
                  color: memory.color,
                  fontSize: "0.75rem",
                }}
              />
            ))}
            {memory.tags.length > 3 && (
              <Chip
                label={`+${memory.tags.length - 3}`}
                size="small"
                variant="outlined"
                sx={{
                  borderColor: `${memory.color}50`,
                  color: memory.color,
                  fontSize: "0.75rem",
                }}
              />
            )}
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "text.secondary",
            }}
          >
            <TimeIcon sx={{ fontSize: 16 }} />
            <Typography variant="caption">
              {formatDistanceToNow(memory.date, { addSuffix: true })}
            </Typography>
          </Box>
        </CardContent>

        <CardActions sx={{ pt: 0 }}>
          <Button
            size="small"
            onClick={() => navigate(`/memories/${memory.id}`)}
            sx={{ color: memory.color, textTransform: "none" }}
          >
            Read More
          </Button>
          <Button
            size="small"
            startIcon={<ShareIcon />}
            sx={{ color: memory.color, textTransform: "none" }}
          >
            Share
          </Button>
        </CardActions>
      </Card>
    </motion.div>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          My Memories 🌸
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Explore and relive your precious moments
        </Typography>
      </Box>

      {/* Search and Filters */}
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search memories, tags, or emotions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                },
              }}
            />
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Sort by</InputLabel>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                label="Sort by"
                sx={{ borderRadius: 3 }}
              >
                <MenuItem value="newest">Newest First</MenuItem>
                <MenuItem value="oldest">Oldest First</MenuItem>
                <MenuItem value="title">Title A-Z</MenuItem>
                <MenuItem value="emotion">Emotion</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Emotion</InputLabel>
              <Select
                value={filterEmotion}
                onChange={(e) => setFilterEmotion(e.target.value)}
                label="Emotion"
                sx={{ borderRadius: 3 }}
              >
                {emotions.map((emotion) => (
                  <MenuItem key={emotion} value={emotion}>
                    {emotion === "all"
                      ? "All Emotions"
                      : emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(e, newMode) => newMode && setViewMode(newMode)}
              sx={{
                "& .MuiToggleButton-root": {
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  "&.Mui-selected": {
                    backgroundColor: "#a8b3ff",
                    color: "white",
                  },
                },
              }}
            >
              <ToggleButton value="grid">
                <GridViewIcon />
              </ToggleButton>
              <ToggleButton value="list">
                <ListViewIcon />
              </ToggleButton>
            </ToggleButtonGroup>
          </Grid>

          <Grid item xs={12} md={2}>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Chip
                icon={<FilterIcon />}
                label={`${filteredAndSortedMemories.length} memories`}
                variant="outlined"
                sx={{ borderColor: "#a8b3ff", color: "#a8b3ff" }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Memories Grid */}
      {loading ? (
        <Grid container spacing={3}>
          {[...Array(6)].map((_, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ height: 300 }}>
                <CardContent>
                  <Skeleton variant="rectangular" height={100} sx={{ mb: 2 }} />
                  <Skeleton variant="text" height={30} sx={{ mb: 1 }} />
                  <Skeleton variant="text" height={60} sx={{ mb: 2 }} />
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Skeleton variant="rounded" width={60} height={24} />
                    <Skeleton variant="rounded" width={80} height={24} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <AnimatePresence>
          <Grid container spacing={3}>
            {filteredAndSortedMemories.map((memory, index) => (
              <Grid item xs={12} sm={6} md={4} key={memory.id}>
                <MemoryCard memory={memory} index={index} />
              </Grid>
            ))}
          </Grid>
        </AnimatePresence>
      )}

      {/* Empty State */}
      {!loading && filteredAndSortedMemories.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
            px: 4,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <EmotionIcon sx={{ fontSize: 80, color: "text.disabled", mb: 2 }} />
            <Typography variant="h5" sx={{ mb: 2, color: "text.secondary" }}>
              No memories found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              {searchTerm || filterEmotion !== "all"
                ? "Try adjusting your search or filters"
                : "Start creating your first memory!"}
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={() => navigate("/memories/new")}
              sx={{ textTransform: "none" }}
            >
              Create Memory
            </Button>
          </motion.div>
        </Box>
      )}

      {/* Context Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{
          sx: {
            borderRadius: 2,
            minWidth: 150,
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
          },
        }}
      >
        <MenuList dense>
          <MenuItemComponent
            onClick={() => {
              navigate(`/memories/${selectedMemory?.id}/edit`);
              handleMenuClose();
            }}
          >
            <EditIcon sx={{ mr: 2, fontSize: 20 }} />
            Edit
          </MenuItemComponent>
          <MenuItemComponent onClick={handleMenuClose}>
            <ShareIcon sx={{ mr: 2, fontSize: 20 }} />
            Share
          </MenuItemComponent>
          <Divider />
          <MenuItemComponent
            onClick={handleMenuClose}
            sx={{ color: "error.main" }}
          >
            <DeleteIcon sx={{ mr: 2, fontSize: 20 }} />
            Delete
          </MenuItemComponent>
        </MenuList>
      </Menu>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          background: "linear-gradient(135deg, #a8b3ff 0%, #ffb3d9 100%)",
          "&:hover": {
            background: "linear-gradient(135deg, #9aa5ff 0%, #ff99d1 100%)",
            transform: "scale(1.1)",
          },
        }}
        onClick={() => navigate("/memories/new")}
      >
        <AddIcon />
      </Fab>
    </Container>
  );
};

export default MemoriesPage;
