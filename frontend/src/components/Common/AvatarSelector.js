import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Avatar,
  Button,
  Box,
  Typography,
} from "@mui/material";
import {
  Person as PersonIcon,
  Elderly as ElderlyIcon,
  Face as FaceIcon,
  AccountCircle as AccountIcon,
  SentimentSatisfied as HappyIcon,
  Psychology as BrainIcon,
  Favorite as HeartIcon,
  Star as StarIcon,
  Lightbulb as IdeaIcon,
  Nature as NatureIcon,
  Pets as PetsIcon,
  MusicNote as MusicIcon,
  Book as BookIcon,
  Coffee as CoffeeIcon,
  Home as HomeIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  Flight as TravelIcon,
  Camera as CameraIcon,
  Brush as ArtIcon,
} from "@mui/icons-material";

const avatarOptions = [
  { id: "person", icon: PersonIcon, label: "Person", color: "#4285f4" },
  { id: "elderly", icon: ElderlyIcon, label: "Elder", color: "#8B5A3C" },
  { id: "face", icon: FaceIcon, label: "Face", color: "#4A6741" },
  { id: "account", icon: AccountIcon, label: "Account", color: "#2E3A59" },
  { id: "happy", icon: HappyIcon, label: "Happy", color: "#FF9800" },
  { id: "brain", icon: BrainIcon, label: "Brain", color: "#2980B9" },
  { id: "heart", icon: HeartIcon, label: "Heart", color: "#C0392B" },
  { id: "star", icon: StarIcon, label: "Star", color: "#FFC107" },
  { id: "idea", icon: IdeaIcon, label: "Idea", color: "#FF5722" },
  { id: "nature", icon: NatureIcon, label: "Nature", color: "#4CAF50" },
  { id: "pets", icon: PetsIcon, label: "Pets", color: "#795548" },
  { id: "music", icon: MusicIcon, label: "Music", color: "#673AB7" },
  { id: "book", icon: BookIcon, label: "Book", color: "#3F51B5" },
  { id: "coffee", icon: CoffeeIcon, label: "Coffee", color: "#5D4037" },
  { id: "home", icon: HomeIcon, label: "Home", color: "#607D8B" },
  { id: "school", icon: SchoolIcon, label: "School", color: "#009688" },
  { id: "work", icon: WorkIcon, label: "Work", color: "#FF6F00" },
  { id: "travel", icon: TravelIcon, label: "Travel", color: "#2196F3" },
  { id: "camera", icon: CameraIcon, label: "Camera", color: "#9E9E9E" },
  { id: "art", icon: ArtIcon, label: "Art", color: "#8B5A3C" },
];

const AvatarSelector = ({ open, onClose, onSelect, currentAvatar }) => {
  const [selectedAvatar, setSelectedAvatar] = useState(
    currentAvatar || "person",
  );

  const handleSelect = () => {
    const avatar = avatarOptions.find((option) => option.id === selectedAvatar);
    onSelect(avatar);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Choose Your Avatar
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          {avatarOptions.map((option) => {
            const IconComponent = option.icon;
            const isSelected = selectedAvatar === option.id;

            return (
              <Grid item xs={4} sm={3} key={option.id}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    p: 2,
                    borderRadius: 2,
                    cursor: "pointer",
                    border: `2px solid ${isSelected ? option.color : "transparent"}`,
                    backgroundColor: isSelected
                      ? `${option.color}10`
                      : "transparent",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      backgroundColor: `${option.color}05`,
                      transform: "translateY(-2px)",
                    },
                  }}
                  onClick={() => setSelectedAvatar(option.id)}
                >
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      backgroundColor: option.color,
                      mb: 1,
                      color: "white",
                    }}
                  >
                    <IconComponent />
                  </Avatar>
                  <Typography
                    variant="caption"
                    sx={{
                      textAlign: "center",
                      fontWeight: isSelected ? 600 : 400,
                      color: isSelected ? option.color : "text.secondary",
                    }}
                  >
                    {option.label}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} sx={{ textTransform: "none" }}>
          Cancel
        </Button>
        <Button
          onClick={handleSelect}
          variant="contained"
          sx={{
            textTransform: "none",
            px: 3,
          }}
        >
          Select Avatar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AvatarSelector;
