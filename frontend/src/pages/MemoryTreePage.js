import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  Grid,
  Paper,
  Avatar,
  IconButton,
  Chip,
  Tooltip,
} from "@mui/material";
import {
  AccountTree as TreeIcon,
  ArrowBack as BackIcon,
  FilterList as FilterIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  CenterFocusStrong as CenterIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MemoryTreePage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const memoryNodes = [
    {
      id: 1,
      title: "Family Gatherings",
      type: "family",
      connections: 8,
      color: "#2E3A59",
      x: 300,
      y: 200,
    },
    {
      id: 2,
      title: "Travel Adventures",
      type: "travel",
      connections: 5,
      color: "#8B5A3C",
      x: 500,
      y: 150,
    },
    {
      id: 3,
      title: "Career Milestones",
      type: "work",
      connections: 12,
      color: "#4A6741",
      x: 200,
      y: 300,
    },
    {
      id: 4,
      title: "Childhood Memories",
      type: "childhood",
      connections: 15,
      color: "#2980B9",
      x: 400,
      y: 350,
    },
    {
      id: 5,
      title: "Friendships",
      type: "friends",
      connections: 7,
      color: "#7B68EE",
      x: 600,
      y: 250,
    },
  ];

  const categories = [
    { id: "all", label: "All Categories", color: "#6B7280" },
    { id: "family", label: "Family", color: "#2E3A59" },
    { id: "travel", label: "Travel", color: "#8B5A3C" },
    { id: "work", label: "Career", color: "#4A6741" },
    { id: "childhood", label: "Childhood", color: "#2980B9" },
    { id: "friends", label: "Friends", color: "#7B68EE" },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
          <IconButton onClick={() => navigate("/")} sx={{ mr: 2 }}>
            <BackIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h3" sx={{ fontWeight: 600, mb: 1 }}>
              Memory Tree
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Visualize connections between your memories
            </Typography>
          </Box>
          <Avatar
            sx={{
              width: 64,
              height: 64,
              backgroundColor: "primary.main",
            }}
          >
            <TreeIcon sx={{ fontSize: 32 }} />
          </Avatar>
        </Box>
      </motion.div>

      <Grid container spacing={4}>
        {/* Tree Visualization */}
        <Grid item xs={12} lg={9}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <Card
              sx={{
                p: 3,
                height: 600,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Controls */}
              <Box
                sx={{ position: "absolute", top: 16, right: 16, zIndex: 10 }}
              >
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Tooltip title="Zoom In">
                    <IconButton
                      size="small"
                      sx={{ backgroundColor: "white", boxShadow: 1 }}
                    >
                      <ZoomInIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Zoom Out">
                    <IconButton
                      size="small"
                      sx={{ backgroundColor: "white", boxShadow: 1 }}
                    >
                      <ZoomOutIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Center View">
                    <IconButton
                      size="small"
                      sx={{ backgroundColor: "white", boxShadow: 1 }}
                    >
                      <CenterIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>

              {/* Tree Visualization */}
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  position: "relative",
                  backgroundColor: "#F8F9FA",
                }}
              >
                <svg
                  width="100%"
                  height="100%"
                  style={{ position: "absolute", top: 0, left: 0 }}
                >
                  {/* Connection lines */}
                  <g>
                    <line
                      x1={300}
                      y1={200}
                      x2={500}
                      y2={150}
                      stroke="#E1E8ED"
                      strokeWidth="2"
                    />
                    <line
                      x1={300}
                      y1={200}
                      x2={200}
                      y2={300}
                      stroke="#E1E8ED"
                      strokeWidth="2"
                    />
                    <line
                      x1={400}
                      y1={350}
                      x2={300}
                      y2={200}
                      stroke="#E1E8ED"
                      strokeWidth="2"
                    />
                    <line
                      x1={600}
                      y1={250}
                      x2={500}
                      y2={150}
                      stroke="#E1E8ED"
                      strokeWidth="2"
                    />
                    <line
                      x1={400}
                      y1={350}
                      x2={600}
                      y2={250}
                      stroke="#E1E8ED"
                      strokeWidth="2"
                    />
                  </g>
                </svg>

                {/* Memory nodes */}
                {memoryNodes.map((node, index) => (
                  <motion.div
                    key={node.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    style={{
                      position: "absolute",
                      left: node.x - 40,
                      top: node.y - 40,
                      cursor: "pointer",
                    }}
                  >
                    <Tooltip
                      title={`${node.title} (${node.connections} memories)`}
                    >
                      <Paper
                        sx={{
                          width: 80,
                          height: 80,
                          borderRadius: "50%",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: node.color,
                          color: "white",
                          boxShadow: 3,
                          transition: "all 0.3s ease",
                          "&:hover": {
                            transform: "scale(1.1)",
                            boxShadow: 6,
                          },
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 600,
                            textAlign: "center",
                            lineHeight: 1,
                          }}
                        >
                          {node.title.split(" ")[0]}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ fontSize: "0.7rem" }}
                        >
                          {node.connections}
                        </Typography>
                      </Paper>
                    </Tooltip>
                  </motion.div>
                ))}

                {/* Central root node */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  style={{
                    position: "absolute",
                    left: 350,
                    top: 250,
                  }}
                >
                  <Paper
                    sx={{
                      width: 100,
                      height: 100,
                      borderRadius: "50%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        "linear-gradient(135deg, #2E3A59 0%, #4A5B7C 100%)",
                      color: "white",
                      boxShadow: 4,
                    }}
                  >
                    <TreeIcon sx={{ fontSize: 32, mb: 0.5 }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      You
                    </Typography>
                  </Paper>
                </motion.div>
              </Box>
            </Card>
          </motion.div>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} lg={3}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Categories */}
            <Card sx={{ p: 3, mb: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <FilterIcon sx={{ mr: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Categories
                </Typography>
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {categories.map((category) => (
                  <Chip
                    key={category.id}
                    label={category.label}
                    onClick={() => setSelectedCategory(category.id)}
                    variant={
                      selectedCategory === category.id ? "filled" : "outlined"
                    }
                    sx={{
                      justifyContent: "flex-start",
                      backgroundColor:
                        selectedCategory === category.id
                          ? category.color
                          : "transparent",
                      color:
                        selectedCategory === category.id
                          ? "white"
                          : category.color,
                      borderColor: category.color,
                      "&:hover": {
                        backgroundColor:
                          selectedCategory === category.id
                            ? category.color
                            : `${category.color}10`,
                      },
                    }}
                  />
                ))}
              </Box>
            </Card>

            {/* Tree Stats */}
            <Card sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Tree Statistics
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Memory Nodes
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 700, color: "primary.main" }}
                  >
                    47
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Active Connections
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: 700, color: "secondary.main" }}
                  >
                    23
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Strongest Connection
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    Family → Childhood
                  </Typography>
                </Box>
              </Box>
            </Card>
          </motion.div>
        </Grid>

        {/* Instructions */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Paper sx={{ p: 4, backgroundColor: "#F8F9FA" }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                How to Use Memory Tree
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: "center" }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      Explore Connections
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Click on memory nodes to see how your experiences are
                      interconnected
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: "center" }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      Filter by Category
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Use category filters to focus on specific types of
                      memories
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: "center" }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      Zoom & Navigate
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Use controls to zoom in/out and navigate through your
                      memory landscape
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default MemoryTreePage;
