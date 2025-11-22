import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  TextField,
  Button,
  Grid,
  Paper,
  Avatar,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import {
  Schedule as ScheduleIcon,
  ArrowBack as BackIcon,
  Mic as MicIcon,
  Stop as StopIcon,
  PlayArrow as PlayIcon,
  Save as SaveIcon,
  Delete as DeleteIcon,
  Lock as LockIcon,
  AccessTime as TimeIcon,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const TimeCapsulePage = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("1-year");
  const [isRecording, setIsRecording] = useState(false);
  const [capsules, setCapsules] = useState([
    {
      id: 1,
      type: "text",
      title: "Reflections on this year",
      deliveryDate: "2025-01-15",
      status: "scheduled",
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      type: "voice",
      title: "Birthday message to myself",
      deliveryDate: "2024-12-25",
      status: "scheduled",
      createdAt: "2024-01-01",
    },
    {
      id: 3,
      type: "text",
      title: "Goals for the future",
      deliveryDate: "2024-07-01",
      status: "delivered",
      createdAt: "2023-07-01",
    },
  ]);

  const handleCreateCapsule = () => {
    if (!message && !isRecording) {
      toast.error("Please enter a message or record audio");
      return;
    }

    const newCapsule = {
      id: Date.now(),
      type: isRecording ? "voice" : "text",
      title: message.substring(0, 50) + "...",
      deliveryDate: deliveryDate || getDefaultDeliveryDate(),
      status: "scheduled",
      createdAt: new Date().toISOString().split("T")[0],
    };

    setCapsules([newCapsule, ...capsules]);
    setMessage("");
    setDeliveryDate("");
    setDeliveryTime("1-year");
    toast.success("Time capsule created successfully!");
  };

  const getDefaultDeliveryDate = () => {
    const date = new Date();
    switch (deliveryTime) {
      case "1-month":
        date.setMonth(date.getMonth() + 1);
        break;
      case "6-months":
        date.setMonth(date.getMonth() + 6);
        break;
      case "1-year":
        date.setFullYear(date.getFullYear() + 1);
        break;
      case "5-years":
        date.setFullYear(date.getFullYear() + 5);
        break;
      default:
        date.setFullYear(date.getFullYear() + 1);
    }
    return date.toISOString().split("T")[0];
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      toast.info("Recording started...");
    } else {
      toast.success("Recording saved!");
    }
  };

  const deleteCapsule = (id) => {
    setCapsules(capsules.filter((capsule) => capsule.id !== id));
    toast.success("Time capsule deleted");
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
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
              Time Capsule
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Leave messages for your future self to discover
            </Typography>
          </Box>
          <Avatar
            sx={{
              width: 64,
              height: 64,
              backgroundColor: "primary.main",
            }}
          >
            <ScheduleIcon sx={{ fontSize: 32 }} />
          </Avatar>
        </Box>
      </motion.div>

      <Grid container spacing={4}>
        {/* Create New Capsule */}
        <Grid item xs={12} lg={8}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <Card sx={{ p: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                Create New Time Capsule
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Message to Future Self"
                    placeholder="What would you like to tell your future self? Share your thoughts, hopes, dreams, or current experiences..."
                    multiline
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isRecording}
                    sx={{ mb: 2 }}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Delivery Timeframe</InputLabel>
                    <Select
                      value={deliveryTime}
                      onChange={(e) => setDeliveryTime(e.target.value)}
                      label="Delivery Timeframe"
                    >
                      <MenuItem value="1-month">1 Month</MenuItem>
                      <MenuItem value="6-months">6 Months</MenuItem>
                      <MenuItem value="1-year">1 Year</MenuItem>
                      <MenuItem value="5-years">5 Years</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Custom Delivery Date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    helperText="Optional: Override timeframe with specific date"
                  />
                </Grid>

                <Grid item xs={12}>
                  <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    <Button
                      variant={isRecording ? "contained" : "outlined"}
                      startIcon={isRecording ? <StopIcon /> : <MicIcon />}
                      onClick={toggleRecording}
                      color={isRecording ? "error" : "primary"}
                    >
                      {isRecording ? "Stop Recording" : "Record Audio Message"}
                    </Button>

                    {isRecording && (
                      <Chip
                        label="Recording..."
                        color="error"
                        icon={<MicIcon />}
                        sx={{ animation: "pulse 1.5s infinite" }}
                      />
                    )}
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<SaveIcon />}
                    onClick={handleCreateCapsule}
                    disabled={!message && !isRecording}
                    sx={{ mt: 2 }}
                  >
                    Create Time Capsule
                  </Button>
                </Grid>
              </Grid>
            </Card>
          </motion.div>
        </Grid>

        {/* Your Time Capsules */}
        <Grid item xs={12} lg={4}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Your Time Capsules
              </Typography>

              <List sx={{ p: 0 }}>
                {capsules.map((capsule, index) => (
                  <React.Fragment key={capsule.id}>
                    <ListItem sx={{ px: 0, py: 2 }}>
                      <ListItemIcon>
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            backgroundColor:
                              capsule.status === "delivered"
                                ? "success.main"
                                : "primary.main",
                          }}
                        >
                          {capsule.status === "delivered" ? (
                            <PlayIcon />
                          ) : (
                            <LockIcon />
                          )}
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={capsule.title}
                        secondary={`${capsule.type === "voice" ? "Voice Message" : "Text Message"} • ${
                          capsule.status === "delivered"
                            ? `Delivered on ${capsule.deliveryDate}`
                            : `Scheduled for ${capsule.deliveryDate}`
                        }`}
                        primaryTypographyProps={{
                          variant: "body1",
                          sx: { fontWeight: 500 },
                        }}
                        secondaryTypographyProps={{
                          variant: "caption",
                          color: "text.secondary",
                        }}
                      />
                      <IconButton
                        size="small"
                        onClick={() => deleteCapsule(capsule.id)}
                        sx={{ color: "error.main" }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </ListItem>
                    {index < capsules.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </Card>
          </motion.div>
        </Grid>

        {/* Information Panel */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Paper sx={{ p: 4, backgroundColor: "#F8F9FA" }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                How Time Capsules Work
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: "center" }}>
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        backgroundColor: "primary.main",
                        margin: "0 auto",
                        mb: 2,
                      }}
                    >
                      <SaveIcon />
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      Create
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Write a message or record audio for your future self
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: "center" }}>
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        backgroundColor: "secondary.main",
                        margin: "0 auto",
                        mb: 2,
                      }}
                    >
                      <TimeIcon />
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      Schedule
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Choose when you want to receive your message
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: "center" }}>
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        backgroundColor: "success.main",
                        margin: "0 auto",
                        mb: 2,
                      }}
                    >
                      <PlayIcon />
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      Receive
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Get a meaningful surprise from your past self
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

export default TimeCapsulePage;
